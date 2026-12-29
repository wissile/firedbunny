/* FiredBunny's emails: the ones people ask for on the site (src/mod-y-emails.js), and nothing else. Guide for the owner:
   docs/email/README.md. What each email says: worker/email-mail.js; the earnings report: worker/email-report.js.

   POST /api/email/status       is email switched on (all the settings below are there)
   POST /api/email/subscribe    ask for something: { email, want, src, t? }. A new address gets one email with a button;
                                nothing else is sent until it is pressed. Someone already known (their link's token, or
                                signed in with the same confirmed address) is changed at once.
   POST /api/email/confirm      { c }: the button in that email
   POST /api/email/report       { email, model, pdf, watch, t? }: one company's full earnings report, now
   GET  /api/email/chart.png    ?d=&s=: one chart of such a report, drawn from the signed numbers in its address
   POST /api/email/prefs        { t }            what I get
   POST /api/email/update       { t, prefs }     change it
   POST /api/email/unsubscribe  { t } or ?t=     stop everything (also the mail app's own Unsubscribe button, RFC 8058)
   POST /api/email/forget       { t }            delete the sign-up
   POST /api/email/link         { email }        send me my settings link
   cron (every ten minutes)     from 7 am New York time, one email a day per person with everything due; Sunday from 5 pm
                                the week ahead; through the day, whether a watched company filed its report

   Nobody can learn from an answer whether an address is on the list: a known and an unknown one get the same reply.
   Nobody can make this server send their own words: a request carries only choices, dates, tickers and numbers, and all
   text is written here.

   Settings (Cloudflare dashboard > Worker > Settings > Variables and Secrets):
     RESEND_API_KEY        secret  sends the emails
     SUPABASE_SECRET_KEY   secret  reads and writes the email_* tables (supabase/schema.sql); used only in this file
     EMAIL_KEY             secret  random, 32+ characters: signs the links in emails. Changing it breaks old links
     EMAIL_POSTAL          text    FluidWeb LLC's mailing address, printed in every email (US law asks for it)
     EMAIL_FROM            text    optional; default FiredBunny <hello@firedbunny.com>
     EMAIL_DAILY_CAP       text    optional; the email plan's daily limit, default 100 (Resend's free plan). A quarter
                                   is kept for confirmations and account emails
     EMAIL_BATCH           text    optional; people handled per run, default 25 (fits the free Workers plan), up to 100 */
import { b64u, config as siteConfig, verifyJwt } from './brokerage.js';
import { GROUPS, COURSES, NOTES } from './email-data.js';
import * as M from './email-mail.js';
import { report, reportMail, reportPDF } from './email-report.js';
import { chartPNG, pack, unpack } from './email-chart.js';

const ORIGINS = ['https://firedbunny.com', 'https://firedbunny.dosfirm.workers.dev'];
const MAX_BODY = 96 * 1024;
const TICKER = /^[A-Z][A-Z0-9.\-]{0,9}$/;
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)+$/;
const GIDS = GROUPS.map((g) => g.id), SOURCES = ['calendar', 'earnings', 'course', 'washsale', 'longterm', 'zeroapr', 'home', 'emails'];
const ON_DEMAND = ['confirm', 'report', 'link'];
const enc = new TextEncoder();
const timeout = (ms) => (typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);
class Stop extends Error { constructor(status, code) { super(code); this.status = status; this.code = code; } }
const stop = (status, code) => { throw new Stop(status, code); };

export function emailConfig(env) {
  env = env || {};
  const local = (v, d) => (/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(String(v || '')) ? String(v) : d); // tests only
  const c = { resend: String(env.RESEND_API_KEY || '').trim(), db: String(env.SUPABASE_SECRET_KEY || '').trim(), key: String(env.EMAIL_KEY || ''), postal: String(env.EMAIL_POSTAL || '').trim(),
    from: String(env.EMAIL_FROM || '').trim() || 'FiredBunny <hello@firedbunny.com>', cap: Math.max(10, Number(env.EMAIL_DAILY_CAP) || 100), batch: Math.min(100, Math.max(1, Number(env.EMAIL_BATCH) || 25)),
    sb: siteConfig(env).sb, api: local(env.RESEND_API, 'https://api.resend.com'), sec: local(env.SEC_DATA, 'https://data.sec.gov'), ua: env.SEC_UA || '' };
  c.missing = [!c.resend && 'RESEND_API_KEY', !c.db && 'SUPABASE_SECRET_KEY', c.key.length < 32 && 'EMAIL_KEY (32 characters or more)', !c.postal && 'EMAIL_POSTAL', !c.sb && 'SUPABASE_URL'].filter(Boolean);
  c.ready = !c.missing.length;
  return c;
}
/** For /api/health: what is missing, never a value. */
export const emailHealth = (env) => { const c = emailConfig(env); return { ready: c.ready, verdict: c.ready ? `Emails are on (up to ${c.cap} a day).` : 'Emails are off and their sign-up boxes are hidden. Missing: ' + c.missing.join(', ') + '.' }; };

