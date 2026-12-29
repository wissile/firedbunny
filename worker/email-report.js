/* The earnings report somebody asked to have emailed: everything the earnings lookup page shows for a company, with every
   chart, as an email (reportMail) and as a PDF (reportPDF). The numbers, sentences and charts come from the page's own code
   (worker/email-earn.js), so the three cannot disagree. A new section on the page needs a line in both functions here. */
import { derive, verdicts, headline, VL, dShort, figures, marginsOn, says, shareReads, happened, lensStart, lensCalc, heads, countLine, SNAPSHOT, ONEQ, kpis, datesLine, filingLinks, PANELS, tableCols, tableRows, MORE, LENSNOTE, noteLines, C, ORDER, isN, usd } from './email-earn.js';
import { LESSONS } from './email-data.js';
import { SITE, SANS, INK, SOFT, MUTE, GOLD, LINE, UP, DOWN, esc, link, p, h2, a, btn, shell, foot, footText } from './email-mail.js';
import { taker, specSVG, shapes, pdfChart, pack, THEME } from './email-chart.js';

const plain = (s) => String(s).replace(/<\/(p|li|span)>(?=<)/g, ' ').replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|#39);/g, (_, k) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[k])).replace(/\u2060/g, '').trim();
const LEGEND = { margin: [['info', 'Gross'], ['acc', 'Operating'], ['up', 'Net']], debt: [['info', 'Cash and investments'], ['dn', 'Debt'], ['acc', 'Net cash']] };
const VIEWS = { profit: [['ni', 'Net income'], ['eps', 'EPS (diluted)']], fcf: [['q', 'Each quarter'], ['ttm', 'Rolling 12 months']], annual: [['rev', 'Revenue'], ['eps', 'EPS'], ['fcf', 'Free cash flow']] };

