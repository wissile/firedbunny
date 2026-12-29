/* What FiredBunny's emails look like and say (worker/email.js decides who gets which, and when). Same dark card as the
   account emails (supabase/email/). Every value that came from outside goes through esc(). Each maker returns
   { subject, html, text }. */
import { KINDS, EVENTS, COURSES, CAL_END } from './email-data.js';
import { derive, verdicts, headline, VL, money, usd, isN, dShort } from './email-earn.js';

export const SITE = 'https://firedbunny.com';
const SANS = "'IBM Plex Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const DISP = "'Bebas Neue','Arial Narrow','Roboto Condensed',Arial,sans-serif";
const INK = '#e8edf5', SOFT = '#c4cad5', MUTE = '#8b95a8', DIM = '#7d879a', GOLD = '#e8ad4f', LINE = '#1f2a3d', UP = '#4cc38a', DOWN = '#ff7a6b';
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const link = (path, campaign) => SITE + path + (path.indexOf('?') < 0 ? '?' : '&') + 'utm_source=firedbunny&utm_medium=email&utm_campaign=' + campaign;
const p = (html, style) => `<p style="margin:0 0 16px;font:400 16px/1.6 ${SANS};color:${SOFT};${style || ''}">${html}</p>`;
const h2 = (t) => `<h2 style="margin:26px 0 12px;font:600 12px/1.3 ${SANS};letter-spacing:.12em;text-transform:uppercase;color:${GOLD}">${t}</h2>`;
const a = (href, t) => `<a href="${esc(href)}" target="_blank" style="color:${GOLD};text-decoration:underline">${t}</a>`;
const btn = (href, t) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 20px"><tr><td align="center" bgcolor="${GOLD}" style="border-radius:6px;background:${GOLD}"><a href="${esc(href)}" target="_blank" style="display:inline-block;padding:14px 26px;font:600 16px/1 ${SANS};color:#1a1206;text-decoration:none;border-radius:6px">${t}</a></td></tr></table>`;

