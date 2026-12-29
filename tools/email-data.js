// Make what the email Worker (worker/email.js) needs from the site's own sources, so emails and pages never disagree:
//   worker/email-data.js  the calendar's events in the groups people can choose, and every course with its lessons
//   worker/email-earn.js  the earnings report's math, sentences and charts (the @worker parts of src/mod-z-earn-ui.js)
// tools/build.py runs it on every build; commit the two files when they change. Usage: node tools/email-data.js [--check]
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..'), SRC = path.join(ROOT, 'src');

/* ---- load the site's data (the same stand-in browser the narration script uses) ---- */
const noop = () => {};
const el = () => ({ style: {}, dataset: {}, setAttribute: noop, appendChild: noop, addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, querySelector: () => null, querySelectorAll: () => [] });
const ctx = { console: { log: noop, warn: noop, error: noop }, setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop, Math, JSON, Date, Intl, Promise, URLSearchParams, URL };
ctx.window = ctx; ctx.globalThis = ctx;
ctx.document = { addEventListener: noop, removeEventListener: noop, dispatchEvent: noop, createElement: el, createElementNS: el, head: el(), body: el(), documentElement: el(), querySelector: () => null, querySelectorAll: () => [], getElementById: () => null };
ctx.localStorage = ctx.sessionStorage = { getItem: () => null, setItem: noop, removeItem: noop };
ctx.CustomEvent = function () {}; ctx.addEventListener = noop; ctx.removeEventListener = noop;
ctx.location = { protocol: 'file:', hash: '', search: '', pathname: '/' }; ctx.navigator = { userAgent: 'node' };
ctx.matchMedia = () => ({ matches: false, addEventListener: noop }); ctx.requestAnimationFrame = noop;
vm.createContext(ctx);
const first = ['core.js', 'brand.js', 'content.js', 'content-money.js', 'content-macro.js', 'content-realco.js', 'account.js', 'assets.js', 'routes.js'];
const fixed = ['mod-options.js', 'mod-charts.js', 'mod-risk.js', 'mod-company.js', 'mod-play.js', 'mod-indicator.js'];
const mods = fs.readdirSync(SRC).filter((f) => /^mod-.*\.js$/.test(f));
for (const f of first.concat(fixed, mods.filter((m) => !fixed.includes(m)).sort())) {
  try { vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), ctx, { filename: f }); } catch (e) { process.stderr.write(`email-data: ${f}: ${e.message}\n`); }
}
const SML = ctx.SML;
const strip = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/* ---- the calendar, in the groups of SML.emails.GROUPS (src/mod-y-emails.js) ---- */
const GROUPS = SML.emails && SML.emails.GROUPS;
if (!GROUPS) throw new Error('email-data: src/mod-y-emails.js did not load');
const groupOf = {}; GROUPS.forEach((g) => g.kinds.forEach((k) => { groupOf[k] = g.id; }));
const kinds = {};
const events = SML.calendarEvents.filter((e) => groupOf[e.kind] && !e.weekly).map((e) => {
  if (!kinds[e.kind]) kinds[e.kind] = { g: groupOf[e.kind], w: strip(SML.calendarKinds[e.kind].why || SML.calendarKinds[e.kind].what), l: SML.routes.path(e.lesson) || '' };
  return [e.d, e.time, e.kind, strip(e.title), e.status === 'confirmed' ? 0 : e.status === 'rule' ? 1 : 2];
});
/* ---- courses and lessons, in reading order ---- */
const courses = SML.courses.map((c) => ({
  id: c.id, t: strip(c.title), u: SML.routes.path('c-' + c.id),
  ls: SML.lessons.filter((l) => l.course === c.id).sort((a, b) => (a.order || 0) - (b.order || 0)).map((l) => ({ t: strip(l.title), u: SML.routes.path(l.id), i: strip(l.idea || l.summary), p: (l.points || []).slice(0, 3).map(strip), m: l.mins || 4 })),
})).filter((c) => c.ls.length);
/* ---- the reading list under an earnings report, and the notes a lookup may carry ---- */
const urls = {}; SML.lessons.forEach((l) => { urls[l.id] = [strip(l.title), SML.routes.path(l.id)]; });
const last = SML.calendarEvents.filter((e) => e.d < '2028').map((e) => e.d).sort().pop();
const data = `// Made by tools/email-data.js from src/ (calendar, courses, lessons). Do not edit: change src/ and build.
export const CAL_END = ${JSON.stringify(last)};
export const GROUPS = ${JSON.stringify(GROUPS.map((g) => ({ id: g.id, t: g.t })))};
export const KINDS = ${JSON.stringify(kinds)};
// [date, time, kind, title, 0 confirmed | 1 by rule | 2 estimate]
export const EVENTS = [
${events.map((e) => JSON.stringify(e)).join(',\n')}
];
export const COURSES = [
${courses.map((c) => JSON.stringify(c)).join(',\n')}
];
// lessons a report links to: id -> [title, address]
export const LESSONS = ${JSON.stringify(Object.fromEntries(Object.entries(urls).filter(([id]) => /^l-rc-/.test(id))))};
// every data note src/mod-z-earn-data.js can write; a report repeats no other
export const NOTES = ${JSON.stringify(Object.values(SML.earn.NOTES))};
`;
/* ---- the earnings math ---- */
const ui = fs.readFileSync(path.join(SRC, 'mod-z-earn-ui.js'), 'utf8');
const parts = [...ui.matchAll(/\/\* @worker:start \*\/\n([\s\S]*?)\/\* @worker:end \*\//g)].map((m) => m[1]);
if (parts.length !== 5) throw new Error('email-data: expected five @worker parts in mod-z-earn-ui.js, found ' + parts.length);
const earn = `// Made by tools/email-data.js from the @worker parts of src/mod-z-earn-ui.js. Do not edit: change src/ and build.
const MINUS = '−';
const NF = {};
const num0 = (v, d) => (NF[d] || (NF[d] = new Intl.NumberFormat('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }))).format(Math.abs(v));
// SML.fmt (src/core.js), in English
const F = {
  minus: MINUS,
  num: (v, d) => (v < 0 ? MINUS : '') + num0(v, d || 0),
  pct: (v, d) => (v < 0 ? MINUS : '') + num0(v, d == null ? 1 : d) + '%',
  spct: (v, d) => (v > 0 ? '+' : v < 0 ? MINUS : '') + num0(v, d == null ? 1 : d) + '%',
};
// drawing helpers of src/core.js
const esc = ${SML.esc};
const clamp = ${SML.clamp};
const R1 = ${SML.R1};
const SML = { R1, uid: (s) => s, lin: ${SML.lin}, ticks: ${SML.ticks} };
const S = {
${['wrap', 'line', 'rect', 'text', 'poly', 'polygon', 'path', 'circle'].map((k) => `  ${k}: ${SML.svg[k]},`).join('\n')}
};
${parts.join('\n')}
export { derive, verdicts, headline, VL, money, usd, isN, dShort, esc, tw, figures, marginsOn, says, shareReads, happened, lensStart, lensCalc, heads, countLine, SNAPSHOT, ONEQ, kpis, datesLine, filingLinks, PANELS, tableCols, tableRows, MORE, LENSNOTE, noteLines, C, ORDER,
  drawBars, drawLines, drawPrice, drawLens, emptySVG, spark, axMoney, axPct, axUsd, shares, P };
`;
const out = { 'email-data.js': data, 'email-earn.js': earn };
let stale = 0;
for (const f of Object.keys(out)) {
  const p = path.join(ROOT, 'worker', f), old = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  if (old === out[f]) continue;
  stale++;
  if (!process.argv.includes('--check')) fs.writeFileSync(p, out[f]);
}
console.log(`email-data: ${events.length} events, ${courses.length} courses, ${courses.reduce((n, c) => n + c.ls.length, 0)} lessons${stale ? (process.argv.includes('--check') ? ' (out of date)' : ' (updated)') : ''}`);
if (stale && process.argv.includes('--check')) process.exit(1);