/** Everything the page says about a checked model (worker/email.js cleanModel), before it is laid out. null = no quarters. */
export function report(m) {
  const D = derive(m); if (!D.L) return null;
  const VS = verdicts(D), H = headline(VS), say = says(D, VS), h = heads(D), on = marginsOn(D);
  const ls = lensStart(D), lens = lensCalc(D, ls.B, ls.basis, D.price, ls.df.g / 100, ls.df.m, ls.df.d / 100, 0.08);
  const nm = { ticker: m.ticker, name: m.name, quarter: D.qName };
  h.charts = [h.charts[0], h.charts[1], 'Every chart of the page, in every view.'];
  /* the charts for a drawing W wide, n quarters long (worked out once per size) */
  const seen = {}, charts = (W, n) => seen[W] || (seen[W] = chartsAt(W, n));
  function chartsAt(W, n) {
    const F = figures(D, taker(n)), v = (k, fig) => VIEWS[k].map(([id, t]) => Object.assign({ view: t }, fig(id)));
    const one = (x) => (x.svg ? { aria: x.svg.msg, spec: x.svg } : x);
    const figs = { rev: [F.rev(W)], profit: v('profit', (k) => F.profit(W, k)), margin: [F.margin(W, on)], fcf: v('fcf', (k) => F.fcf(W, k)), debt: [F.debt(W)], shares: [F.shares(W)], annual: v('annual', (k) => Object.assign(F.annual(W, k), { msg: say.annual(k) })), price: [F.price(W), F.reac(W)] };
    return Object.keys(PANELS).map((k) => ({ k, kick: PANELS[k][0], title: PANELS[k][1], sub: k === 'margin' ? 'Gross, operating and net margin each quarter.' : PANELS[k][2], figs: figs[k].map(one), msg: k === 'annual' ? null : say[k], reads: k === 'shares' ? shareReads(D) : null,
      legend: k === 'margin' ? LEGEND.margin.filter((_, i) => [on.gm, on.om, on.nm][i]) : LEGEND[k] || null }));
  }
  const words = ORDER.map((k) => { const c = C[k]; let here = null; try { here = c.here ? c.here(D) : null; } catch (e) { here = null; }
    return { t: c.t, full: c.full || '', rows: [['What it is', c.what], ['Why it matters', c.why], ['Short term', c.st], ['Long term (10 years)', c.lt], c.hop && ['At Hoppy’s cart', c.hop], c.where && ['Where to find it', c.where], here && ['At ' + esc(m.ticker), here]].filter(Boolean) }; });
  return Object.assign(nm, { D, h, end: dShort(D.L.end), released: m.latest.release ? dShort(m.latest.release.date) : '', head: H.head, n: H.n, count: countLine(H.n), tags: [m.exchange, m.sic].filter(Boolean).map(esc), fiscal: D.fiscal, dates: datesLine(D).replace(/<\/span><span>/g, ' · ').replace(/<\/?span>/g, ''), links: filingLinks(D),
    kpis: kpis(D), rows: VS.map((v) => ({ t: v.title, v: v.neutral ? 'neu' : v.v, l: v.neutral ? v.vl || 'No data' : VL[v.v], big: v.big, sub: v.sub, text: v.text, spark: v.spark && v.spark.filter(isN).length > 1 ? { k: 'spark', v: v.spark.map((x) => (isN(x) ? Number(x.toPrecision(3)) : null)), z: v.sparkZero, t: v.neutral ? 'vio' : { up: 'up', down: 'dn', flat: 'acc' }[v.v] || 'mut' } : null })),
    happened: happened(D, VS), charts, lens: { spec: (W) => ({ k: 'lens', W, res: lens.res }), recipe: lens.recipe.replace(/<\/(span|b)>(?=<)/g, '</$1> '), reads: lens.reads, msg: [lens.msg[1], lens.msg[0], lens.msg[2]],
      inputs: `Starts from ${ls.B[ls.basis].nm}${isN(D.price) ? ` at a price of ${usd(D.price)}` : ''} · growth ${ls.df.g}% a year · ${ls.df.m}× in year 10 · ${ls.df.d}% paid out as dividends · benchmark 8% a year` },
    table: { cols: tableCols, rows: tableRows(D) }, words, more: MORE.map(([id, t, d]) => ({ t: (LESSONS[id] || [t])[0], d, u: (LESSONS[id] || [])[1] || '/lessons/' })), notes: noteLines(D) });
}
const pageOf = (r) => '/tools/earnings-lookup/?t=' + encodeURIComponent(r.ticker);
export const REPORT_NOTE = SNAPSHOT;