/* o = { pre: preview line, title, body, foot: html under the card } */
function shell(o) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="supported-color-schemes" content="dark light"><title>${esc(o.title)}</title>
<style>@font-face{font-family:'Bebas Neue';src:url(${SITE}/email/fonts/bebas-neue-latin-400-normal.woff2) format('woff2')}body{margin:0;padding:0;background:#0b0f19}@media (max-width:600px){.fbp{padding:28px 20px!important}.fbt{font-size:34px!important}}</style></head>
<body style="margin:0;padding:0;background:#0b0f19" bgcolor="#0b0f19">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#0b0f19;font-size:1px;line-height:1px">${esc(o.pre || '')}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0b0f19" style="background:#0b0f19"><tr><td align="center" style="padding:32px 12px 40px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px">
<tr><td style="padding:0 4px 16px"><a href="${SITE}" style="text-decoration:none"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding-right:10px;vertical-align:middle"><img src="${SITE}/email/fb-mark-144.png" width="34" height="34" alt="" style="display:block;width:34px;height:34px;border:0"></td><td style="vertical-align:middle;font:italic 700 20px/1 ${SANS};white-space:nowrap"><span style="color:#ffb52e">Fired</span><span style="color:${INK}">Bunny</span></td></tr></table></a></td></tr>
<tr><td bgcolor="#111827" style="background:#111827;border:1px solid ${LINE};border-top:3px solid #ff8a2e;border-radius:10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="fbp" style="padding:34px 36px 26px">
<h1 class="fbt" style="margin:0 0 18px;font:700 38px/1 ${DISP};text-transform:uppercase;color:${INK}">${esc(o.title)}</h1>
${o.body}
</td></tr></table></td></tr>
<tr><td style="padding:20px 16px 0;font:400 12px/1.6 ${SANS};color:${DIM}" align="center">${o.foot}</td></tr>
</table></td></tr></table></body></html>`;
}
const f = (href, t) => `<a href="${esc(href)}" style="color:${DIM};text-decoration:underline">${t}</a>`;
/* why = "You asked for..."; u = { manage, unsub } links; postal = FluidWeb's mailing address */
function foot(why, u, postal) {
  return `${esc(why)}<br>${u ? `${f(u.manage, 'Change what you get')} &middot; ${f(u.unsub, 'Stop all emails')}<br>` : ''}Education, not advice. FiredBunny is run by FluidWeb LLC, ${esc(postal)}.`;
}
const footText = (why, u, postal) => `\n--\n${why}\n${u ? `Change what you get: ${u.manage}\nStop all emails: ${u.unsub}\n` : ''}Education, not advice. FiredBunny is run by FluidWeb LLC, ${postal}.\n`;

/* ---------------- dates ---------------- */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const D = (s) => new Date(s + 'T00:00:00Z');
export const addDays = (s, n) => new Date(D(s).getTime() + n * 864e5).toISOString().slice(0, 10);
export const weekday = (s) => D(s).getUTCDay();
export const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(D(s)) && D(s).toISOString().slice(0, 10) === s;
const day = (s) => `${WD[weekday(s)]}, ${MON[+s.slice(5, 7) - 1]} ${+s.slice(8)}`;
const full = (s) => `${MON[+s.slice(5, 7) - 1]} ${+s.slice(8)}, ${s.slice(0, 4)}`;
export const daysBetween = (x, y) => Math.round((D(y) - D(x)) / 864e5);

/* ---------------- calendar events ---------------- */
const SURE = ['', ' The date is worked out from the usual schedule.', ' The date is an estimate.'];
export const eventsOn = (date, groups) => EVENTS.filter((e) => e[0] === date && groups.indexOf(KINDS[e[2]].g) >= 0);
function eventHTML(e, campaign) {
  const k = KINDS[e[2]];
  return `<div style="padding:12px 0;border-top:1px solid ${LINE}"><p style="margin:0;font:600 16px/1.4 ${SANS};color:${INK}">${esc(e[3])}${e[1] ? ` <span style="font-weight:400;color:${MUTE}">${esc(e[1])}</span>` : ''}</p><p style="margin:4px 0 0;font:400 14px/1.55 ${SANS};color:${SOFT}">${esc(k.w)}${SURE[e[4]]}${k.l ? ' ' + a(link(k.l, campaign), 'What it means') : ''}</p></div>`;
}
const eventText = (e) => `- ${e[3]}${e[1] ? ', ' + e[1] : ''}\n  ${KINDS[e[2]].w}${SURE[e[4]]}`;

/* ---------------- personal dates ----------------
   wash  d = the day they sold at a loss: day 31 after it is the first day a new purchase falls outside the window
   long  d = the day they bought: long-term means held more than one year, so the first day is a year after the next day
   apr   d = the last day of a 0% rate */
export function target(x) {
  if (x.k === 'wash') return addDays(x.d, 31);
  if (x.k === 'long') { const n = addDays(x.d, 1); const y = new Date(Date.UTC(+n.slice(0, 4) + 1, +n.slice(5, 7) - 1, +n.slice(8))); return y.toISOString().slice(0, 10); }
  return x.d;
}
const LEAD = { wash: [0], long: [14, 0], apr: [60, 14] };
/** The personal reminders due after `last` and up to `today`; done = nothing more to send for it. */
export function datesDue(dates, last, today) {
  const out = [];
  (Array.isArray(dates) ? dates : []).forEach((x) => {
    if (!x || !LEAD[x.k] || !isDate(x.d)) return;
    const t = target(x), leads = LEAD[x.k];
    const hit = leads.filter((n) => { const on = addDays(t, -n); return on > last && on <= today; }).pop();
    if (hit !== undefined) out.push({ x, left: daysBetween(today, t), t, done: hit === leads[leads.length - 1] });
  });
  return out;
}
function dateCopy(o) {
  const s = o.x.s || '', what = s || 'the stock', n = Math.max(0, o.left), days = n === 1 ? 'tomorrow' : `in ${n} days`;
  if (o.x.k === 'wash') return { subject: `Wash-sale window closed${s ? ': ' + s : ''}`, h: 'Your 30-day window has closed', path: '/lessons/wash-sale-rule/',
    t: `You sold ${what} at a loss on ${full(o.x.d)}. Buying it back from today is more than 30 days after that sale, so a new purchase no longer turns it into a wash sale. Purchases in the 30 days before the sale, and in your IRA or your spouse’s account, count too, so check those.` };
  if (o.x.k === 'long') return { subject: n ? `${s || 'Your shares'}: long-term ${days}` : `${s || 'Your shares'}: long-term from today`, h: n ? `Long-term ${days}` : 'Long-term from today', path: '/lessons/short-vs-long-term-gains/',
    t: `Shares of ${what} you bought on ${full(o.x.d)} count as held for more than one year from ${full(o.t)}. Gains on sales from that day on are taxed at long-term rates; before it, at your ordinary rate. Taxes are one part of the decision, not a reason to hold or sell by themselves.` };
  return { subject: `Your 0% rate ends ${days}`, h: `Your 0% rate ends ${days}`, path: '/lessons/0-percent-apr-and-balance-transfers/',
    t: `The 0% period you noted ends on ${full(o.t)}. Any balance left after that is charged the card’s regular rate. Divide what’s left by the months remaining to see the payment that clears it, and check the end date on your statement.` };
}

/* ---------------- the emails ---------------- */
const GROUP_T = { fed: 'Fed decisions', inflation: 'inflation', jobs: 'jobs', growth: 'growth and spending', markets: 'market closures and options expiration', tax: 'tax deadlines', benefits: 'benefits and Medicare' };
const LIST = (x) => (x.length < 2 ? x.join('') : x.slice(0, -1).join(', ') + ' and ' + x[x.length - 1]);
/** What a set of wishes means, in words (the confirmation email and the page after it). */
export function describe(w) {
  const out = [];
  if (w.cal && w.cal.g.length) out.push(`Calendar reminders: ${LIST(w.cal.g.map((g) => GROUP_T[g]))}, ${LIST(w.cal.w.slice().sort((x, y) => y - x).map((n) => (n === 0 ? 'on the morning' : n === 1 ? 'the day before' : 'a week before')))}`);
  if (w.weekly) out.push('The week ahead, every Sunday evening');
  (w.watch || []).forEach((x) => out.push(`An email when ${x.t} files its next report`));
  const c = w.course && COURSES.find((x) => x.id === w.course);
  if (c) out.push(`${c.t}, one lesson each weekday (${c.ls.length} lessons)`);
  (w.dates || []).forEach((x) => out.push(x.k === 'wash' ? `When the wash-sale window closes${x.s ? ' for ' + x.s : ''}, ${full(target(x))}` : x.k === 'long' ? `When ${x.s || 'your shares'} turn long-term, ${full(target(x))}` : `Before your 0% rate ends on ${full(x.d)}`));
  return out;
}
export function confirmMail(w, url, postal) {
  const items = describe(w), why = 'You get this one email because someone typed this address on firedbunny.com. If it wasn’t you, ignore it: nothing else will come.';
  return { subject: 'Confirm your FiredBunny emails',
    html: shell({ pre: 'One tap and they start.', title: 'Confirm your emails', body: p('You asked for:') + `<ul style="margin:0 0 20px;padding-left:20px;font:400 16px/1.6 ${SANS};color:${INK}">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` + btn(url, 'Yes, send them') + p('You can change or stop them from any email.', `font-size:14px;color:${MUTE}`), foot: foot(why, null, postal) }),
    text: `You asked for:\n${items.map((x) => '- ' + x).join('\n')}\n\nConfirm: ${url}\n${footText(why, null, postal)}` };
}
export function linkMail(url, postal) {
  const why = 'Someone asked for this link on firedbunny.com. If it wasn’t you, ignore it.';
  return { subject: 'Your FiredBunny email settings', html: shell({ pre: 'Change or stop your emails.', title: 'Your email settings', body: p('This link opens the emails you get from FiredBunny. Anyone who has it can change them, so don’t forward it.') + btn(url, 'Open my settings'), foot: foot(why, null, postal) }), text: `Open your email settings: ${url}\n${footText(why, null, postal)}` };
}
/** The one daily email: calendar reminders, personal dates and the course lesson together. null = nothing today. */
export function dailyMail(row, today, last, u, postal) {
  const groups = row.cal_groups || [], when = (row.cal_when || []).map(Number);
  const soon = groups.length ? [0, 1, 7].filter((n) => when.indexOf(n) >= 0).map((n) => ({ n, date: addDays(today, n), ev: eventsOn(addDays(today, n), groups) })).filter((x) => x.ev.length) : [];
  const due = datesDue(row.dates, last, today);
  const c = row.course && weekday(today) >= 1 && weekday(today) <= 5 ? COURSES.find((x) => x.id === row.course) : null;
  const i = row.course_pos || 0, l = c && c.ls[i];
  if (!soon.length && !due.length && !l) return null;
  const lab = { 0: 'Today', 1: 'Tomorrow', 7: 'In a week' };
  let body = '', text = '', subject = '', title = '';
  const lead = (s, t) => { if (!subject) { subject = s; title = t; } };
  due.forEach((o) => { const d = dateCopy(o); lead(d.subject, d.h); body += h2('Your date') + p(`<b style="color:${INK}">${esc(d.h)}.</b> ${esc(d.t)} ${a(link(d.path, 'dates'), 'The lesson')}`); text += `${d.h}\n${d.t}\n${SITE + d.path}\n\n`; });
  soon.forEach((x) => {
    const n = x.ev.length;
    lead(`${lab[x.n]}: ${x.ev[0][3]}${n > 1 ? ` and ${n - 1} more` : x.ev[0][1] ? ', ' + x.ev[0][1] : ''}`, x.n === 0 ? 'On the calendar today' : x.n === 1 ? 'Coming up tomorrow' : 'One week to go');
    body += h2(`${lab[x.n]} &middot; ${day(x.date)}`) + x.ev.map((e) => eventHTML(e, 'calendar')).join(''); text += `${lab[x.n].toUpperCase()}, ${day(x.date)}\n${x.ev.map(eventText).join('\n')}\n\n`;
  });
  if (soon.length) { body += p(a(link('/calendar/', 'calendar'), 'Open the calendar'), 'margin-top:16px'); }
  if (l) {
    const end = i + 1 >= c.ls.length;
    lead(`${c.t}, ${i + 1} of ${c.ls.length}: ${l.t}`, l.t);
    body += h2(`${esc(c.t)} &middot; lesson ${i + 1} of ${c.ls.length}`) + (title === l.t ? '' : `<p style="margin:0 0 8px;font:600 20px/1.3 ${SANS};color:${INK}">${esc(l.t)}</p>`) + p(esc(l.i)) + (l.p.length ? `<ul style="margin:0 0 18px;padding-left:20px;font:400 15px/1.6 ${SANS};color:${SOFT}">${l.p.map((x) => `<li style="margin-bottom:6px">${esc(x)}</li>`).join('')}</ul>` : '')
      + btn(link(l.u, 'course'), `Open the lesson (${l.m} min)`) + (end ? p(`That’s the last lesson of this course. ${a(link('/courses/', 'course'), 'Pick another')}`) : p(`Next: ${esc(c.ls[i + 1].t)}.`, `font-size:14px;color:${MUTE}`));
    text += `${c.t}, lesson ${i + 1} of ${c.ls.length}: ${l.t}\n${l.i}\n${SITE + l.u}\n\n`;
  }
  const why = 'You asked for these reminders on firedbunny.com.';
  return { subject, html: shell({ pre: text.replace(/\s+/g, ' ').slice(0, 110), title, body, foot: foot(why, u, postal) }), text: text + footText(why, u, postal),
    course: l ? { pos: i + 1, done: i + 1 >= c.ls.length } : null, drop: due.filter((o) => o.done).map((o) => o.x) };
}
/** Sunday evening: the seven days from Monday, and one lesson. The same for everyone but the links. */
export function weekMail(sunday, u, postal) {
  const from = addDays(sunday, 1), to = addDays(sunday, 7), all = EVENTS.filter((e) => e[0] >= from && e[0] <= to), days = [...new Set(all.map((e) => e[0]))];
  const ls = COURSES.reduce((x, c) => x.concat(c.ls), []), l = ls[(Math.floor(D(sunday).getTime() / 6048e5) * 7) % ls.length];
  const title = `${MON[+from.slice(5, 7) - 1]} ${+from.slice(8)}: the week ahead`;
  const big = all.find((e) => /^(fomc|fomcsep|cpi|jobs)$/.test(e[2])) || all[0];
  const none = 'Nothing big is on the calendar this week.';
  const body = (days.length ? days.map((d) => h2(day(d)) + all.filter((e) => e[0] === d).map((e) => eventHTML(e, 'weekly')).join('')).join('') : p(none))
    + h2('Five minutes well spent') + p(`<b style="color:${INK}">${esc(l.t)}.</b> ${esc(l.i)}`) + btn(link(l.u, 'weekly'), 'Read or listen') + p(a(link('/calendar/', 'weekly'), 'The full calendar'));
  const why = 'You asked for the Sunday email on firedbunny.com.';
  return { subject: big ? `The week ahead: ${big[3]}, ${WD[weekday(big[0])]}` : 'The week ahead: a quiet one', html: shell({ pre: all.slice(0, 4).map((e) => e[3]).join(', '), title, body, foot: foot(why, u, postal) }),
    text: `${title}\n\n${days.map((d) => day(d) + '\n' + all.filter((e) => e[0] === d).map(eventText).join('\n')).join('\n\n') || none}\n\nLesson: ${l.t} ${SITE + l.u}\n` + footText(why, u, postal) };
}
export const calendarCovers = (d) => d <= CAL_END;
export function filedMail(co, form, filed, u, postal) {
  const url = link('/tools/earnings-lookup/?t=' + encodeURIComponent(co.ticker), 'filed'), kind = form === '10-Q' ? 'quarterly report' : 'yearly report';
  const why = `You asked to hear when ${co.ticker} reports.`;
  return { subject: `${co.ticker} filed its ${kind}`, html: shell({ pre: 'See it in plain words.', title: `${co.ticker} just reported`, body: p(`${esc(co.name)} filed its ${kind} (${esc(form)}) with the SEC on ${full(filed)}. The report card compares it with a year ago: sales, profit, margins, cash, debt and share count, in plain words.`) + btn(url, `Open the ${esc(co.ticker)} report card`) + p('The numbers can take a few hours to appear after a filing.', `font-size:14px;color:${MUTE}`), foot: foot(why, u, postal) }), text: `${co.name} filed its ${kind} (${form}) on ${full(filed)}.\n${url}\n` + footText(why, u, postal) };
}

/* ---------------- the earnings report ---------------- */
const clean = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\u2060/g, '');
/** The report card for a checked model (worker/email.js cleanModel), worked out here with the page's own rules. */
export function report(m) {
  const d = derive(m); if (!d.L) return null;
  const VS = verdicts(d), H = headline(VS);
  return { ticker: m.ticker, name: m.name, quarter: d.qName, end: dShort(d.L.end), released: m.latest.release ? dShort(m.latest.release.date) : '', head: H.head,
    count: `${H.n.up} improving, ${H.n.flat} steady, ${H.n.down} weakening${H.n.na ? `, ${H.n.na} without data` : ''}`,
    facts: [['Revenue, 12 months', money(d.ttm.revenue)], ['Net income, 12 months', money(d.ttm.netInc)], ['Share price', isN(d.price) ? usd(d.price) + ' (' + dShort(d.priceDate) + ')' : 'n/a'], ['P/E', isN(d.pe) ? d.pe.toFixed(1) + '×' : 'n/a']].map((x) => [x[0], clean(x[1])]),
    rows: VS.map((v) => ({ t: clean(v.title), v: v.neutral ? 'neu' : v.v, l: clean(v.neutral ? v.vl || 'No data' : VL[v.v]), big: clean(v.big), text: clean(v.text) })) };
}
export const REPORT_NOTE = 'A snapshot of one report, worked out with simple rules from the numbers filed with the SEC. It has no analyst estimates or company guidance, and it is not a forecast or a reason to buy or sell.';
export function reportMail(r, o, postal) {
  const col = { up: UP, down: DOWN, flat: SOFT, neu: GOLD, na: MUTE }, url = link('/tools/earnings-lookup/?t=' + encodeURIComponent(r.ticker), 'report');
  const why = `You asked for this ${r.ticker} report on firedbunny.com.`;
  const rows = r.rows.map((x) => `<div style="padding:14px 0;border-top:1px solid ${LINE}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="font:600 16px/1.4 ${SANS};color:${INK}">${esc(x.t)} <span style="color:${MUTE};font-weight:400">${esc(x.big)}</span></td><td align="right" style="font:600 13px/1.4 ${SANS};color:${col[x.v]};white-space:nowrap">${esc(x.l)}</td></tr></table><p style="margin:4px 0 0;font:400 14px/1.55 ${SANS};color:${SOFT}">${esc(x.text)}</p></div>`).join('');
  const body = p(`<b style="color:${INK}">${esc(r.name)}</b>, ${esc(r.quarter)} (ended ${esc(r.end)}${r.released ? `, results out ${esc(r.released)}` : ''}), against the same quarter a year earlier.`)
    + `<p style="margin:0 0 4px;font:600 24px/1.2 ${SANS};color:${GOLD}">${esc(r.head)}</p>` + p(esc(r.count), `font-size:14px;color:${MUTE}`)
    + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px">${r.facts.map((x) => `<tr><td style="padding:3px 0;font:400 14px/1.5 ${SANS};color:${MUTE}">${esc(x[0])}</td><td align="right" style="padding:3px 0;font:600 14px/1.5 ${SANS};color:${INK}">${esc(x[1])}</td></tr>`).join('')}</table>` + rows
    + `<div style="height:22px"></div>` + btn(url, 'Open it with the charts')
    + (o.watchUrl ? p(`<b style="color:${INK}">Want the next one?</b> ${a(o.watchUrl, `Email me when ${esc(r.ticker)} files its next report`)}`) : '') + p(REPORT_NOTE, `font-size:13px;color:${MUTE}`);
  return { subject: `${r.ticker} report card: ${r.head.toLowerCase()} (${r.quarter})`, html: shell({ pre: r.count, title: `${r.ticker} report card`, body, foot: foot(why, o.u, postal) }),
    text: `${r.name}, ${r.quarter}\n${r.head}: ${r.count}\n\n${r.rows.map((x) => `${x.t}: ${x.l} (${x.big})\n${x.text}`).join('\n\n')}\n\nCharts: ${url}\n${o.watchUrl ? `\nEmail me when ${r.ticker} files its next report: ${o.watchUrl}\n` : ''}\n${REPORT_NOTE}\n` + footText(why, o.u, postal) };
}

