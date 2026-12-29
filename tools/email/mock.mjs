// Stand-ins for tools/emailtest.py: Supabase's REST API over a real Postgres (PGlite, with supabase/schema.sql applied),
// Resend and the SEC. Only what worker/email.js uses. Usage: node mock.mjs <port> <pglite dir>
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const [port, pg] = process.argv.slice(2), ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const { PGlite } = await import(pathToFileURL(path.join(pg, 'dist', 'index.js')).href);
const db = new PGlite(), KEY = 'sb_secret_test';
await db.exec(`create role anon; create role authenticated; create role service_role bypassrls; create schema auth;
  create table auth.users (id uuid primary key default gen_random_uuid(), email text);
  create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  grant usage on schema public, auth to anon, authenticated, service_role; grant execute on function auth.uid() to anon, authenticated, service_role;`);
const schema = fs.readFileSync(path.join(ROOT, 'supabase', 'schema.sql'), 'utf8');
await db.exec(schema); await db.exec(schema); // safe to run again
const S = { mails: [], batches: [], fail: 0, sec: {} , idem: {} };
const ident = (s) => { if (!/^[a-z_]+$/.test(s)) throw new Error('bad name ' + s); return '"' + s + '"'; };
const OPS = { eq: '=', gte: '>=', lt: '<', cs: '@>' };
function cond(k, v) {
  if (v === 'is.null') return `${ident(k)} is null`; if (v === 'not.is.null') return `${ident(k)} is not null`; if (v === 'is.true') return `${ident(k)} is true`;
  const m = /^(eq|gte|lt|cs|in)\.([\s\S]*)$/.exec(v); if (!m) throw new Error('filter ' + k + '=' + v);
  const lit = (x) => "'" + x.replace(/^"([\s\S]*)"$/, '$1').replace(/'/g, "''") + "'";
  if (m[1] === 'in') return `${ident(k)} in (${m[2].slice(1, -1).split(',').map(lit).join(',')})`;
  return `${ident(k)} ${OPS[m[1]]} ${lit(m[2])}`;
}
const splitOr = (s) => { const out = []; let cur = '', q = false; for (const c of s.slice(1, -1)) { if (c === '"') q = !q; if (c === ',' && !q) { out.push(cur); cur = ''; } else cur += c; } return out.concat(cur); };
async function rest(req, url, body) {
  if (req.headers.apikey !== KEY) return [401, { code: '401' }];
  const t = url.pathname.replace('/rest/v1/', ''), P = url.searchParams, pref = req.headers.prefer || '';
  if (t.startsWith('rpc/')) { const fn = ident(t.slice(4)); if (body && body.p) await db.query(`select public.${fn}($1::jsonb)`, [JSON.stringify(body.p)]); else await db.query(`select public.${fn}()`); return [204]; }
  const T = 'public.' + ident(t), w = [];
  for (const [k, v] of P) { if (['select', 'limit', 'offset', 'order', 'on_conflict'].includes(k)) continue; w.push(k === 'or' ? '(' + splitOr(v).map((x) => { const i = x.indexOf('.'); return cond(x.slice(0, i), x.slice(i + 1)); }).join(' or ') + ')' : cond(k, v)); }
  const where = w.length ? ' where ' + w.join(' and ') : '';
  const sel = (P.get('select') || '*') === '*' ? '*' : P.get('select').split(',').map(ident).join(',');
  if (req.method === 'HEAD') { const r = await db.query(`select count(*)::int n from ${T}${where}`); return [200, null, { 'content-range': `*/${r.rows[0].n}` }]; }
  if (req.method === 'GET') { const o = P.get('order'); const r = await db.query(`select row_to_json(x) j from (select ${sel} from ${T}${where}${o ? ' order by ' + o.split(',').map((x) => { const [c, d, n] = x.split('.'); return ident(c) + (d === 'desc' ? ' desc' : '') + (n === 'nullsfirst' ? ' nulls first' : ''); }).join(',') : ''} limit ${+(P.get('limit') ?? 1000)} offset ${+(P.get('offset') || 0)}) x`); return [200, r.rows.map((x) => x.j)]; }
  if (req.method === 'DELETE') { await db.query(`delete from ${T}${where}`); return [204]; }
  const ret = /return=representation/.test(pref);
  if (req.method === 'PATCH') { const ks = Object.keys(body); const r = await db.query(`update ${T} t set ${ks.map((k) => `${ident(k)} = p.${ident(k)}`).join(',')} from jsonb_populate_record(null::${T}, $1::jsonb) p${where.replace(/"([a-z_]+)" (=|is|in|@>)/g, 't."$1" $2')} returning row_to_json(t) j`, [JSON.stringify(body)]); return ret ? [200, r.rows.map((x) => x.j)] : [204]; }
  if (req.method === 'POST') { const rows = Array.isArray(body) ? body : [body], ks = Object.keys(rows[0]), cf = P.get('on_conflict');
    const r = await db.query(`insert into ${T} as t (${ks.map(ident).join(',')}) select ${ks.map(ident).join(',')} from jsonb_populate_recordset(null::${T}, $1::jsonb)${cf ? ` on conflict (${ident(cf)}) do ${/ignore-dup/.test(pref) ? 'nothing' : 'update set ' + ks.map((k) => `${ident(k)} = excluded.${ident(k)}`).join(',')}` : ''} returning row_to_json(t) j`, [JSON.stringify(rows)]); return ret ? [201, r.rows.map((x) => x.j)] : [201]; }
  return [405];
}
http.createServer(async (req, res) => {
  const chunks = []; for await (const c of req) chunks.push(c); const raw = Buffer.concat(chunks).toString(), url = new URL(req.url, 'http://x');
  let out;
  try {
    const body = raw ? JSON.parse(raw) : undefined;
    if (url.pathname.startsWith('/rest/v1/')) { try { await db.exec('set role service_role'); out = await rest(req, url, body); } catch (e) { console.error(req.method, req.url, e.message); out = [400, { code: e.code || 'X', message: e.message }]; } finally { await db.exec('reset role'); } }
    else if (url.pathname === '/emails' || url.pathname === '/emails/batch') {
      const k = req.headers['idempotency-key'];
      if (req.headers.authorization !== 'Bearer re_test') out = [401, {}]; else if (S.fail > 0) { S.fail--; out = [500, {}]; }
      else if (k && S.idem[k]) out = [200, { replay: true }];
      else { const l = Array.isArray(body) ? body : [body]; if (Array.isArray(body)) S.batches.push(l.length); if (k) S.idem[k] = 1; S.mails.push(...l); out = [200, { data: [] }]; }
    } else if (url.pathname.startsWith('/submissions/')) { const s = S.sec[url.pathname.slice(13)]; out = s ? [200, s] : [404, {}]; }
    else if (url.pathname === '/__sql') { const r = await db.query(body.q); out = [200, r.rows]; }
    else if (url.pathname === '/__set') { Object.assign(S, body); out = [200, {}]; }
    else if (url.pathname === '/__mails') { out = [200, S.mails]; if (url.searchParams.has('clear')) S.mails = []; }
    else out = [404, {}];
  } catch (e) { out = [500, { message: e.message }]; }
  res.writeHead(out[0], Object.assign({ 'content-type': 'application/json' }, out[2])); res.end(out[1] == null || req.method === 'HEAD' ? undefined : JSON.stringify(out[1]));
}).listen(+port, '127.0.0.1', () => console.log('ready'));