/* ---------------- the email ---------------- */
const HEX = { up: UP, dn: DOWN, down: DOWN, acc: GOLD, flat: GOLD, info: '#93a5f5', vio: '#b48cf2', neu: '#b48cf2', na: MUTE };
const tint = (s) => String(s).replace(/<b(?: class="(\w*)")?>/g, (_, c) => `<b style="color:${HEX[c] || INK}">`).replace(/<a href="([^"]*)"[^>]*>/g, `<a href="$1" style="color:${GOLD}">`).replace(/<\/?span>/g, '');
const small = (html, style) => p(html, `font-size:14px;line-height:1.55;${style || ''}`);
const LIMIT = 99000; // Gmail cuts an email off at 102 KB of HTML
/** address(spec) signs a chart's address; o = { u: links, watchUrl, pdf: is the PDF attached } */
export async function reportMail(r, o, postal, address) {
  const url = link(pageOf(r), 'report'), why = `You asked for this ${r.ticker} report on firedbunny.com.`;
  const img = async (spec, aria, w, h, style) => `<img src="${esc(await address(spec))}" width="${w}"${h ? ` height="${h}"` : ''} alt="${esc(aria)}" style="display:block;border:0;${style || `width:100%;max-width:${w}px;height:auto;border-radius:6px`};font:400 12px/1.5 ${SANS};color:${MUTE}">`;
  const head = (x) => `<div style="height:14px"></div>${h2(`${x[0]} &middot; ${x[1]}`)}` + small(x[2], `color:${MUTE}`);
  const said = (m) => (m && m[2] ? small(`<b style="color:${HEX[m[1]] || INK}">${esc(m[0])}.</b> ${tint(m[2])}`, 'margin:10px 0 22px') : '');
  const grid = (rows) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px">${rows.map((x) => `<tr><td style="padding:5px 8px 5px 0;border-top:1px solid ${LINE};font:400 14px/1.45 ${SANS};color:${MUTE}">${x[0]}${x[3] ? ` <span style="font-size:12px">(${x[3]})</span>` : ''}</td><td align="right" style="padding:5px 0;border-top:1px solid ${LINE};font:600 14px/1.45 ${SANS};color:${HEX[x[2]] || INK};white-space:nowrap">${x[1]}</td></tr>`).join('')}</table>`;
  let b = p(`<b style="color:${INK}">${esc(r.name)}</b>${r.tags.length ? ` <span style="color:${MUTE}">(${r.tags.join(', ')})</span>` : ''}<br>Latest report: the <b style="color:${INK}">${r.quarter}</b>${r.fiscal ? ', ' + r.fiscal : ''}.`)
    + small(tint(r.dates), `color:${MUTE}`) + (r.links.length ? small(r.links.map(([u, t]) => `<a href="${u}" style="color:${GOLD}">${t}</a>`).join(' &middot; ')) : '')
    + (o.watchUrl ? small(`<b style="color:${INK}">Want the next one?</b> ${a(o.watchUrl, `Email me when ${esc(r.ticker)} files its next report`)}`) : '') + grid(r.kpis.map((x) => [x[0], x[1], '', x[2]]));
  // 01
  b += head(r.h.report) + `<p style="margin:0 0 4px;font:600 24px/1.2 ${SANS};color:${GOLD}">${esc(r.head)}</p>` + small(r.count, `color:${MUTE}`);
  const tot = r.n.up + r.n.flat + r.n.down + r.n.na || 1;
  b += `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px"><tr>${['up', 'flat', 'down', 'na'].filter((k) => r.n[k]).map((k) => `<td width="${Math.round((r.n[k] / tot) * 100)}%" height="8" bgcolor="${k === 'na' ? '#2a3650' : HEX[k]}" style="height:8px;font-size:1px;line-height:1px">&nbsp;</td>`).join('')}</tr></table>`;
  for (const x of r.rows) b += `<div style="padding:14px 0;border-top:1px solid ${LINE}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="font:600 16px/1.4 ${SANS};color:${INK}">${x.t}</td><td align="right" style="font:600 13px/1.4 ${SANS};color:${HEX[x.v]};white-space:nowrap">${esc(x.l)}</td></tr><tr><td style="font:600 22px/1.3 ${SANS};color:${INK}">${x.big} <span style="font:400 13px/1.3 ${SANS};color:${MUTE}">${x.sub}</span></td><td align="right">${x.spark ? await img(x.spark, 'Trend over recent quarters', 92, 30, 'display:inline-block') : ''}</td></tr></table><p style="margin:4px 0 0;font:400 14px/1.55 ${SANS};color:${SOFT}">${x.text}</p></div>`;
  b += small(SNAPSHOT, `margin-top:12px;color:${MUTE}`);
  // 02
  b += head(r.h.happened) + `<ul style="margin:0 0 16px;padding-left:20px;font:400 15px/1.6 ${SANS};color:${SOFT}">${r.happened.map(([k, t]) => `<li style="margin-bottom:8px;color:${HEX[k] || MUTE}"><span style="color:${SOFT}">${tint(t)}</span></li>`).join('')}</ul>` + small(`<b style="color:${INK}">Bunny tip.</b> ${ONEQ}`);
  // 03
  b += head(r.h.charts);
  for (const c of r.charts(508, 12)) {
    b += `<p style="margin:18px 0 4px;font:600 17px/1.35 ${SANS};color:${INK}">${c.title}</p>` + small(c.sub, `margin-bottom:10px;color:${MUTE}`);
    if (c.legend) b += small(c.legend.map(([k, t]) => `<span style="color:${HEX[k]}">&#9632;</span> ${t}`).join(' &nbsp; '), 'margin-bottom:8px;font-size:13px');
    for (const f of c.figs) b += (f.view ? `<p style="margin:10px 0 6px;font:600 13px/1.4 ${SANS};color:${GOLD}">${f.view}</p>` : '') + (await img(f.spec, f.aria, 508)) + (f.msg ? said(f.msg) : '<div style="height:8px"></div>');
    if (c.reads) b += grid(c.reads);
    b += said(c.msg);
  }
  // 04
  b += head(r.h.lens) + small(r.lens.inputs, `color:${MUTE}`) + (await img(r.lens.spec(508), '$1,000 growing at the implied return vs the benchmark over 10 years.', 508)) + small(tint(r.lens.recipe), 'margin-top:12px') + grid(r.lens.reads) + said(r.lens.msg) + small(`${LENSNOTE} ${a(url, 'Change the assumptions on the page')}`, `font-size:12px;color:${MUTE}`);
  // every quarter, five columns at a time so it fits a phone
  const part = (f, t) => `<table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 18px;border-collapse:collapse"><tr>${[0].concat([...Array(t - f)].map((_, i) => f + i + 1)).map((i) => `<th align="${i ? 'right' : 'left'}" style="padding:5px 0 5px 4px;font:600 10px/1.25 ${SANS};color:${MUTE}">${r.table.cols[i]}</th>`).join('')}</tr>${r.table.rows.map((q) => `<tr><td style="padding:5px 0;border-top:1px solid ${LINE};font:${q.now ? 600 : 400} 11px/1.3 ${SANS};color:${q.now ? GOLD : SOFT}">${q.q}</td>${q.c.slice(f, t).map((x) => `<td align="right" style="padding:5px 0 5px 4px;border-top:1px solid ${LINE};font:400 11px/1.3 ${SANS};color:${HEX[x[1]] || INK}">${x[0]}</td>`).join('')}</tr>`).join('')}</table>`;
  b += h2('Every quarterly number') + part(0, 5) + part(5, 10);
  // 05
  const words = head(r.h.words) + r.words.map((w) => `<p style="margin:16px 0 4px;font:600 15px/1.4 ${SANS};color:${INK}">${w.t}${w.full ? ` <span style="font-weight:400;color:${MUTE}">${w.full}</span>` : ''}</p><p style="margin:0;font:400 13px/1.55 ${SANS};color:${SOFT}">${w.rows.map(([t, x]) => `<b>${t}:</b> ${tint(x)}`).join('<br>')}</p>`).join('');
  const rest = h2('Keep learning') + r.more.map((x) => small(`${a(link(x.u, 'report'), esc(x.t))}<br>${x.d}`, 'margin-bottom:10px')).join('') + h2('Data notes and sources') + `<div style="font:400 13px/1.6 ${SANS};color:${MUTE}">${tint(r.notes.join(''))}</div>`;
  // the short font list keeps a long email under Gmail's limit
  const lean = (x) => x.split(SANS).join('-apple-system,Arial,sans-serif'), bytes = (x) => new TextEncoder().encode(x).length;
  const make = (w) => lean(shell({ pre: plain(r.count), title: `${r.ticker} earnings report`, body: b + w + rest + '<div style="height:18px"></div>' + btn(url, 'Open it on FiredBunny'), foot: foot(why, o.u, postal) }));
  let html = make(words); if (bytes(html) > LIMIT) html = make(head(r.h.words) + small(o.pdf ? 'All 24 are in the attached PDF: an email this long would be cut off.' : `${a(url, 'All 24 are on the page')}: an email this long would be cut off.`));
  const T = [`${r.name}, ${r.quarter}`, plain(r.dates), r.kpis.map((x) => `${x[0]}: ${plain(x[1])} (${x[2]})`).join('\n'), `${r.h.report[1].toUpperCase()}\n${r.head}: ${r.count}\n\n${r.rows.map((x) => `${x.t}: ${x.l} (${plain(x.big)}, ${plain(x.sub)})\n${plain(x.text)}`).join('\n\n')}\n\n${SNAPSHOT}`,
    `${r.h.happened[1].toUpperCase()}\n${r.happened.map((x) => '- ' + plain(x[1])).join('\n')}`, `THE CHARTS IN WORDS (see them at ${SITE + pageOf(r)})\n${r.charts(508, 12).map((c) => `${c.title}: ${c.msg ? plain(c.msg[2]) : c.figs.map((f) => plain(f.msg[2])).join(' ')}`).join('\n')}`,
    `${r.h.lens[1].toUpperCase()}\n${r.lens.inputs}\n${plain(r.lens.msg[2])}\n${LENSNOTE}`, r.notes.map(plain).join('\n'), o.watchUrl ? `Email me when ${r.ticker} files its next report: ${o.watchUrl}` : ''].filter(Boolean).join('\n\n');
  return { subject: `${r.ticker} earnings report: ${r.head.toLowerCase()} (${r.quarter})`, html, text: T + '\n' + footText(why, o.u, postal) };
}