/* ---------------- the same report as a PDF ----------------
   One or two Letter pages, written by hand with the PDF standard fonts, so nothing is embedded and it costs almost no
   CPU. Text is WinAnsi: the few signs outside it are swapped first. */
const WIN = { '−': '-', '≈': '~', '’': '\x92', '‘': '\x91', '“': '\x93', '”': '\x94', '–': '\x96', '—': '\x97', '…': '\x85', '•': '\x95' };
const win = (s) => String(s).replace(/[−≈’‘“”–—…•]/g, (c) => WIN[c]).replace(/[^\x20-\x7e\x80-\xff]/g, '');
const pq = (s) => win(s).replace(/[\\()]/g, '\\$&');
// Helvetica widths (1/1000 em) for ASCII 32-126; anything else counts as an average letter
const HW = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
const width = (s, size, bold) => { let w = 0; const t = win(s); for (let i = 0; i < t.length; i++) w += HW[t.charCodeAt(i) - 32] || 556; return (w / 1000) * size * (bold ? 1.07 : 1); };
function wrap(s, size, max) { const out = []; let line = ''; String(s).split(' ').forEach((w) => { const t = line ? line + ' ' + w : w; if (line && width(t, size) > max) { out.push(line); line = w; } else line = t; }); if (line) out.push(line); return out; }
export function reportPDF(r) {
  const L = 54, R = 558, pages = []; let y, c;
  const page = () => { c = []; pages.push(c); y = 738; };
  const rgb = { ink: '0.09 0.11 0.16', mute: '0.38 0.42 0.5', up: '0.05 0.5 0.3', down: '0.75 0.2 0.12', gold: '0.65 0.42 0.05' };
  const put = (x, s, size, bold, col) => c.push(`BT /F${bold ? 2 : 1} ${size} Tf ${rgb[col || 'ink']} rg ${x.toFixed(1)} ${y.toFixed(1)} Td (${pq(s)}) Tj ET`);
  const para = (s, size, col) => wrap(s, size, R - L).forEach((l) => { put(L, l, size, false, col); y -= size * 1.4; });
  const rule = () => c.push(`0.82 0.85 0.9 RG 0.7 w ${L} ${y.toFixed(1)} m ${R} ${y.toFixed(1)} l S`);
  page();
  put(L, 'FiredBunny', 12, true, 'gold'); put(R - width('firedbunny.com', 10), 'firedbunny.com', 10, false, 'mute'); y -= 32;
  put(L, `${r.ticker} report card`, 24, true); y -= 20;
  para(`${r.name}. ${r.quarter[0].toUpperCase() + r.quarter.slice(1)}, ended ${r.end}, against the same quarter a year earlier.`, 10.5, 'mute'); y -= 12;
  put(L, r.head, 16, true, 'gold'); y -= 15; para(r.count, 10.5, 'mute'); y -= 6;
  r.facts.forEach((x) => { put(L, x[0], 10.5, false, 'mute'); put(L + 170, x[1], 10.5, true); y -= 15; }); y -= 4;
  r.rows.forEach((x) => {
    const lines = wrap(x.text, 10, R - L);
    if (y - 34 - lines.length * 13.5 < 60) page();
    rule(); y -= 17; put(L, x.t, 12, true); put(L + width(x.t, 12, true) + 8, x.big, 12, false, 'mute');
    put(R - width(x.l, 11, true), x.l, 11, true, { up: 'up', down: 'down', neu: 'gold' }[x.v] || 'mute'); y -= 16;
    lines.forEach((l) => { put(L, l, 10); y -= 13.5; }); y -= 1;
  });
  if (y < 84) page();
  rule(); y -= 16; para(REPORT_NOTE, 9, 'mute'); para('Published by FluidWeb LLC. Education, not advice.', 9, 'mute');
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(' ')}] /Count ${pages.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];
  pages.forEach((q, i) => { const s = q.join('\n'); objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`, `<< /Length ${s.length} >>\nstream\n${s}\nendstream`); });
  let out = '%PDF-1.4\n'; const at = [];
  objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  return out + `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((n) => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`; // one character = one byte: btoa() encodes it as is
}