/* ---------------- Supabase and Resend ---------------- */
async function db(c, method, path, body, prefer) {
  const h = { apikey: c.db, Accept: 'application/json', 'User-Agent': 'firedbunny-worker' };
  if (/^eyJ/.test(c.db)) h.Authorization = 'Bearer ' + c.db; // an older service_role key; a new sb_secret_ one goes in apikey alone
  if (body !== undefined) h['Content-Type'] = 'application/json';
  if (prefer) h.Prefer = prefer;
  let r;
  try { r = await fetch(c.sb + '/rest/v1/' + path, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body), signal: timeout(10000) }); }
  catch (e) { stop(503, 'database'); }
  if (!r.ok) { const e = await r.json().catch(() => null); console.log('email: database', r.status, (e && e.code) || ''); stop(503, e && (e.code === 'PGRST205' || e.code === 'PGRST202' || e.code === '42P01') ? 'schema' : 'database'); }
  if (method === 'HEAD') return Number((r.headers.get('content-range') || '').split('/')[1]) || 0;
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
const q = encodeURIComponent;
const one = async (c, where) => ((await db(c, 'GET', 'email_subscribers?select=*&limit=1&' + where)) || [])[0] || null;
const patch = async (c, id, v) => ((await db(c, 'PATCH', 'email_subscribers?id=eq.' + id, v, 'return=representation')) || [])[0] || null;
const sentToday = (c) => db(c, 'HEAD', 'email_sends?select=id&at=gte.' + q(new Date(Date.now() - 864e5).toISOString()), undefined, 'count=exact');
const log = (c, rows) => db(c, 'POST', 'email_sends', rows, 'return=minimal');
async function resend(c, path, body, idem) {
  let r;
  try { r = await fetch(c.api + path, { method: 'POST', headers: Object.assign({ Authorization: 'Bearer ' + c.resend, 'Content-Type': 'application/json', 'User-Agent': 'firedbunny-worker' }, idem ? { 'Idempotency-Key': idem } : {}), body: JSON.stringify(body), signal: timeout(15000) }); }
  catch (e) { return false; }
  if (r.body) await r.body.cancel().catch(() => {});
  if (!r.ok) console.log('email: Resend answered', r.status);
  return r.ok;
}
const envelope = (c, to, m, u) => Object.assign({ from: c.from, to: [to], subject: m.subject, html: m.html, text: m.text }, u ? { headers: { 'List-Unsubscribe': `<${u.oneClick}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } } : {});

/* ---------------- links: <id>.<purpose><signature>; purpose c = confirm, m = my settings ---------------- */
async function mac(c, s, n) {
  const k = await (c.mac || (c.mac = crypto.subtle.importKey('raw', enc.encode(c.key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])));
  return b64u(new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(s))).slice(0, n || 18));
}
const token = async (c, id, purpose) => id.replace(/-/g, '') + purpose + (await mac(c, purpose + ':' + id));
async function readToken(c, t, purpose) {
  const m = typeof t === 'string' && /^([0-9a-f]{32})([cm])([A-Za-z0-9_-]{24})$/.exec(t); if (!m || m[2] !== purpose) return null;
  const id = m[1].replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5'), want = await mac(c, purpose + ':' + id);
  return same(want, m[3]) ? id : null;
}
function same(a, b) { let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return !d; }
// the token sits after the #, so it reaches neither server logs nor analytics; the page takes it off the address at once
async function links(c, id) { const t = await token(c, id, 'm'); return { manage: `${M.SITE}/emails/#m=${t}`, unsub: `${M.SITE}/emails/#u=${t}`, oneClick: `${M.SITE}/api/email/unsubscribe?t=${t}` }; }

/* ---------------- checking what was asked ---------------- */
const uniq = (x) => x.filter((v, i) => x.indexOf(v) === i), arr = (x) => (Array.isArray(x) ? x : []);
const cleanCal = (x) => { const g = GIDS.filter((id) => arr(x && x.g).indexOf(id) >= 0), w = [7, 1, 0].filter((n) => arr(x && x.w).indexOf(n) >= 0); return g.length ? { g, w: w.length ? w : [1] } : null; };
const cleanWatch = (x) => arr(x).slice(0, 30).filter((v) => v && TICKER.test(v.t) && Number.isInteger(v.cik) && v.cik > 0 && v.cik < 1e10).map((v) => ({ t: v.t, cik: v.cik }));
const cleanDates = (x, today) => arr(x).slice(0, 12).filter((v) => v && ['wash', 'long', 'apr'].indexOf(v.k) >= 0 && M.isDate(v.d) && M.target(v) > today && M.daysBetween(today, M.target(v)) < 800)
  .map((v) => Object.assign({ k: v.k, d: v.d }, v.k !== 'apr' && TICKER.test(v.s || '') ? { s: v.s } : {}));
function cleanWant(w, today) {
  const o = {}; w = w && typeof w === 'object' ? w : {};
  const cal = cleanCal(w.cal), watch = cleanWatch(w.watch), dates = cleanDates(w.dates, today);
  if (cal) o.cal = cal; if (w.weekly === true) o.weekly = true; if (watch.length) o.watch = watch; if (dates.length) o.dates = dates;
  if (COURSES.some((x) => x.id === w.course)) o.course = w.course;
  return o;
}
const sameDate = (x, y) => x.k === y.k && x.d === y.d && (x.s || '') === (y.s || '');
const merge = (x, y) => Object.assign({}, x, y, x && x.cal && y.cal ? { cal: { g: GIDS.filter((g) => x.cal.g.concat(y.cal.g).indexOf(g) >= 0), w: y.cal.w } } : {},
  { watch: arr(x && x.watch).filter((a) => !arr(y.watch).some((b) => b.t === a.t)).concat(arr(y.watch)).slice(-30), dates: arr(x && x.dates).filter((a) => !arr(y.dates).some((b) => sameDate(a, b))).concat(arr(y.dates)).slice(-12) });
/** The columns a wish changes, added to what the person already gets. */
function grant(row, w) {
  const v = {};
  if (w.cal) { v.cal_groups = GIDS.filter((g) => arr(row.cal_groups).concat(w.cal.g).indexOf(g) >= 0); v.cal_when = w.cal.w; }
  if (w.weekly) v.weekly = true;
  if (arr(w.watch).length) v.watch = uniq(arr(row.watch).concat(w.watch.map((x) => x.t))).slice(-30);
  if (w.course && w.course !== row.course) { v.course = w.course; v.course_pos = 0; }
  if (arr(w.dates).length) v.dates = arr(row.dates).filter((a) => !w.dates.some((b) => sameDate(a, b))).concat(w.dates).slice(-12);
  return v;
}
const addCompanies = (c, watch) => (arr(watch).length ? db(c, 'POST', 'email_companies?on_conflict=ticker', watch.map((x) => ({ ticker: x.t, cik: x.cik, name: x.t })), 'resolution=ignore-duplicates,return=minimal') : null);
const prefsOf = (r) => ({ email: r.email, on: !!r.confirmed_at && !r.unsubscribed_at, cal: { g: r.cal_groups, w: r.cal_when }, weekly: r.weekly, watch: r.watch, course: r.course, coursePos: r.course_pos, dates: r.dates });

/** The model behind a report (src/mod-z-earn-data.js), keeping numbers, dates and labels of a fixed form only, so no one can
    write the email. The words about the company (name, industry, exchange) come from the SEC: see identity(). */
export function cleanModel(m) {
  if (!m || typeof m !== 'object' || m.sample || !TICKER.test(m.ticker || '')) return null;
  const n = (v) => (typeof v === 'number' && isFinite(v) && Math.abs(v) < 1e15 ? v : null), d = (v) => (M.isDate(v) ? v : null), like = (v, re) => (typeof v === 'string' && re.test(v) ? v : null);
  const nums = (o, ks) => { const r = {}; ks.forEach((k) => { r[k] = n(o && o[k]); }); return r; };
  const label = (x) => like(x.label, /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4}$/), year = (v) => (Number.isInteger(v) && v > 1950 && v < 2200 ? v : null), cik = Number.isInteger(m.cik) && m.cik > 0 && m.cik < 1e10 ? m.cik : null;
  // a filing's own page on SEC.gov, for this company number
  const filing = (v) => { const x = /^https:\/\/www\.sec\.gov\/Archives\/edgar\/data\/(\d{1,10})\/(\d{18})\/(\d{10}-\d{2}-\d{6})-index\.html?$/.exec(typeof v === 'string' ? v : ''); return x && +x[1] === cik && x[3].replace(/-/g, '') === x[2] ? v : null; };
  const quarters = arr(m.quarters).slice(-16).filter((x) => x && d(x.end)).map((x) => Object.assign(nums(x, ['revenue', 'cost', 'gross', 'opInc', 'netInc', 'epsDil', 'shDil', 'ocf', 'capex', 'fcf', 'buybacks', 'dividends', 'sbc']), { end: x.end, release: d(x.release), derived: x.derived === true, label: label(x), fq: like(x.fq, /^Q[1-4]$/), fy: year(x.fy) }));
  if (!quarters.length) return null;
  const t = (x) => nums(x, ['revenue', 'netInc', 'eps', 'ocf', 'fcf']), dv = m.derived || {}, pr = m.price, l = m.latest || {}, rel = l.release && d(l.release.date) ? { date: l.release.date, url: filing(l.release.url) } : null;
  // until the SEC answers: a name in ordinary letters, with nothing that looks like a web address; otherwise the ticker stands in
  const raw = String(m.name || '').trim(), name = /^[\p{L}\p{N} .,&'’()\-/!]{2,60}$/u.test(raw) && !/https?|www\.|\.[a-z]{2,}(?:\/|$)|\/\//i.test(raw.replace(/\.com\b/i, '')) ? raw : m.ticker;
  return { ok: true, ticker: m.ticker, name, cik, exchange: null, sic: null, quarters, fiscalYearEnd: like(m.fiscalYearEnd, /^(0[1-9]|1[0-2])[0-3]\d$/), units: { money: 'USD millions' }, notes: arr(m.notes).filter((x, i, all) => NOTES.indexOf(x) >= 0 && all.indexOf(x) === i),
    annual: arr(m.annual).slice(-10).filter((x) => x && year(x.fy)).map((x) => Object.assign(nums(x, ['revenue', 'netInc', 'epsDil', 'ocf', 'capex', 'shDil', 'fcf']), { fy: x.fy, end: d(x.end) })),
    latest: { end: d(l.end), form: like(l.form, /^10-[QK]T?(\/A)?$/), filed: d(l.filed), url: filing(l.url), release: rel },
    balance: arr(m.balance).slice(-16).filter((x) => x && d(x.end)).map((x) => Object.assign(nums(x, ['cash', 'stInv', 'ltInv', 'debt', 'debtCur', 'debtLong', 'assets']), { end: x.end })),
    sharesOut: m.sharesOut && n(m.sharesOut.value) ? { value: m.sharesOut.value } : null,
    price: pr && n(pr.last) ? { last: pr.last, lastDate: d(pr.lastDate), source: ['Yahoo Finance', 'Stooq'].indexOf(pr.source) >= 0 ? pr.source : null, series: arr(pr.series).slice(-300).filter((x) => Array.isArray(x) && d(x[0]) && n(x[1])).map((x) => [x[0], x[1]]),
      reactions: arr(pr.reactions).slice(-16).filter((x) => x && d(x.end) && n(x.pct) !== null && Math.abs(x.pct) < 1000).map((x) => ({ end: x.end, release: d(x.release), pct: x.pct })) } : null,
    derived: Object.assign(nums(dv, ['marketCap', 'pe', 'ps', 'fcfYield']), { ttm: t(dv.ttm), ttmPrev: t(dv.ttmPrev) }) };
}
const sameTicker = (list, t) => arr(list).some((x) => String(x).toUpperCase().replace('-', '.') === t.replace('-', '.'));
/** The company's name, industry and exchange from the SEC, by its number: the first few kilobytes of its record hold them, so
    the rest is not read. A number that belongs to another ticker is dropped. */
async function identity(c, m) {
  if (!m.cik || !c.ua) return m;
  let s = '';
  try {
    const r = await fetch(`${c.sec}/submissions/CIK${String(m.cik).padStart(10, '0')}.json`, { headers: { 'User-Agent': c.ua, Accept: 'application/json' }, signal: timeout(6000) }); if (!r.ok || !r.body) return m;
    const rd = r.body.getReader(), dec = new TextDecoder();
    while (s.length < 20000 && !/"exchanges":\s*\[[^\]]*\]/.test(s)) { const x = await rd.read(); if (x.done) break; s += dec.decode(x.value, { stream: true }); }
    rd.cancel().catch(() => {});
  } catch (e) { return m; }
  const list = (k) => { const x = new RegExp(`"${k}":\\s*(\\[[^\\]]*\\])`).exec(s); try { return x ? JSON.parse(x[1]) : []; } catch (e) { return []; } }, str = (k) => { const x = new RegExp(`"${k}":\\s*("(?:[^"\\\\]|\\\\.)*")`).exec(s); try { return x ? JSON.parse(x[1]).slice(0, 80) : null; } catch (e) { return null; } };
  if (!/"tickers"/.test(s)) return m;
  if (!sameTicker(list('tickers'), m.ticker)) return Object.assign(m, { cik: null, name: m.ticker, latest: Object.assign(m.latest, { url: null, release: m.latest.release && Object.assign(m.latest.release, { url: null }) }) });
  return Object.assign(m, { name: str('name') || m.name, sic: str('sicDescription') || null, exchange: list('exchanges').filter(Boolean)[0] || null });
}
/* a chart of a report: the numbers sit in the address, signed, so nothing is stored and nobody can have their own drawn */
const chartURL = (c) => async (spec) => { const d = await pack(spec); return `${M.SITE}/api/email/chart.png?d=${d}&s=${await mac(c, 'chart:' + d, 12)}`; };
async function chart(request, c, url) {
  const d = url.searchParams.get('d') || '', none = (n) => new Response('', { status: n, headers: { 'Cache-Control': 'no-store' } });
  if (request.method !== 'GET' && request.method !== 'HEAD') return none(405);
  if (d.length > 6000 || !/^[A-Za-z0-9_-]+$/.test(d) || !same(await mac(c, 'chart:' + d, 12), url.searchParams.get('s') || '')) return none(404);
  const store = typeof caches !== 'undefined' && caches.default, key = new Request(`${url.origin}/api/email/chart.png?d=${d}`), hit = store && (await store.match(key).catch(() => null)); if (hit) return hit;
  const res = new Response(await chartPNG(await unpack(d)), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', 'Cross-Origin-Resource-Policy': 'cross-origin' } });
  if (store) await store.put(key, res.clone()).catch(() => {});
  return res;
}

/* ---------------- New York time ---------------- */
const NY = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
export function ny(ms) { const o = {}; NY.formatToParts(new Date(ms)).forEach((x) => { o[x.type] = x.value; }); return { date: `${o.year}-${o.month}-${o.day}`, h: +o.hour, m: +o.minute }; }

/* ---------------- requests ---------------- */
const reply = (o, status) => new Response(JSON.stringify(o), { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
export async function email(request, env, url) {
  const act = url.pathname.replace(/^\/api\/email\/?/, '').replace(/\/$/, '');
  try {
    const c = emailConfig(env);
    if (act === 'chart.png') return c.key.length < 32 ? new Response('', { status: 404 }) : await chart(request, c, url);
    if (request.method !== 'POST') return reply({ error: 'method_not_allowed' }, 405);
    if (act === 'status') return reply({ on: c.ready });
    if (!c.ready) return reply({ error: 'off' }, 503);
    // the mail app's own Unsubscribe button: a form post with no Origin, trusted for its signed link alone
    if (act === 'unsubscribe' && url.searchParams.get('t')) { await unsubscribe(c, await readToken(c, url.searchParams.get('t'), 'm')); return reply({ ok: true }); }
    const from = request.headers.get('origin');
    if (!from || (from !== url.origin && ORIGINS.indexOf(from) < 0)) stop(403, 'origin');
    if (!/^application\/json/i.test(request.headers.get('content-type') || '')) stop(415, 'type');
    const raw = await request.text(); if (raw.length > MAX_BODY) stop(413, 'large');
    let b; try { b = JSON.parse(raw); } catch (e) { stop(400, 'json'); }
    if (!b || typeof b !== 'object') stop(400, 'json');
    if (b.website) return reply({ ok: true, state: 'check' }); // a field people never see; only scripts fill it in
    const today = ny(Date.now()).date;

    if (act === 'subscribe' || act === 'report' || act === 'link') {
      const to = String(b.email || '').trim().toLowerCase(); if (to.length > 254 || !EMAIL.test(to)) stop(400, 'email');
      const src = SOURCES.indexOf(b.src) >= 0 ? b.src : 'emails';
      let row = await one(c, 'email=eq.' + q(to));
      const mine = await isMine(c, env, request, b, row, to);
      const quota = async (kind) => {
        const ip = await mac(c, 'ip:' + (request.headers.get('cf-connecting-ip') || ''), 12);
        const recent = (await db(c, 'GET', `email_sends?select=email,ip,at&at=gte.${q(new Date(Date.now() - 864e5).toISOString())}&kind=in.(${ON_DEMAND.join(',')})&or=(email.eq.${q('"' + to + '"')},ip.eq.${q('"' + ip + '"')})&limit=60`)) || [];
        if (recent.filter((x) => x.email === to).length >= 6 || recent.filter((x) => x.ip === ip && Date.parse(x.at) > Date.now() - 36e5).length >= 12) stop(429, 'busy');
        if ((await sentToday(c)) >= c.cap - 5) stop(429, 'full');
        await log(c, [{ email: to, kind, ip }]);
      };
      const make = async (v) => ((await db(c, 'POST', 'email_subscribers?on_conflict=email', [Object.assign({ email: to, source: src }, v)], 'resolution=merge-duplicates,return=representation')) || [])[0];

      if (act === 'link') {
        await quota('link');
        if (row && row.confirmed_at) { if (!(await resend(c, '/emails', envelope(c, to, M.linkMail((await links(c, row.id)).manage, c.postal))))) stop(502, 'send'); }
        return reply({ ok: true, state: 'check' }); // the same answer when there is no such sign-up
      }
      if (act === 'subscribe') {
        const w = cleanWant(b.want, today); if (!Object.keys(w).length) stop(400, 'nothing');
        if (mine) {
          await addCompanies(c, w.watch);
          const v = Object.assign(grant(row || {}, w), { confirmed_at: (row && row.confirmed_at) || new Date().toISOString(), unsubscribed_at: null });
          row = row ? await patch(c, row.id, v) : await make(v);
          return reply({ ok: true, state: 'on', t: await token(c, row.id, 'm'), prefs: prefsOf(row) });
        }
        await quota('confirm');
        const pending = merge(row && row.pending, w);
        row = row ? await patch(c, row.id, { pending }) : await make({ pending });
        if (!(await resend(c, '/emails', envelope(c, to, M.confirmMail(pending, `${M.SITE}/emails/#c=${await token(c, row.id, 'c')}`, c.postal))))) stop(502, 'send');
        return reply({ ok: true, state: 'check' });
      }
      // a report
      const m = cleanModel(b.model); if (!m) stop(400, 'report');
      await quota('report');
      const r = report(await identity(c, m)); if (!r) stop(400, 'report');
      const watch = m.cik ? [{ t: m.ticker, cik: m.cik }] : [];
      let u = null, watchUrl = null, state = 'sent';
      if (mine && row && b.watch === true && watch.length) { await addCompanies(c, watch); row = await patch(c, row.id, Object.assign(grant(row, { watch }), { unsubscribed_at: null })); state = 'on'; }
      else if (watch.length && !(row && row.confirmed_at && arr(row.watch).indexOf(m.ticker) >= 0)) {
        // the link in the email confirms the address and starts the alerts in one tap
        const pending = merge(row && row.pending, { watch });
        row = row ? await patch(c, row.id, { pending }) : await make({ pending });
        watchUrl = `${M.SITE}/emails/#c=${await token(c, row.id, 'c')}`;
      }
      if (row && row.confirmed_at && !row.unsubscribed_at) u = await links(c, row.id);
      const msg = envelope(c, to, await reportMail(r, { u, watchUrl, pdf: b.pdf === true }, c.postal, chartURL(c)), u);
      if (b.pdf === true) msg.attachments = [{ filename: `FiredBunny ${m.ticker} report.pdf`, content: btoa(reportPDF(r)) }];
      if (!(await resend(c, '/emails', msg))) stop(502, 'send');
      return reply({ ok: true, state });
    }

    if (act === 'confirm') {
      const id = await readToken(c, b.c, 'c'), row = id && (await one(c, 'id=eq.' + id)); if (!row) stop(404, 'link');
      let r = row; const w = row.pending;
      if (w) { await addCompanies(c, w.watch); r = await patch(c, id, Object.assign(grant(row, w), { pending: null, confirmed_at: row.confirmed_at || new Date().toISOString(), unsubscribed_at: null })); }
      return reply({ ok: true, state: r.unsubscribed_at || !r.confirmed_at ? 'off' : 'on', added: w ? M.describe(w) : [], t: await token(c, id, 'm'), prefs: prefsOf(r) });
    }
    // everything below needs the person's own link
    const id = await readToken(c, b.t, 'm'); if (!id) stop(404, 'link');
    if (act === 'unsubscribe') { await unsubscribe(c, id); return reply({ ok: true }); }
    if (act === 'forget') { await db(c, 'DELETE', 'email_subscribers?id=eq.' + id, undefined, 'return=minimal'); return reply({ ok: true }); }
    let row = await one(c, 'id=eq.' + id); if (!row) stop(404, 'link');
    if (act === 'prefs') return reply({ ok: true, prefs: prefsOf(row) });
    if (act === 'update') {
      const x = b.prefs || {}, cal = cleanCal(x.cal), course = COURSES.some((k) => k.id === x.course) ? x.course : null;
      row = await patch(c, id, { cal_groups: cal ? cal.g : [], cal_when: cal ? cal.w : row.cal_when, weekly: x.weekly === true, watch: arr(row.watch).filter((t) => arr(x.watch).indexOf(t) >= 0), course, course_pos: course && course === row.course ? row.course_pos : 0,
        dates: arr(row.dates).filter((a) => arr(x.dates).some((d) => d && sameDate(a, d))), confirmed_at: row.confirmed_at || new Date().toISOString(), unsubscribed_at: null });
      return reply({ ok: true, prefs: prefsOf(row) });
    }
    return reply({ error: 'not_found' }, 404);
  } catch (e) {
    if (e instanceof Stop) return reply({ error: e.code }, e.status);
    console.log('email:', act, String((e && e.message) || e).slice(0, 200));
    return reply({ error: 'server' }, 500);
  }
}
/** Is the person asking the owner of this address? Their own link's token, or signed in with that confirmed address. */
async function isMine(c, env, request, b, row, to) {
  if (row && row.confirmed_at && b.t && (await readToken(c, b.t, 'm')) === row.id) return true;
  const j = /^Bearer (.+)$/.exec(request.headers.get('authorization') || ''); if (!j) return false;
  try { return String((await verifyJwt(j[1], siteConfig(env))).email || '').toLowerCase() === to; } catch (e) { return false; }
}
const unsubscribe = async (c, id) => { if (!id) stop(404, 'link'); await patch(c, id, { unsubscribed_at: new Date().toISOString(), pending: null }); };

/* ---------------- the schedule ---------------- */
const ACTIVE = 'confirmed_at=not.is.null&unsubscribed_at=is.null';
export async function emailCron(env, ms) {
  const c = emailConfig(env); if (!c.ready) return 'off';
  const t = ny(ms), did = [];
  const step = async (name, fn) => { try { did.push(name + ' ' + (await fn())); } catch (e) { did.push(name + ' failed: ' + ((e && e.code) || (e && e.message) || 'error')); } };
  if (t.h >= 7 && t.h < 11) await step('daily', () => daily(c, t.date));
  if (M.weekday(t.date) === 0 && t.h >= 17 && t.h < 21) await step('weekly', () => weekly(c, t.date));
  if (t.h >= 6 && t.h < 22 && c.ua) await step('filings', () => filings(c, ms));
  if (t.h === 4 && t.m < 10) await step('tidy', async () => { await db(c, 'POST', 'rpc/email_tidy', {}); return 'done'; });
  if (did.length) console.log('email cron', t.date, t.h + ':' + t.m, did.join('; '));
  return did.join('; ');
}
// room for scheduled emails: three quarters of the plan's daily limit; the rest is for confirmations and account emails
const room = async (c) => Math.max(0, Math.floor(c.cap * 0.75) - (await sentToday(c)));
const mark = (c, rows) => (rows.length ? db(c, 'POST', 'rpc/email_mark', { p: rows }) : null);
async function sendMany(c, list, kind, idem) {
  if (!list.length) return true;
  if (!(await resend(c, '/emails/batch', list.map((x) => envelope(c, x.row.email, x.m, x.u)), idem))) return false;
  await log(c, list.map((x) => ({ email: x.row.email, kind }))).catch(() => {}); // sent is sent, even if the count missed it
  return true;
}
/* Claim, send, then move on: the day is written first, so two runs can never send twice; if sending fails the claim is
   taken back and the next run tries again until 11 am. */
async function daily(c, today) {
  const rows = await db(c, 'GET', `email_subscribers?select=id,email,cal_groups,cal_when,course,course_pos,dates,daily_on&${ACTIVE}&or=(daily_on.is.null,daily_on.lt.${today})&order=daily_on.asc.nullsfirst,id&limit=${c.batch}`);
  if (!rows.length) return 'nobody left';
  const list = [], quiet = [];
  for (const row of rows) {
    const floor = M.addDays(today, -4), last = row.daily_on ? (row.daily_on > floor ? row.daily_on : floor) : M.addDays(today, -1);
    const u = await links(c, row.id), m = M.dailyMail(row, today, last, u, c.postal);
    if (m) list.push({ row, m, u }); else quiet.push(row);
  }
  const go = list.length ? list.slice(0, await room(c)) : [];
  await mark(c, quiet.concat(go.map((x) => x.row)).map((r) => ({ id: r.id, daily_on: today })));
  if (!(await sendMany(c, go, 'daily', `daily-${today}-${go.length ? go[0].row.id : ''}`))) { await mark(c, go.map((x) => ({ id: x.row.id, daily_on: x.row.daily_on || M.addDays(today, -1) }))); return 'send failed'; }
  await mark(c, go.filter((x) => x.m.course || x.m.drop.length).map((x) => Object.assign({ id: x.row.id }, x.m.course ? { course_pos: x.m.course.pos, course_done: x.m.course.done } : {}, x.m.drop.length ? { drop_dates: x.m.drop } : {})));
  return `${go.length} sent, ${quiet.length} with nothing today${list.length > go.length ? `, ${list.length - go.length} over the daily limit` : ''}`;
}
async function weekly(c, sunday) {
  if (!M.calendarCovers(M.addDays(sunday, 7))) return 'the calendar ends here';
  const rows = await db(c, 'GET', `email_subscribers?select=id,email,weekly_on&${ACTIVE}&weekly=is.true&or=(weekly_on.is.null,weekly_on.lt.${sunday})&order=id&limit=${Math.min(c.batch, await room(c)) || 0}`);
  if (!rows.length) return 'nobody left';
  const go = []; for (const row of rows) { const u = await links(c, row.id); go.push({ row, u, m: M.weekMail(sunday, u, c.postal) }); }
  await mark(c, rows.map((r) => ({ id: r.id, weekly_on: sunday })));
  if (!(await sendMany(c, go, 'weekly', `weekly-${sunday}-${rows[0].id}`))) { await mark(c, rows.map((r) => ({ id: r.id, weekly_on: r.weekly_on || M.addDays(sunday, -7) }))); return 'send failed'; }
  return go.length + ' sent';
}
/* Has a watched company filed a quarterly or yearly report? A few companies per run, each about every three hours. */
async function filings(c, ms) {
  const cos = await db(c, 'GET', `email_companies?select=*&or=(checked_at.is.null,checked_at.lt.${q('"' + new Date(ms - 3 * 36e5).toISOString() + '"')})&order=checked_at.asc.nullsfirst&limit=3`);
  let news = 0;
  for (const co of cos) {
    const seen = (v) => db(c, 'PATCH', 'email_companies?ticker=eq.' + q(co.ticker), Object.assign({ checked_at: new Date(ms).toISOString() }, v), 'return=minimal');
    let s = null;
    try { const r = await fetch(`${c.sec}/submissions/CIK${String(co.cik).padStart(10, '0')}.json`, { headers: { 'User-Agent': c.ua, Accept: 'application/json' }, signal: timeout(12000) }); if (r.ok) s = await r.json(); } catch (e) { /* next time */ }
    if (!s) { await seen({}); continue; }
    // the number came from a browser: keep it only if the SEC says this company has that ticker
    if (!sameTicker(s.tickers, co.ticker)) { await db(c, 'DELETE', 'email_companies?ticker=eq.' + q(co.ticker), undefined, 'return=minimal'); continue; }
    const f = (s.filings && s.filings.recent) || {}, i = arr(f.form).findIndex((x) => /^(10-Q|10-K|20-F|40-F)$/.test(x)), accn = i >= 0 ? f.accessionNumber[i] : null, name = String(s.name || co.ticker).slice(0, 80);
    if (!accn || accn === co.last_filed || !co.last_filed) { await seen({ name, last_filed: accn || co.last_filed || 'none' }); continue; } // the first look only takes note
    let from = 0, all = true;
    for (;;) { // a hundred at a time; an interrupted run repeats with the same keys, which Resend answers without sending twice
      const rows = await db(c, 'GET', `email_subscribers?select=id,email&${ACTIVE}&watch=cs.${q('{"' + co.ticker + '"}')}&order=id&limit=100&offset=${from}`);
      if (!rows.length) break;
      if (rows.length > (await room(c))) { all = false; break; } // over today's limit: tell them at a later check
      const go = []; for (const row of rows) { const u = await links(c, row.id); go.push({ row, u, m: M.filedMail({ ticker: co.ticker, name }, f.form[i], f.filingDate[i], u, c.postal) }); }
      if (!(await sendMany(c, go, 'filed', `filed-${accn}-${from}`))) { all = false; break; }
      news += go.length; from += 100;
      if (rows.length < 100) break;
    }
    await seen(all ? { name, last_filed: accn } : { name });
  }
  return `${cos.length} checked, ${news} told`;
}