/* ---------------- the PDF ----------------
   Letter pages, written by hand with the PDF standard fonts, so nothing is embedded. Text is WinAnsi: the few signs outside
   it are swapped first. Charts are vector drawings (worker/email-chart.js) in colors that print well on white. */
const WIN = { '−': '-', '≈': '~', '→': '>', '’': '\x92', '‘': '\x91', '“': '\x93', '”': '\x94', '–': '\x96', '—': '\x97', '…': '\x85', '•': '\x95' };
const win = (s) => String(s).replace(/[−≈→‘’“”–—…•]/g, (c) => WIN[c]).replace(/[^\x20-\x7e\x80-\xff]/g, '');
const pq = (s) => win(s).replace(/[\\()]/g, '\\$&');
// Helvetica widths (1/1000 em) for ASCII 32-126, regular then bold; anything else counts as an average letter
const HW = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
const HB = [278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667, 611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556, 278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584];
const HX = { '\x92': 222, '\x91': 222, '\x93': 333, '\x94': 333, '\xb7': 278, '\xd7': 584, '\xb1': 584, '\xf7': 584 };
const width = (s, size, bold) => { let w = 0; const t = win(s), H = bold ? HB : HW; for (let i = 0; i < t.length; i++) w += H[t.charCodeAt(i) - 32] || HX[t[i]] || 556; return (w / 1000) * size; };
const rgb = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(2)).join(' ');
const INKS = Object.fromEntries(Object.entries({ ink: '#171c29', soft: '#3a4252', mute: '#5b6577', up: '#1c754c', dn: '#b23a29', down: '#b23a29', acc: '#96600a', flat: '#96600a', gold: '#96600a', info: '#3d54bf', vio: '#6b41b5', neu: '#6b41b5', na: '#5b6577', rule: '#d3d9e3', wash: '#f4f6fa' }).map(([k, v]) => [k, rgb(v)]));
/* "text <b class="up">bold</b> <a href>link</a>" -> words with a style each */
function wordsOf(html, base) {
  const out = []; let bold = base.bold, col = base.col, href = null, glue = false;
  String(html).split(/(<[^>]+>)/).forEach((x) => {
    if (x[0] === '<') { const m = /^<b(?: class="(\w*)")?>/.exec(x), l = /^<a href="([^"]+)"/.exec(x); if (m) { bold = true; col = INKS[m[1]] ? m[1] : base.col === 'mute' ? 'soft' : 'ink'; } else if (l) { href = plain(l[1]); col = 'info'; } else if (/^<\/[ba]>/.test(x)) { bold = base.bold; col = base.col; href = null; } return; }
    const t = plain('.' + x + '.').slice(1, -1); if (!t) return;
    t.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) { glue = false; return; } out.push({ w, bold, col, href, glue }); glue = true; });
  });
  return out;
}
export function reportPDF(r) {
  const L = 54, R = 558, FULL = R - L, BOT = 52, pages = []; let y, c, links;
  const page = () => { c = []; links = []; pages.push({ c, links }); y = 740; };
  const room = (h) => { if (y - h < BOT) page(); };
  const text = (x, yy, s, size, bold, col) => `BT /F${bold ? 2 : 1} ${Math.round(size * 100) / 100} Tf ${col} rg ${x.toFixed(1)} ${yy.toFixed(1)} Td (${pq(s)}) Tj ET`;
  const put = (x, s, size, bold, col) => c.push(text(x, y, s, size, bold, INKS[col || 'ink']));
  const right = (x, s, size, bold, col) => put(x - width(s, size, bold), s, size, bold, col);
  const box = (x, yy, w, h, col) => c.push(`${INKS[col]} rg ${x.toFixed(1)} ${yy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
  const rule = (x, w) => c.push(`${INKS.rule} RG 0.6 w [] 0 d ${(x || L).toFixed(1)} ${y.toFixed(1)} m ${((x || L) + (w || FULL)).toFixed(1)} ${y.toFixed(1)} l S`);
  const lines = (html, size, w, base) => { const out = []; let line = [], at = 0; const sp = width(' ', size); wordsOf(html, base).forEach((o) => { const ww = width(o.w, size, o.bold), gap = line.length && !o.glue ? sp : 0; if (line.length && at + gap + ww > w && !o.glue) { out.push(line); line = []; at = 0; o.x = 0; } else o.x = at + gap; line.push(o); at = o.x + ww; o.e = at; }); if (line.length) out.push(line); return out; };
  /* one line of styled words: neighbors with the same style go out together */
  const show = (x, line, size) => { let i = 0; while (i < line.length) { const f = line[i]; let j = i + 1, s = f.w; while (j < line.length && line[j].bold === f.bold && line[j].col === f.col && line[j].href === f.href) { s += (line[j].glue ? '' : ' ') + line[j].w; j++; } put(x + f.x, s, size, f.bold, f.col); if (f.href) links.push([x + f.x, y - 2, x + line[j - 1].e, y + size, f.href]); i = j; } };
  const para = (html, size, col, o) => { o = o || {}; const ls = lines(html, size, o.w || FULL, { bold: !!o.bold, col: col || 'soft' }), lh = size * 1.38; ls.forEach((l) => { room(lh); show(o.x || L, l, size); y -= lh; }); return ls.length * lh; };
  const head = (x, h) => { room(h || 150); if (y < 730) y -= 12; if (x[0]) { put(L, x[0], 11, true, 'gold'); put(L + 20, x[1], 15, true); } else put(L, x[1], 15, true); y -= 15; if (x[2]) para(x[2], 9.5, 'mute'); y -= 6; };
  const said = (m) => { if (m && m[2]) para(`<b class="${m[1]}">${esc(m[0])}.</b> ${m[2]}`, 9.5, 'soft'); };
  const made = new Map(), drawn = (spec) => { let d = made.get(spec); if (!d) made.set(spec, d = shapes(specSVG(spec), THEME.light, spec.t)); return d; };
  const chart = (spec, k, x) => { const d = drawn(spec); pdfChart(d, x || L, y, k, text, width).forEach((s) => c.push(s)); return d.H * k; };
  const cells = (list, n) => { const w = FULL / n; for (let i = 0; i < list.length; i += n) { room(46); box(L, y - 34, FULL, 42, 'wash'); const top = y; list.slice(i, i + n).forEach((x, j) => { const xx = L + 8 + j * w; y = top - 2; put(xx, x[0], 8, false, 'mute'); y = top - 16; put(xx, plain(x[1]), 13, true, INKS[x[2]] ? x[2] : 'ink'); if (x[3]) { y = top - 28; put(xx, x[3], 7.5, false, 'mute'); } }); y = top - 46; } };

  page();
  put(L, 'FiredBunny', 12, true, 'gold'); right(R, 'firedbunny.com', 10, false, 'mute'); y -= 32;
  put(L, `${r.ticker} earnings report`, 24, true); y -= 20;
  para(`<b>${esc(r.name)}</b>${r.tags.length ? ` (${r.tags.join(', ')})` : ''}. Latest report: the <b>${r.quarter}</b>${r.fiscal ? ', ' + r.fiscal : ''}.`, 11); para(r.dates, 9.5, 'mute');
  if (r.links.length) para(r.links.map(([u, t]) => `<a href="${u}">${t}</a>`).join(' · '), 9.5); y -= 14;
  cells(r.kpis.map((x) => [x[0], x[1], '', x[2]]), 3);
  head(r.h.report); put(L, r.head, 16, true, 'gold'); y -= 14; para(r.count, 9.5, 'mute');
  const tot = r.n.up + r.n.flat + r.n.down + r.n.na || 1; let mx = L; ['up', 'flat', 'down', 'na'].forEach((k) => { if (!r.n[k]) return; const w = (r.n[k] / tot) * FULL; box(mx, y - 2, w - 1.5, 6, k === 'na' ? 'rule' : k); mx += w; }); y -= 14;
  const TW = (FULL - 14) / 2;
  for (let i = 0; i < r.rows.length; i += 2) {
    const two = r.rows.slice(i, i + 2), ls = two.map((x) => lines(x.text, 9, TW, { bold: false, col: 'soft' })), h = 46 + Math.max(...ls.map((l) => l.length)) * 12.4; room(h); const top = y;
    two.forEach((x, j) => {
      const xx = L + j * (TW + 14); y = top; rule(xx, TW); y -= 14; put(xx, x.t, 10.5, true); right(xx + TW, x.l, 9.5, true, x.v); y -= 18; const big = plain(x.big); put(xx, big, 15, true); put(xx + width(big, 15, true) + 6, plain(x.sub), 8.5, false, 'mute');
      if (x.spark) { const save = y; y += 15; chart(x.spark, 0.58, xx + TW - 53); y = save; } y -= 13; ls[j].forEach((l) => { show(xx, l, 9); y -= 12.4; });
    }); y = top - h;
  }
  para(SNAPSHOT, 8.5, 'mute');
  head(r.h.happened);
  r.happened.forEach(([k, t]) => { const n = lines(t, 10, FULL - 14, { bold: false, col: 'soft' }).length; room(n * 13.8); box(L + 1, y + 1.2, 4.5, 4.5, INKS[k] && k !== 'info' ? k : 'mute'); para(t, 10, 'soft', { x: L + 14, w: FULL - 14 }); y -= 3; }); y -= 3;
  para(`<b class="gold">Bunny tip.</b> ${ONEQ}`, 9.5);
  head(r.h.charts);
  const W = 700, K = FULL / W;
  r.charts(W, 16).forEach((q) => {
    q.figs.forEach((f, i) => {
      const hh = drawn(f.spec).H * K, m = f.msg || (i === q.figs.length - 1 ? q.msg : null), mh = m ? lines(`${m[0]}. ${m[2]}`, 9.5, FULL, { col: 'soft' }).length * 13.2 : 0;
      room((i ? 0 : 48) + (f.view ? 16 : 0) + hh + mh + 14);
      if (!i) { put(L, q.title, 12, true); right(R, q.kick, 9, true, 'gold'); y -= 13; para(q.sub, 9, 'mute'); if (q.legend) { let x = L; q.legend.forEach(([k, t]) => { box(x, y, 6, 6, k); put(x + 9, t, 8.5, false, 'soft'); x += width(t, 8.5) + 24; }); y -= 10; } }
      if (f.view) { y -= 3; put(L, f.view, 9.5, true, 'gold'); y -= 6; }
      y -= chart(f.spec, K) + 12;
      if (i === q.figs.length - 1 && q.reads) { y -= 4; cells(q.reads, 3); } said(m); y -= m ? 12 : 2;
    });
  });
  const ln = r.lens.spec(W), lh = drawn(ln).H * K; room(lh + 190); head(r.h.lens); para(r.lens.inputs, 9, 'mute'); y -= 4; y -= chart(ln, K) + 14; para(r.lens.recipe, 10); y -= 12; cells(r.lens.reads, r.lens.reads.length); said(r.lens.msg); y -= 4; para(LENSNOTE, 8, 'mute');
  // the table: a first column and ten more
  room(60 + r.table.rows.length * 13); head(['', 'Every quarterly number', '']);
  const c0 = 74, cw = (FULL - c0) / 10, ch = r.table.cols.map((t) => t.split(' ')); ch.forEach((t, i) => { const save = y; t = i && t.length > 1 ? [t.slice(0, -1).join(' '), t[t.length - 1]] : [t.join(' ')]; t.forEach((s) => { if (i) right(L + c0 + i * cw, s, 7, true, 'mute'); else put(L, s, 7, true, 'mute'); y -= 8.5; }); y = save; }); y -= 14;
  r.table.rows.forEach((q) => { rule(); y -= 9.5; put(L, plain(q.q), 7.5, q.now, q.now ? 'gold' : 'ink'); q.c.forEach((x, i) => right(L + c0 + (i + 1) * cw, plain(x[0]), 7.5, false, INKS[x[1]] ? x[1] : 'ink')); y -= 3.8; }); y -= 8;
  head(r.h.words);
  r.words.forEach((w) => { room(60); put(L, w.t, 11, true); if (w.full) put(L + width(w.t, 11, true) + 7, w.full, 9, false, 'mute'); y -= 13; w.rows.forEach(([t, x]) => para(`<b>${t}:</b> ${x}`, 8.7)); y -= 9; });
  head(['', 'Keep learning', ''], 80); r.more.forEach((x) => { para(`<a href="${SITE + x.u}">${esc(x.t)}</a>. ${x.d}`, 9.5); y -= 2; });
  head(['', 'Data notes and sources', ''], 60); r.notes.join('').replace(/<\/?ul>/g, '').split(/<\/(?:p|li)>/).filter(Boolean).forEach((x) => { para(x.replace(/^<li>/, '• ').replace(/^<p>/, ''), 8.5, 'mute'); y -= 3; }); para('Published by FluidWeb LLC. Education, not advice.', 8.5, 'mute');
  pages.forEach((q, i) => { const s = `${r.ticker} · ${r.quarter} · page ${i + 1} of ${pages.length}`; q.c.push(text(L, 30, 'firedbunny.com', 8, false, INKS.mute), text(R - width(s, 8), 30, s, 8, false, INKS.mute)); });
  const objs = ['<< /Type /Catalog /Pages 2 0 R >>', `<< /Type /Pages /Kids [${pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ')}] /Count ${pages.length} >>`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>', `<< /Title (${pq(`${r.ticker} earnings report, ${r.quarter}`)}) /Author (FiredBunny) >>`];
  pages.forEach((q, i) => {
    const s = '1 J 1 j\n' + q.c.join('\n'), an = q.links.map((k) => `<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${k.slice(0, 4).map((v) => v.toFixed(1)).join(' ')}] /A << /S /URI /URI (${pq(k[4])}) >> >>`).join(' ');
    objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >>${an ? ` /Annots [${an}]` : ''} /Contents ${7 + i * 2} 0 R >>`, `<< /Length ${s.length} >>\nstream\n${s}\nendstream`);
  });
  let out = '%PDF-1.4\n'; const at = [];
  objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  return out + `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((n) => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${x}\n%%EOF\n`; // one character = one byte: btoa() encodes it as is
}
