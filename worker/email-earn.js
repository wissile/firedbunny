// Made by tools/email-data.js from the @worker parts of src/mod-z-earn-ui.js. Do not edit: change src/ and build.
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
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const R1 = (v) => Math.round(v * 10) / 10;
const SML = { R1, uid: (s) => s, lin: function (d0, d1, r0, r1) {
    const f = (v) => r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0);
    f.inv = (p) => d0 + ((p - r0) / (r1 - r0 || 1)) * (d1 - d0);
    f.d = [d0, d1]; f.r = [r0, r1];
    return f;
  }, ticks: function (min, max, count) {
    count = count || 5;
    const span = max - min || 1;
    const raw = span / count;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / mag;
    const step = (norm >= 5 ? 10 : norm >= 2 ? 5 : norm >= 1 ? 2 : 1) * mag;
    const out = [];
    for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(Math.round(v / step) * step);
    return out;
  } };
const S = {
  wrap: (W, H, label, body, cls) => `<svg viewBox="0 0 ${R1(W)} ${R1(H)}" width="${R1(W)}" height="${R1(H)}" role="img" aria-label="${esc(label)}"${cls ? ` class="${cls}"` : ''}>${body}</svg>`,
  line: (x1, y1, x2, y2, cls) => `<line x1="${R1(x1)}" y1="${R1(y1)}" x2="${R1(x2)}" y2="${R1(y2)}" class="${cls || 's-line'}"/>`,
  rect: (x, y, w, h, cls, rx, extra) => `<rect x="${R1(x)}" y="${R1(y)}" width="${R1(Math.max(0, w))}" height="${R1(Math.max(0, h))}"${rx ? ` rx="${rx}"` : ''} class="${cls || ''}"${extra || ''}/>`,
  text: (x, y, s, cls, anchor, extra) => `<text x="${R1(x)}" y="${R1(y)}"${cls ? ` class="${cls}"` : ''}${anchor && anchor !== 'start' ? ` text-anchor="${anchor}"` : ''}${extra || ''}>${s}</text>`,
  poly: (pts, cls, extra) => `<polyline points="${pts.filter((p) => p && isFinite(p[1])).map((p) => R1(p[0]) + ',' + R1(p[1])).join(' ')}" class="nf ${cls || 's-ink'}"${extra || ''}/>`,
  polygon: (pts, cls, extra) => `<polygon points="${pts.map((p) => R1(p[0]) + ',' + R1(p[1])).join(' ')}" class="${cls || ''}"${extra || ''}/>`,
  path: (d, cls, extra) => `<path d="${d}" class="${cls || ''}"${extra || ''}/>`,
  circle: (cx, cy, r, cls, extra) => `<circle cx="${R1(cx)}" cy="${R1(cy)}" r="${r}" class="${cls || ''}"${extra || ''}/>`,
};
  /* ---------------- small helpers ---------------- */
  const isN = (v) => typeof v === 'number' && isFinite(v);
  const N = (v) => (isN(v) ? v : null);
  const nz = (a, b) => (isN(a) ? a : isN(b) ? b : null);
  const NEG = F.minus + '⁠'; /* minus + word joiner: never break between "−" and "$" */
  const sg = (v) => (v > 0 ? '+' : v < 0 ? NEG : '');
  const ratio = (a, b) => (isN(a) && isN(b) && b > 0 ? (a / b) * 100 : null);
  /* growth in % from b to a; null when the base is zero or negative (a % change from a loss is meaningless) */
  const gr = (a, b) => (isN(a) && isN(b) && b > 0 ? (a / b - 1) * 100 : null);
  const mean = (a) => { const v = a.filter(isN); return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null; };
  const median = (a) => { const v = a.filter(isN).sort((x, y) => x - y); if (!v.length) return null; const m = Math.floor(v.length / 2); return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };
  const tw = (s, px, mono) => String(s).replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').length * (px || 11.5) * (mono ? 0.6 : 0.56);

  /* money in $M -> "$23.6B", "$812M", "$1.40T" */
  function money(v) {
    if (!isN(v)) return 'n/a';
    const a = Math.abs(v), s = v < 0 ? NEG : '';
    if (a < 0.05) return '$0';
    if (a >= 1e6) return s + '$' + F.num(a / 1e6, 2) + 'T';
    if (a >= 1000) return s + '$' + F.num(a / 1000, 1) + 'B';
    if (a >= 10) return s + '$' + F.num(a, 0) + 'M';
    return s + '$' + F.num(a, 1) + 'M';
  }
  /* words for sentences: "$23.6 billion" */
  function moneyW(v) {
    if (!isN(v)) return 'an unreported amount';
    const a = Math.abs(v), s = v < 0 ? NEG : '';
    if (a >= 1e6) return s + '$' + F.num(a / 1e6, 2) + ' trillion';
    if (a >= 1000) return s + '$' + F.num(a / 1000, 1) + ' billion';
    return s + '$' + F.num(a, a >= 10 ? 0 : 1) + ' million';
  }
  const smoney = (v) => (isN(v) ? sg(v) + money(Math.abs(v)) : 'n/a');
  const usd = (v, d) => (isN(v) ? (v < 0 ? NEG : '') + '$' + F.num(Math.abs(v), d == null ? 2 : d) : 'n/a');
  const P = (v, d) => (isN(v) ? F.pct(v, d == null ? 1 : d) : 'n/a');
  const SP = (v, d) => (isN(v) ? F.spct(v, d == null ? 1 : d) : 'n/a');
  const X = (v, d) => (isN(v) ? F.num(v, d == null ? 1 : d) + '×' : 'n/a');
  const Xm = (v) => X(v, isN(v) && Math.abs(v) < 10 ? 1 : 0);
  const shares = (v) => (!isN(v) ? 'n/a' : v >= 1000 ? F.num(v / 1000, 2) + 'B' : F.num(v, v >= 10 ? 0 : 1) + 'M');
  /* axis formatters (short) */
  const axMoney = (v) => { const a = Math.abs(v), s = v < 0 ? NEG : ''; if (a === 0) return '$0'; if (a >= 1e6) return s + '$' + F.num(a / 1e6, a % 1e6 ? 1 : 0) + 'T'; if (a >= 1000) return s + '$' + F.num(a / 1000, a % 1000 ? 1 : 0) + 'B'; return s + '$' + F.num(a, a < 10 && a % 1 ? 1 : 0) + 'M'; };
  const axPct = (v) => F.num(v, Math.abs(v) < 10 && v % 1 ? 1 : 0) + '%';
  const axUsd = (v) => (v < 0 ? NEG : '') + '$' + F.num(Math.abs(v), Math.abs(v) < 10 && v % 1 ? 2 : 0);

  /* dates (YYYY-MM-DD, no time zones) */
  const MONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const pd = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || '')); return m ? { y: +m[1], m: +m[2], d: +m[3] } : null; };
  const dn = (s) => { const p = pd(s); return p ? Date.UTC(p.y, p.m - 1, p.d) / 864e5 : null; };
  const dShort = (s) => { const p = pd(s); return p ? `${MONS[p.m - 1]} ${p.d}, ${p.y}` : 'n/a'; };
  /* "Jun 2026" label (or an end date) -> parts */
  function labParts(label, end) {
    const m = /^([A-Za-z]{3})[a-z]* (\d{4})$/.exec(String(label || '').trim());
    if (m) { const i = MONS.indexOf(m[1].charAt(0).toUpperCase() + m[1].slice(1, 3).toLowerCase()); if (i >= 0) return { m: i, y: +m[2] }; }
    const d = dn(end); if (d == null) return null;
    const a = new Date((d - 7) * 864e5); /* 52/53-week years end a few days into the next month */
    return { m: a.getUTCMonth(), y: a.getUTCFullYear() };
  }
  const shortLab = (label, end) => { const p = labParts(label, end); return p ? `${MONS[p.m]} ’${String(p.y).slice(2)}` : '?'; };
  const longLab = (label, end) => { const p = labParts(label, end); return p ? `${MONL[p.m]} ${p.y}` : 'latest'; };

  
  const C = {
    gaap: { t: 'GAAP vs non-GAAP', full: 'GAAP = Generally Accepted Accounting Principles',
      what: 'GAAP is the official US rulebook for counting revenue, costs and profit. Every number on this page is GAAP, taken from the company’s filings with the SEC. Non-GAAP (or “adjusted”) figures are the company’s own versions that leave out some costs, such as stock-based pay or one-time charges.',
      why: 'GAAP numbers follow the same rules at every US company and the yearly ones are audited, so you can compare them. Adjusted numbers can help you see the core business, but management decides what to leave out.',
      st: 'Headlines and analyst estimates usually use adjusted EPS, so the first move after a report often follows the adjusted number compared with what analysts expected.',
      lt: 'Over 10 years, owners keep what GAAP profit and cash flow say. If adjusted profit is always far above GAAP profit, real costs are being left out of the story.',
      hop: 'Leaving out the $200 of cart-loan interest would make Hoppy’s June profit look $200 bigger before tax. The interest is still paid.' },
    revenue: { t: 'Revenue', full: 'Sales, the top line',
      what: 'All the money customers paid for what the company delivered in the period, before any costs.',
      why: 'Every dollar of profit starts as a dollar of sales. Growing revenue means more customers, higher prices or new products.',
      st: 'Revenue above or below what analysts expected is one of the first things traders react to in the minutes after a report.',
      lt: 'A business can only grow profit for so long without growing sales. Steady revenue growth is the base of long-term compounding.',
      hop: 'Sales of $10,000 this June, up 25% from $8,000 last June.',
      here: (D) => D.L && isN(D.L.rev) ? `${money(D.L.rev)} in the ${D.qName}${isN(D.L.revY) ? `, ${SP(D.L.revY)} from a year ago` : ''}. Over the last 12 months: ${money(D.ttm.revenue)}.` : null },
    yoy: { t: 'YoY vs QoQ', full: 'Year over year vs quarter over quarter',
      what: 'YoY compares a quarter with the same quarter a year earlier. QoQ compares it with the quarter just before.',
      why: 'Many businesses are seasonal: a toy maker sells most in the holiday quarter. Comparing December with September would look like a boom, and March with December like a crash. YoY compares like with like.',
      st: 'Headlines and analysts focus on YoY growth. A sudden speed-up or slowdown in YoY growth often moves the stock.',
      lt: 'For a long-term owner, the trend in YoY growth over many quarters says more than any single number.',
      hop: 'Hoppy’s $10,000 this June vs $8,000 last June is +25% YoY. Comparing with a slow, rainy May would exaggerate it.',
      here: (D) => D.L && isN(D.L.revY) ? `Sales ${SP(D.L.revY)} YoY${isN(D.L.revQ) ? ` and ${SP(D.L.revQ)} QoQ` : ''} in the ${D.qName}.` : null },
    seasonality: { t: 'Seasonality', full: 'Patterns through the year',
      what: 'A regular pattern through the year: retailers sell most around the holidays, travel peaks in summer, some software sells most in the last quarter of the year.',
      why: 'It is why the year-ago quarter is the fair comparison, and why one quarter is not the whole year.',
      st: 'Analysts’ estimates already include the season, so traders compare results with those estimates and with the same quarter last year.',
      lt: 'Seasons cancel out over a year. Look at the 12-month (TTM) and yearly totals for the long view.',
      hop: 'Hoppy’s cart sells more on sunny summer days than in a rainy spring.',
      here: (D) => D.season ? D.season.text : null },
    ttm: { t: 'TTM', full: 'Trailing twelve months',
      what: 'The last four quarters added together: a rolling one-year total that updates every quarter.',
      why: 'It smooths out the seasons and gives a full-year view without waiting for the annual report. The P/E and FCF yield on this page use TTM numbers.',
      st: 'Each report swaps a quarter from a year ago for the new one, so the TTM numbers, and the P/E, shift after every report.',
      lt: 'The direction of TTM revenue, profit and cash flow over the years is the cleanest picture of whether a business is growing.',
      hop: 'Hoppy’s TTM sales are the last 12 months added up, so the slow winter and the busy summer both count.',
      here: (D) => isN(D.ttm.revenue) || isN(D.ttm.netInc) ? `TTM revenue ${money(D.ttm.revenue)}, TTM net income ${money(D.ttm.netInc)}, TTM free cash flow ${money(D.ttm.fcf)}.` : null },
    grossMargin: { t: 'Gross margin', full: 'Gross profit ÷ revenue',
      what: 'Revenue minus the direct cost of what was sold (that is gross profit), as a percent of revenue.',
      why: 'It shows pricing power. A high or rising gross margin means customers pay well above what the product costs to make.',
      st: 'A margin below expectations can sink a stock even when sales beat, because it hints that costs or discounts are rising.',
      lt: 'Businesses that keep high gross margins for a decade often have something rivals cannot copy easily, such as a brand, a network or a patent.',
      hop: '($10,000 − $4,000 of beans, milk and cups) ÷ $10,000 = 60%, up from 55% last June.',
      here: (D) => D.L && isN(D.L.gm) ? `${P(D.L.gm)} in the ${D.qName}${D.YA && isN(D.YA.gm) ? ` (${P(D.YA.gm)} a year earlier)` : ''}.` : 'Not reported. Banks and some service companies do not report a cost of sales, so there is no gross margin.' },
    opMargin: { t: 'Operating margin', full: 'Operating income ÷ revenue',
      what: 'Operating income (gross profit minus running costs such as research, sales and offices) as a percent of revenue.',
      why: 'This is the profit from the core business before interest and taxes. It shows how well the company turns sales into profit as it grows.',
      st: 'Margins above or below what analysts modeled change the profit they expect for next year, which moves the price.',
      lt: 'When revenue grows faster than costs, margins widen and profit grows faster than sales. That is operating leverage, and it drives a lot of long-term returns.',
      hop: '$4,000 of operating income ÷ $10,000 of sales = 40%, up from 32.5% last June.',
      here: (D) => D.L && isN(D.L.om) ? `${P(D.L.om)} in the ${D.qName}${D.YA && isN(D.YA.om) ? ` (${P(D.YA.om)} a year earlier)` : ''}.` : null },
    netMargin: { t: 'Net margin', full: 'Net income ÷ revenue',
      what: 'Net income as a percent of revenue: how many cents of each sales dollar end up as profit after all costs, interest and taxes.',
      why: 'It lets you compare companies of different sizes. A software company often keeps far more of each dollar than a supermarket does.',
      st: 'One-time items (a lawsuit, a tax change, a gain on an investment) can swing net margin for a quarter. Traders try to look through them.',
      lt: 'A net margin that holds up across good and bad years is a sign of a durable business.',
      hop: '$3,040 of profit ÷ $10,000 of sales = 30.4%.',
      here: (D) => D.L && isN(D.L.nm) ? `${P(D.L.nm)} in the ${D.qName}${D.YA && isN(D.YA.nm) ? ` (${P(D.YA.nm)} a year earlier)` : ''}.` : null },
    netIncome: { t: 'Net income', full: 'The bottom line',
      what: 'What is left after every cost, interest payment and tax. A negative number is a net loss.',
      why: 'It is the profit that belongs to shareholders. It can be reinvested, used for buybacks or paid out as dividends.',
      st: 'A big jump or drop often has a one-time cause. Check whether operating income moved the same way.',
      lt: 'Over long periods, share prices have tended to follow profit per share. Steady growth in net income is what a 10-year owner is paying for.',
      hop: '$3,040 in June, up from $1,920 last June.',
      here: (D) => D.L && isN(D.L.ni) ? `${smoney(D.L.ni)} in the ${D.qName}${D.YA && isN(D.YA.ni) ? ` (${smoney(D.YA.ni)} a year earlier)` : ''}.` : null },
    eps: { t: 'EPS (diluted)', full: 'Earnings per share',
      what: 'Net income divided by the number of shares. “Diluted” also counts shares that could be created from employee stock awards, options and convertible bonds, so it is the more careful figure.',
      why: 'You own shares, not the whole company. EPS is your slice of the profit.',
      st: 'EPS against the analysts’ estimate (the “beat” or “miss”) is the headline on earnings day. Most estimates are adjusted, while this page shows GAAP, so the two can differ.',
      lt: 'Growing EPS for years, through more profit and fewer shares, is the engine behind long-term stock returns.',
      hop: '$3,040 ÷ 1,000 shares = $3.04, up from $1.92 last June.',
      here: (D) => D.L && isN(D.L.eps) ? `${D.L.derived ? '≈' : ''}${usd(D.L.eps)} in the ${D.qName}${D.YA && isN(D.YA.eps) ? ` (${D.YA.derived ? '≈' : ''}${usd(D.YA.eps)} a year earlier)` : ''}.${D.L.derived ? ' ≈ marks a fourth quarter worked out as the full year minus the first nine months, so it is approximate.' : ''}` : null },
    shares: { t: 'Share count', full: 'Buybacks and dilution',
      what: 'How many shares exist. Buybacks (the company buying its own stock) shrink the count. Dilution (new shares for employee pay, acquisitions or raising money) grows it.',
      why: 'Fewer shares means each one owns a bigger slice of the profit. More shares means a smaller slice.',
      st: 'A new buyback announcement often gives the stock a small lift. A surprise share sale usually pushes it down.',
      lt: 'A share count that shrinks 2% a year adds about 2% a year to EPS growth for a long-term owner, even if profit stays flat. Steady dilution does the opposite.',
      hop: 'If Hoppy bought back 100 of the 1,000 shares, June’s $3,040 profit would be $3.38 per share instead of $3.04.',
      here: (D) => D.SH ? `${shares(D.SH.sh)} diluted shares in the ${longLab(D.SH.label, D.SH.end)} quarter${D.SHYA ? ` (${shares(D.SHYA.sh)} a year earlier, ${SP(D.shChg)})` : ''}.` : null },
    sbc: { t: 'Stock-based pay', full: 'SBC = stock-based compensation',
      what: 'Paying employees with shares or stock options instead of cash.',
      why: 'It is a real cost: it creates new shares. GAAP counts it as an expense, adjusted figures often leave it out, and the cash flow statement adds it back because no cash left the company.',
      st: 'It rarely moves the stock by itself, but it is often the biggest gap between adjusted and GAAP profit.',
      lt: 'If buybacks only cancel out the new shares from stock pay, the cash spent on buybacks is really paying staff.',
      hop: 'Paying the barista partly in new shares saves cash today, but every owner’s slice of the cart gets a little smaller.',
      here: (D) => D.L && isN(D.L.ttmSb) ? `${money(D.L.ttmSb)} over the last 12 months${isN(D.L.ttmBb) ? `, against ${money(D.L.ttmBb)} spent on buybacks` : ''}.` : null },
    ocf: { t: 'Operating cash flow', full: 'Cash from running the business',
      what: 'The cash the business actually brought in from customers after paying suppliers, staff, interest and taxes.',
      why: 'Profit follows accounting rules; cash pays the bills. A company can report a profit while customers are slow to pay and cash runs short.',
      st: 'Usually a smaller factor on earnings day than EPS, but a big gap between profit and cash can raise questions.',
      lt: 'Over the years, operating cash flow should track or beat net income. If profit keeps rising while cash does not, look closer.',
      hop: '$3,040 in June: profit $3,040 + $200 depreciation − $300 of extra beans stocked + $100 bean bill not yet paid.',
      here: (D) => isN(D.ttm.ocf) ? `${money(D.ttm.ocf)} over the last 12 months, against ${money(D.ttm.netInc)} of net income.` : null },
    capex: { t: 'Capex', full: 'Capital expenditures',
      what: 'Money spent on long-lasting things: factories, equipment, data centers, stores.',
      why: 'Capex is an investment in future sales, but the cash is gone today. Some businesses need a lot of it just to stand still.',
      st: 'A big jump in planned capex can push a stock down even after good results, because it means less free cash for a while.',
      lt: 'Businesses that grow without heavy capex leave more cash for owners. Heavy capex is worth it only if it earns a good return later.',
      hop: 'A new $600 grinder.',
      here: (D) => D.L && isN(D.L.ttmCx) ? `${money(D.L.ttmCx)} over the last 12 months${isN(D.ttm.revenue) && D.ttm.revenue > 0 ? `, ${P(D.L.ttmCx / D.ttm.revenue * 100)} of sales` : ''}.` : 'Not reported in these filings (common for banks and insurers).' },
    fcf: { t: 'Free cash flow', full: 'FCF = operating cash flow − capex',
      what: 'Operating cash flow minus capex: the cash left after running and investing in the business.',
      why: 'It is the cash that can pay dividends, buy back shares, pay down debt or fund acquisitions. Many value investors care about it more than profit.',
      st: 'Free cash flow is rarely the headline, but a big miss on cash can matter, especially for companies with a lot of debt.',
      lt: 'A business is worth the cash it can hand its owners over its life. Free cash flow per share that grows for 10 years is a strong sign.',
      hop: '$3,040 of operating cash − the $600 grinder = $2,440.',
      here: (D) => isN(D.ttm.fcf) ? `${smoney(D.ttm.fcf)} over the last 12 months${isN(D.ttmPrev.fcf) ? ` (${smoney(D.ttmPrev.fcf)} in the 12 months before)` : ''}.` : null },
    netCash: { t: 'Cash, debt and net cash', full: 'What it owns minus what it owes',
      what: 'Cash plus short- and long-term investments, minus all borrowed money. Positive is net cash; negative is net debt.',
      why: 'Debt has to be repaid or refinanced, with interest. A net cash cushion lets a company survive a bad year and keep investing.',
      st: 'A strong balance sheet rarely moves the stock on earnings day, but heavy debt makes a stock swing more when results disappoint.',
      lt: 'For a 10-year owner, a company that cannot be forced to raise money at a bad time is much safer. Net debt that keeps growing is a warning.',
      hop: '$6,000 of cash − the $5,000 cart loan = $1,000 of net cash.',
      here: (D) => D.BL && isN(D.BL.nc) ? `Cash and investments ${money(D.BL.ci)}, debt ${D.noDebt ? 'not reported' : money(D.BL.dt)}: ${D.BL.nc >= 0 ? 'net cash ' + money(D.BL.nc) : 'net debt ' + money(-D.BL.nc)} at ${dShort(D.BL.end)}.` : null },
    pe: { t: 'P/E', full: 'Price-to-earnings ratio',
      what: 'The share price divided by EPS over the last 12 months: how many dollars you pay for each $1 of yearly profit.',
      why: 'It is the quickest way to see how much optimism is in the price. A high P/E means investors expect strong growth; a low one means they expect little, or see risk.',
      st: 'After a report, the price often moves because the P/E investors will pay changes, along with the EPS they expect.',
      lt: 'A 10-year return comes from EPS growth, dividends and the change in the P/E. Buying at a very high P/E means a lot of growth must happen just to stand still.',
      hop: 'If Hoppy earned $36.48 a share over a year ($3.04 a month) and a share sold for $730, the P/E would be about 20.',
      here: (D) => isN(D.pe) ? `${X(D.pe)} at ${usd(D.price)}${isN(D.peMed) ? `, against a typical ${Xm(D.peMed)} over the years shown` : ''}.` : (isN(D.ttm.eps) && D.ttm.eps <= 0 ? 'No P/E: the company lost money over the last 12 months.' : null) },
    ps: { t: 'P/S', full: 'Price-to-sales ratio',
      what: 'The company’s market value divided by its last 12 months of revenue.',
      why: 'It works when there is no profit yet, so it is used for young or loss-making companies, and to compare companies with very different margins.',
      st: 'Fast growers trade on P/S, so a change in growth speed can move the multiple a lot in one day.',
      lt: 'A high P/S only makes sense if margins will one day be high enough to turn those sales into a lot of profit.',
      hop: 'If Hoppy’s whole cart sold for $240,000 on $120,000 of yearly sales, the P/S would be 2.',
      here: (D) => isN(D.ps) ? `${X(D.ps)} (market value ${money(D.mcap)} ÷ TTM revenue ${money(D.ttm.revenue)}).` : null },
    fcfYield: { t: 'FCF yield', full: 'Free cash flow yield',
      what: 'TTM free cash flow divided by the company’s market value, as a percent. It is the P/E idea turned upside down, using cash.',
      why: 'It shows how much cash the business produces for each $100 you pay for it, which you can compare with what a savings account or a bond pays.',
      st: 'Rarely a trading signal on its own.',
      lt: 'A higher FCF yield gives a 10-year owner more cash per dollar invested, as long as the cash holds up or grows.',
      hop: '$2,440 a month is $29,280 a year. If the cart sold for $292,800, the FCF yield would be 10%.',
      here: (D) => isN(D.fcfYield) ? `${P(D.fcfYield)}: about ${usd(D.fcfYield, 2)} of free cash a year for each $100 of stock.` : null },
    marketCap: { t: 'Market cap', full: 'Market capitalization',
      what: 'Share price × shares outstanding: what the market says the whole company is worth today.',
      why: 'It is the price tag for the whole business. Compare it with yearly profit, sales or cash flow to judge value.',
      st: 'It moves every second with the share price.',
      lt: 'Ask whether the business could reasonably earn enough over the next decade to justify this price tag.',
      hop: '1,000 shares at $730 = $730,000 for Hoppy’s cart.',
      here: (D) => isN(D.mcap) ? `${money(D.mcap)} at ${usd(D.price)} a share.` : null },
    filings: { t: '10-Q, 10-K and 8-K', full: 'SEC report forms',
      what: 'Reports public companies file with the SEC (the Securities and Exchange Commission, the US market regulator). 10-Q: the quarterly report. 10-K: the annual report, with audited statements. 8-K: news between reports; the earnings press release is filed under Item 2.02.',
      why: 'These filings are the official source behind every number on finance sites. This page reads them directly.',
      st: 'The press release (8-K) comes first, usually before the market opens or after it closes, and the stock reacts within seconds. The full 10-Q often follows days later.',
      lt: 'The 10-K’s risk factors and management discussion are where a long-term owner learns how the business really works.',
      here: (D) => D.m.latest && D.m.latest.form ? `Latest: ${esc(D.m.latest.form)} for the ${D.qName}${D.m.latest.filed ? `, filed ${dShort(D.m.latest.filed)}` : ''}${D.m.latest.release && D.m.latest.release.date ? `; earnings release ${dShort(D.m.latest.release.date)}` : ''}.` : null },
    fiscal: { t: 'Fiscal quarter', full: 'The company’s own calendar',
      what: 'Many companies use a business year that does not end in December. Apple’s fiscal year ends in late September, so its April to June quarter is its fiscal Q3.',
      why: 'Fiscal labels differ between companies, so this page shows the calendar months too.',
      st: 'Report dates follow each company’s fiscal calendar, so companies in the same industry can report weeks apart.',
      lt: 'It does not change the long-term picture. Compare the same fiscal quarter year to year, or use 12-month totals.',
      here: (D) => D.m.fiscalYearEnd && /^\d{4}$/.test(D.m.fiscalYearEnd) ? `The fiscal year ends around ${MONL[+D.m.fiscalYearEnd.slice(0, 2) - 1] || '?'} ${+D.m.fiscalYearEnd.slice(2)}. The latest quarter is fiscal ${esc(D.L.fq || '?')} ${esc(D.L.fy || '')}.` : null },
    guidance: { t: 'Guidance and consensus', full: 'Expectations',
      what: 'Guidance is management’s own forecast for the next quarter or year (not every company gives one). Consensus is the average of analysts’ estimates.',
      why: 'Stocks move on the surprise: results and outlook compared with what was expected.',
      st: 'Guidance often matters more than the quarter just reported. A beat with weak guidance often falls; a miss with raised guidance can rise.',
      lt: 'Over 10 years, beating estimates by a penny does not matter. What matters is whether the business keeps growing its profit and cash.',
      where: 'Not in this data. Guidance: the earnings release and the earnings call, on the company’s investor relations site. Consensus: finance news sites and your broker’s research pages.' },
    reaction: { t: 'The earnings reaction', full: 'The move around the report',
      what: 'How much the stock moved around the report: from the last close before the results came out to the first close after.',
      why: 'It shows how much the results surprised investors. The same results can send a stock up or down depending on what was expected.',
      st: 'Option prices rise before a report and drop right after (IV crush). The typical past move gives a feel for how big a surprise usually is.',
      lt: 'For a 10-year owner, one day’s move is noise. It matters only if it reflects a real change in the business.',
      here: (D) => isN(D.avgMove) ? `On average it moved ${P(D.avgMove)} either way after its last ${D.reac.length} reports (biggest: ${SP(D.maxMove.pct)}).` : null },
  };
  const ORDER = ['gaap', 'filings', 'fiscal', 'revenue', 'yoy', 'seasonality', 'ttm', 'grossMargin', 'opMargin', 'netMargin', 'netIncome', 'eps', 'shares', 'sbc', 'ocf', 'capex', 'fcf', 'netCash', 'marketCap', 'pe', 'ps', 'fcfYield', 'reaction', 'guidance'];
  
  /* ---------------- derive every number from the model ---------------- */
  function derive(m) {
    const D = { m, sample: !!m.sample };
    const Q = (Array.isArray(m.quarters) ? m.quarters : []).filter((q) => q && dn(q.end) != null).map((q) => Object.assign({}, q)).sort((a, b) => dn(a.end) - dn(b.end));
    Q.forEach((q, i) => {
      q.i = i; q.d = dn(q.end);
      q.rev = N(q.revenue); q.cst = N(q.cost);
      q.gp = N(q.gross); if (q.gp == null && q.rev != null && q.cst != null) q.gp = q.rev - q.cst;
      q.op = N(q.opInc); q.ni = N(q.netInc); q.eps = N(q.epsDil); q.sh = N(q.shDil);
      q.cfo = N(q.ocf); q.cx = isN(q.capex) ? Math.abs(q.capex) : null;
      q.fc = N(q.fcf); if (q.fc == null && q.cfo != null && q.cx != null) q.fc = q.cfo - q.cx;
      q.bb = N(q.buybacks); q.dv = N(q.dividends); q.sb = N(q.sbc);
      q.gm = ratio(q.gp, q.rev); q.om = ratio(q.op, q.rev); q.nm = ratio(q.ni, q.rev);
      if (q.rev != null && q.rev > 0) { if (q.gp != null) q.gm = q.gp / q.rev * 100; if (q.op != null) q.om = q.op / q.rev * 100; if (q.ni != null) q.nm = q.ni / q.rev * 100; }
      q.short = shortLab(q.label, q.end); q.long = longLab(q.label, q.end);
    });
    Q.forEach((q) => {
      let best = null; Q.forEach((p) => { const gap = q.d - p.d; if (Math.abs(gap - 365) <= 25 && (!best || Math.abs(gap - 365) < Math.abs(q.d - best.d - 365))) best = p; });
      q.ya = best; const pv = Q[q.i - 1]; q.pv = pv && q.d - pv.d >= 60 && q.d - pv.d <= 120 ? pv : null;
      const y = q.ya;
      q.revY = gr(q.rev, y && y.rev); q.niY = gr(q.ni, y && y.ni); q.epsY = gr(q.eps, y && y.eps); q.revQ = gr(q.rev, q.pv && q.pv.rev);
      q.fcY = gr(q.fc, y && y.fc);
    });
    const ttmAt = (i, k) => { if (i < 3) return null; let s = 0; for (let j = i - 3; j <= i; j++) { const v = Q[j][k]; if (!isN(v)) return null; if (j > i - 3) { const g = Q[j].d - Q[j - 1].d; if (g < 60 || g > 120) return null; } s += v; } return s; };
    Q.forEach((q) => { ['rev', 'ni', 'eps', 'cfo', 'cx', 'fc', 'bb', 'dv', 'sb'].forEach((k) => { q['ttm' + k.charAt(0).toUpperCase() + k.slice(1)] = ttmAt(q.i, k); }); });
    const le = m.latest && m.latest.end;
    const L = Q.find((q) => q.end === le) || Q[Q.length - 1] || null;
    D.Q = Q; D.L = L; D.YA = L ? L.ya : null;
    D.QL = L ? Q.filter((q) => q.d <= L.d) : [];
    D.qName = L ? `${longLab(L.label, L.end)} quarter` : 'latest quarter';
    D.fiscal = L && L.fq && L.fy ? `fiscal ${L.fq} ${L.fy}` : '';
    /* TTM: the engine's derived block first, else our own sums */
    const dv = m.derived || {}, t = dv.ttm || {}, tp = dv.ttmPrev || {}, LY = L ? L.ya : null;
    D.ttm = { revenue: nz(t.revenue, L && L.ttmRev), netInc: nz(t.netInc, L && L.ttmNi), eps: nz(t.eps, L && L.ttmEps), ocf: nz(t.ocf, L && L.ttmCfo), fcf: nz(t.fcf, L && L.ttmFc) };
    D.ttmPrev = { revenue: nz(tp.revenue, LY && LY.ttmRev), netInc: nz(tp.netInc, LY && LY.ttmNi), eps: nz(tp.eps, LY && LY.ttmEps), ocf: nz(tp.ocf, LY && LY.ttmCfo), fcf: nz(tp.fcf, LY && LY.ttmFc) };
    /* balance sheet: cash + short- and long-term investments, debt, net cash */
    const B = (Array.isArray(m.balance) ? m.balance : []).filter((b) => b && dn(b.end) != null).map((b) => {
      const o = Object.assign({}, b); o.d = dn(b.end);
      const parts = [N(b.cash), N(b.stInv), N(b.ltInv)]; o.ci = parts.some(isN) ? parts.reduce((s, v) => s + (v || 0), 0) : null;
      o.dt = N(b.debt); if (o.dt == null && (isN(b.debtCur) || isN(b.debtLong))) o.dt = (N(b.debtCur) || 0) + (N(b.debtLong) || 0);
      return o;
    }).sort((a, b) => a.d - b.d);
    D.noDebt = B.length > 0 && B.every((b) => b.dt == null);
    B.forEach((b) => { b.nc = b.ci != null && (b.dt != null || D.noDebt) ? b.ci - (b.dt || 0) : null; const q = Q.find((x) => x.end === b.end); b.short = q ? q.short : shortLab(null, b.end); b.long = q ? q.long : longLab(null, b.end); });
    D.B = L ? B.filter((b) => b.d <= L.d + 5) : B;
    D.BL = D.B.length ? D.B[D.B.length - 1] : null;
    D.BYA = null; if (D.BL) D.B.forEach((b) => { const g = D.BL.d - b.d; if (Math.abs(g - 365) <= 25 && (!D.BYA || Math.abs(g - 365) < Math.abs(D.BL.d - D.BYA.d - 365))) D.BYA = b; });
    /* share count: latest quarter that reports it, and the one closest to a year before */
    const wSh = D.QL.filter((q) => q.sh != null);
    D.SH = wSh.length ? wSh[wSh.length - 1] : null; D.SHYA = null;
    if (D.SH) wSh.forEach((q) => { const g = D.SH.d - q.d; if (g >= 300 && g <= 430 && (!D.SHYA || Math.abs(g - 365) < Math.abs(D.SH.d - D.SHYA.d - 365))) D.SHYA = q; });
    D.shChg = D.SH && D.SHYA ? gr(D.SH.sh, D.SHYA.sh) : null;
    /* price */
    const pr = m.price || null;
    D.ser = pr && Array.isArray(pr.series) ? pr.series.filter((p) => Array.isArray(p) && dn(p[0]) != null && isN(p[1]) && p[1] > 0).map((p) => ({ d: dn(p[0]), s: p[0], c: p[1] })).sort((a, b) => a.d - b.d) : [];
    D.price = pr ? N(pr.last) : null; D.priceDate = pr ? pr.lastDate : null;
    if (D.price == null && D.ser.length) { const z = D.ser[D.ser.length - 1]; D.price = z.c; D.priceDate = z.s; }
    D.priceAt = (d) => { const s = D.ser; if (!s.length || d < s[0].d - 10) return null; let lo = 0, hi = s.length - 1; while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (s[mid].d <= d) lo = mid; else hi = mid - 1; } return s[lo].d <= d ? s[lo].c : null; };
    D.reac = (pr && Array.isArray(pr.reactions) ? pr.reactions : []).filter((r) => r && isN(r.pct) && dn(r.release || r.end) != null).map((r) => { const q = Q.find((x) => x.end === r.end); return { d: dn(r.release || r.end), release: r.release || null, end: r.end, pct: r.pct, short: q ? q.short : shortLab(null, r.end), long: q ? q.long : longLab(null, r.end) }; }).sort((a, b) => a.d - b.d);
    D.avgMove = D.reac.length >= 3 ? mean(D.reac.map((r) => Math.abs(r.pct))) : null;
    D.maxMove = D.reac.reduce((b, r) => (!b || Math.abs(r.pct) > Math.abs(b.pct) ? r : b), null);
    D.lastReac = L ? D.reac.find((r) => r.end === L.end) || null : null;
    /* valuation */
    const so = m.sharesOut && isN(m.sharesOut.value) ? m.sharesOut.value / 1e6 : null;
    D.shOut = nz(so, D.SH && D.SH.sh);
    D.mcap = nz(dv.marketCap, isN(D.price) && isN(D.shOut) ? D.price * D.shOut : null);
    D.pe = nz(dv.pe, isN(D.price) && isN(D.ttm.eps) && D.ttm.eps > 0 ? D.price / D.ttm.eps : null);
    if (isN(D.ttm.eps) && D.ttm.eps <= 0) D.pe = null;
    D.ps = nz(dv.ps, isN(D.mcap) && isN(D.ttm.revenue) && D.ttm.revenue > 0 ? D.mcap / D.ttm.revenue : null);
    D.fcfYield = nz(dv.fcfYield, isN(D.mcap) && D.mcap > 0 && isN(D.ttm.fcf) ? D.ttm.fcf / D.mcap * 100 : null);
    /* P/E and P/S history: price around each report ÷ the TTM numbers known then */
    D.peHist = []; D.psHist = [];
    D.QL.forEach((q) => {
      const day = q.release && dn(q.release) != null ? dn(q.release) + 1 : q.d + 40; const px = D.priceAt(day); if (!isN(px)) return;
      if (isN(q.ttmEps) && q.ttmEps > 0) D.peHist.push({ q, v: px / q.ttmEps });
      let sh = q.sh; if (sh == null) { const p = D.QL.filter((x) => x.sh != null && x.d <= q.d).pop(); sh = p ? p.sh : null; }
      if (isN(sh) && isN(q.ttmRev) && q.ttmRev > 0) D.psHist.push({ q, v: px * sh / q.ttmRev });
    });
    D.peMed = D.peHist.length >= 4 ? median(D.peHist.map((x) => x.v)) : null;
    D.psMed = D.psHist.length >= 4 ? median(D.psHist.map((x) => x.v)) : null;
    /* annual (10 years) */
    D.A = (Array.isArray(m.annual) ? m.annual : []).filter((a) => a && isN(a.fy)).map((a) => {
      const o = { fy: a.fy, end: a.end, rev: N(a.revenue), ni: N(a.netInc), eps: N(a.epsDil), sh: N(a.shDil), cfo: N(a.ocf), cx: isN(a.capex) ? Math.abs(a.capex) : null };
      o.fc = nz(a.fcf, o.cfo != null && o.cx != null ? o.cfo - o.cx : null);
      o.fcps = isN(o.fc) && isN(o.sh) && o.sh > 0 ? o.fc / o.sh : null;
      return o;
    }).sort((a, b) => a.fy - b.fy);
    /* seasonality: each quarter vs a quarter of its trailing year, averaged by calendar month */
    D.season = (function () {
      const g = {}; let cnt = 0;
      D.QL.forEach((q) => { if (!isN(q.rev) || !isN(q.ttmRev) || q.ttmRev <= 0) return; const p = labParts(q.label, q.end); if (!p) return; (g[p.m] = g[p.m] || []).push(q.rev / (q.ttmRev / 4)); cnt++; });
      const ks = Object.keys(g).filter((k) => g[k].length >= 2);
      if (cnt < 8 || ks.length < 3) return null;
      let best = null; ks.forEach((k) => { const a = mean(g[k]); if (!best || a > best.a) best = { m: +k, a }; });
      const pct = (best.a - 1) * 100;
      if (pct < 6) return { strong: false, text: 'Sales are fairly even through the year, so the quarter-before comparison is not far off. YoY is still the cleaner view.' };
      return { strong: true, m: best.m, pct, text: `Sales are seasonal: the quarter ending in ${MONL[best.m]} is usually the biggest, about ${F.num(pct, 0)}% above an average quarter. Compare each quarter with the same one a year earlier.` };
    })();
    return D;
  }

  /* ---------------- verdicts ----------------
     Thresholds (simple on purpose):
     SALES      latest YoY revenue growth g vs the average YoY growth of up to 3 quarters before (gp).
                Weakening if g < −1% (sales shrank) or g − gp ≤ −5 points (sharp slowdown).
                Improving if g ≥ +1% and g − gp ≥ +2 points (or, with no history, g ≥ +5%). Otherwise Steady.
     PROFIT     net income vs the same quarter a year ago. Loss → profit: Improving. Profit → loss: Weakening.
                Both profits: ≥ +5% Improving, ≤ −5% Weakening. Both losses: loss 10%+ smaller Improving, 10%+ bigger Weakening.
     EPS        same rule as PROFIT, on diluted EPS.
     MARGINS    operating margin (net margin when there is no operating income) vs a year ago, in percentage points:
                ≥ +1 point Improving, ≤ −1 point Weakening.
     CASH       trailing-12-month free cash flow vs the 12 months before, same rule as PROFIT.
     BALANCE    net cash (cash + investments − debt) vs a year ago; the change is measured against total assets (TTM
                revenue if assets are missing): ≥ +2% Improving, ≤ −2% Weakening.
     SHARES     diluted share count vs a year ago: ≤ −1% Improving (buybacks), ≥ +2% Weakening (dilution).
     VALUATION  P/E (P/S when there is no profit) vs its own median over the reports shown (needs 4+): above 1.2× the
                median "Above usual", below 0.8× "Below usual", else "Near usual". Neutral colors: it describes the
                price, it is not a verdict on the business and never a signal to buy or sell. */
  const VL = { up: 'Improving', flat: 'Steady', down: 'Weakening', na: 'No data' };
  function cmp(now, before, thr) {
    if (!isN(now) || !isN(before)) return null;
    if (before > 0 && now > 0) { const p = (now / before - 1) * 100; return { p, v: p >= thr ? 'up' : p <= -thr ? 'down' : 'flat', kind: 'pos' }; }
    if (before <= 0 && now > 0) return { v: 'up', kind: 'toProfit' };
    if (before > 0 && now <= 0) return { v: 'down', kind: 'toLoss' };
    if (before === 0 && now === 0) return { v: 'flat', kind: 'zero' };
    if (before === 0) return { v: 'down', kind: 'toLoss' };
    const p = (Math.abs(now) / Math.abs(before) - 1) * 100; /* + = a bigger loss */
    return { p, v: p <= -10 ? 'up' : p >= 10 ? 'down' : 'flat', kind: 'neg' };
  }
  function verdicts(D) {
    const L = D.L, YA = D.YA, out = [];
    const last8 = (k) => D.QL.slice(-8).map((q) => q[k]);
    /* 1 sales */
    (function () {
      const g = L ? L.revY : null;
      const prior = D.QL.slice(0, -1).slice(-3).map((q) => q.revY).filter(isN);
      const gp = prior.length ? mean(prior) : null;
      const o = { k: 'sales', title: 'Sales', panel: 'rev', spark: last8('revY'), sparkZero: true };
      if (!L || !isN(L.rev)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'not reported', text: 'Revenue is not reported in these filings for the latest quarter.' }));
      if (!isN(g)) return out.push(Object.assign(o, { v: 'na', big: money(L.rev), sub: 'sales this quarter', text: 'There is no year-ago quarter in the data to compare with, so the growth trend is unknown.' }));
      const v = g < -1 || (isN(gp) && g - gp <= -5) ? 'down' : g >= 1 && (isN(gp) ? g - gp >= 2 : g >= 5) ? 'up' : 'flat';
      const how = !isN(gp) ? '' : Math.abs(g - gp) < 2 ? `, about the same pace as the ${P(gp)} average of the quarters before` : g > gp ? `, faster than the ${P(gp)} average of the quarters before` : `, slower than the ${P(gp)} average of the quarters before`;
      const text = g < 0 ? `Sales fell ${P(-g)} from a year ago to ${moneyW(L.rev)}${how}.` : `Sales grew ${P(g)} from a year ago to ${moneyW(L.rev)}${how}.`;
      out.push(Object.assign(o, { v, big: SP(g), sub: 'vs a year ago', text }));
    })();
    /* 2 profit */
    (function () {
      const o = { k: 'profit', title: 'Profit', panel: 'profit', spark: last8('ni') };
      const c = cmp(L && L.ni, YA && YA.ni, 5);
      if (!L || !isN(L.ni)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'not reported', text: 'Net income is not reported for the latest quarter.' }));
      if (!c) return out.push(Object.assign(o, { v: 'na', big: smoney(L.ni), sub: 'net income', text: 'No year-ago quarter to compare with.' }));
      const t = c.kind === 'pos' ? `Net income ${c.p >= 0 ? 'rose' : 'fell'} ${P(Math.abs(c.p))} from a year ago, from ${moneyW(YA.ni)} to ${moneyW(L.ni)}.`
        : c.kind === 'toProfit' ? `It turned a ${moneyW(Math.abs(YA.ni))} loss a year ago into a ${moneyW(L.ni)} profit.`
        : c.kind === 'toLoss' ? `It swung from a ${moneyW(YA.ni)} profit a year ago to a ${moneyW(Math.abs(L.ni))} loss.`
        : c.kind === 'neg' ? `Still a loss: ${moneyW(Math.abs(L.ni))}, ${c.p < 0 ? 'smaller' : 'bigger'} than the ${moneyW(Math.abs(YA.ni))} loss a year ago.` : 'Net income was zero in both quarters.';
      out.push(Object.assign(o, { v: c.v, big: c.kind === 'pos' ? SP(c.p) : smoney(L.ni), sub: c.kind === 'pos' ? 'net income vs a year ago' : 'net income this quarter', text: t }));
    })();
    /* 3 EPS */
    (function () {
      const o = { k: 'eps', title: 'EPS', panel: 'profit', spark: last8('eps') };
      if (!L || !isN(L.eps)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'not reported', text: 'Diluted EPS is not reported for the latest quarter.' }));
      const ap = (q) => (q && q.derived ? '≈' : '');
      const c = cmp(L.eps, YA && YA.eps, 5);
      if (!c) return out.push(Object.assign(o, { v: 'na', big: ap(L) + usd(L.eps), sub: 'diluted EPS', text: 'No year-ago quarter to compare with.' }));
      let t = `Diluted EPS went from ${ap(YA)}${usd(YA.eps)} a year ago to ${ap(L)}${usd(L.eps)}${c.kind === 'pos' ? ` (${SP(c.p)})` : ''}.`;
      if (c.kind === 'pos' && isN(L.niY) && isN(c.p)) { if (c.p - L.niY >= 1.5) t += ' It grew faster than net income because the share count shrank.'; else if (L.niY - c.p >= 1.5) t += ' It grew slower than net income because there are more shares.'; }
      out.push(Object.assign(o, { v: c.v, big: ap(L) + usd(L.eps), sub: c.kind === 'pos' ? `${SP(c.p)} vs a year ago` : 'diluted EPS', text: t }));
    })();
    /* 4 margins */
    (function () {
      const useOp = L && isN(L.om) && YA && isN(YA.om);
      const a = useOp ? L.om : L && L.nm, b = useOp ? YA.om : YA && YA.nm;
      const o = { k: 'margin', title: useOp ? 'Operating margin' : 'Margins', panel: 'margin', spark: last8(useOp ? 'om' : 'nm'), sparkZero: true };
      if (!isN(a)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'not reported', text: 'Margins cannot be worked out: revenue or profit is missing for the latest quarter.' }));
      if (!isN(b)) return out.push(Object.assign(o, { v: 'na', big: P(a), sub: useOp ? 'operating margin' : 'net margin', text: 'No year-ago quarter to compare with.' }));
      const d = a - b, v = d >= 1 ? 'up' : d <= -1 ? 'down' : 'flat';
      const nm = useOp ? 'Operating margin' : 'Net margin';
      const pts = F.num(Math.abs(d), 1);
      const tail = Math.abs(d) < 0.1 ? '' : a >= 0 && b >= 0 ? `: ${pts} ${d > 0 ? 'more' : 'fewer'} cents of profit from each sales dollar` : a < 0 && b < 0 ? `: ${pts} ${d > 0 ? 'fewer' : 'more'} cents lost on each sales dollar` : `: a ${pts}-point ${d > 0 ? 'improvement' : 'drop'}`;
      const t = `${nm} was ${P(a)}, ${Math.abs(d) < 0.05 ? 'the same as' : d > 0 ? 'up from' : 'down from'} ${P(b)} a year ago${tail}.`;
      out.push(Object.assign(o, { v, big: P(a), sub: `${F.spct(d, 1).replace('%', '')} pts vs a year ago`, text: t }));
    })();
    /* 5 cash generation */
    (function () {
      const o = { k: 'cash', title: 'Cash generation', panel: 'fcf', spark: D.QL.slice(-8).map((q) => q.ttmFc) };
      const now = D.ttm.fcf, bef = D.ttmPrev.fcf;
      if (!isN(now)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'free cash flow', text: 'Free cash flow cannot be worked out: operating cash flow or capex is not reported for all of the last four quarters.' }));
      const c = cmp(now, bef, 5);
      if (!c) return out.push(Object.assign(o, { v: 'na', big: smoney(now), sub: 'free cash flow, 12 months', text: `${moneyW(now)} of free cash flow over the last 12 months. Not enough history for the 12 months before.` }));
      const t = c.kind === 'pos' ? `Free cash flow over the last 12 months was ${moneyW(now)}, ${c.p >= 0 ? 'up' : 'down'} ${P(Math.abs(c.p))} from the 12 months before.`
        : c.kind === 'toProfit' ? `Free cash flow turned positive: ${moneyW(now)} over the last 12 months, after ${moneyW(bef)} the 12 months before.`
        : c.kind === 'toLoss' ? `Free cash flow turned negative: ${moneyW(now)} over the last 12 months, after ${moneyW(bef)} the 12 months before.`
        : `Still burning cash: ${moneyW(Math.abs(now))} went out over the last 12 months, ${c.p < 0 ? 'less' : 'more'} than the ${moneyW(Math.abs(bef))} the 12 months before.`;
      out.push(Object.assign(o, { v: c.v, big: smoney(now), sub: `TTM${c.kind === 'pos' ? ', ' + SP(c.p) : ''}`, text: t }));
    })();
    /* 6 balance sheet */
    (function () {
      const o = { k: 'balance', title: 'Balance sheet', panel: 'debt', spark: D.B.slice(-8).map((b) => b.nc), sparkZero: true };
      const b = D.BL, y = D.BYA;
      if (!b || !isN(b.nc)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'net cash', text: 'Cash or debt is not reported, so net cash cannot be worked out.' }));
      const lab = (v) => (v >= 0 ? 'net cash of ' + moneyW(v) : 'net debt of ' + moneyW(-v));
      const pos = `Cash and investments ${money(b.ci)}, debt ${D.noDebt ? 'none reported' : money(b.dt)}.`;
      if (!y || !isN(y.nc)) return out.push(Object.assign(o, { v: 'na', big: smoney(b.nc), sub: b.nc >= 0 ? 'net cash' : 'net debt', text: `It has ${lab(b.nc)}. ${pos} No year-ago balance sheet to compare with.` }));
      const scale = nz(N(b.assets), D.ttm.revenue); const dlt = b.nc - y.nc;
      const rel = isN(scale) && scale > 0 ? dlt / scale * 100 : null;
      const v = !isN(rel) ? (dlt > 0 ? 'up' : dlt < 0 ? 'down' : 'flat') : rel >= 2 ? 'up' : rel <= -2 ? 'down' : 'flat';
      let t;
      if (y.nc < 0 && b.nc < 0) t = `Net debt ${-b.nc < -y.nc ? 'shrank' : 'grew'} from ${moneyW(-y.nc)} to ${moneyW(-b.nc)} in a year.`;
      else if (y.nc >= 0 && b.nc >= 0) t = `Net cash ${b.nc > y.nc ? 'rose' : 'fell'} from ${moneyW(y.nc)} to ${moneyW(b.nc)} in a year.`;
      else t = `It went from ${lab(y.nc)} a year ago to ${lab(b.nc)}.`;
      out.push(Object.assign(o, { v, big: smoney(b.nc), sub: b.nc >= 0 ? 'net cash' : 'net debt', text: t + ' ' + pos }));
    })();
    /* 7 share count */
    (function () {
      const o = { k: 'shares', title: 'Share count', panel: 'shares', spark: D.QL.slice(-8).map((q) => q.sh) };
      if (!D.SH) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'diluted shares', text: 'The diluted share count is not reported.' }));
      if (!isN(D.shChg)) return out.push(Object.assign(o, { v: 'na', big: shares(D.SH.sh), sub: 'diluted shares', text: 'No share count from a year earlier to compare with.' }));
      const c = D.shChg, v = c <= -1 ? 'up' : c >= 2 ? 'down' : 'flat';
      const t = c <= -0.05 ? `The share count fell ${P(-c)} in a year, mostly from buybacks, so each share owns a slightly bigger slice of the company.`
        : c >= 0.05 ? `The share count rose ${P(c)} in a year (new shares, often from stock pay or deals), so each share owns a smaller slice.`
        : 'The share count barely changed in a year.';
      out.push(Object.assign(o, { v, big: SP(c), sub: `${shares(D.SH.sh)} shares`, text: t }));
    })();
    /* 8 valuation (neutral) */
    (function () {
      const o = { k: 'value', title: 'Valuation', panel: 'price', neutral: true };
      if (!isN(D.price)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'no price', text: 'No share price is available, so valuation ratios cannot be worked out.' }));
      const useP = isN(D.pe), val = useP ? D.pe : D.ps, med = useP ? D.peMed : D.psMed, nm = useP ? 'P/E' : 'P/S';
      o.spark = (useP ? D.peHist : D.psHist).slice(-8).map((x) => x.v);
      if (!isN(val)) return out.push(Object.assign(o, { v: 'na', big: 'n/a', sub: 'P/E and P/S', text: 'Earnings and sales over the last 12 months are not available, so there is no P/E or P/S.' }));
      const what = useP ? `At ${usd(D.price)} the stock costs ${X(val)} its last 12 months of earnings` : `It lost money over the last 12 months, so there is no P/E. At ${usd(D.price)} the company is valued at ${X(val)} its last 12 months of sales`;
      if (!isN(med)) return out.push(Object.assign(o, { v: 'neu', vl: nm + ' ' + X(val, 0), arrow: 'flat', big: X(val), sub: nm, text: `${what}. There is not enough history here to compare with its usual level.` }));
      const r = val / med; const lvl = r > 1.2 ? 'hi' : r < 0.8 ? 'lo' : 'mid';
      const lt = { hi: 'Above usual', lo: 'Below usual', mid: 'Near usual' }[lvl];
      const tail = { hi: 'Investors are paying more than usual for each dollar of ' + (useP ? 'profit' : 'sales') + ', which often reflects high hopes for growth.', lo: 'Investors are paying less than usual, which often reflects worries or slower expected growth.', mid: 'That is close to what investors have usually paid for this company.' }[lvl];
      out.push(Object.assign(o, { v: 'neu', vl: lt, arrow: lvl === 'hi' ? 'up' : lvl === 'lo' ? 'down' : 'flat', big: X(val), sub: `${nm}, typical ${Xm(med)}`, text: `${what}, against a typical ${Xm(med)} over the reports shown. ${tail}` }));
    })();
    return out;
  }

  /* the report card in one line: how many of the seven business verdicts improved, held or weakened */
  function headline(VS) {
    const biz = VS.filter((v) => !v.neutral);
    const n = { up: 0, flat: 0, down: 0, na: 0 }; biz.forEach((v) => { n[v.v] = (n[v.v] || 0) + 1; });
    const head = n.na >= 5 ? 'Not enough data' : n.up >= 5 && n.down === 0 ? 'Mostly improving' : n.up >= 4 && n.down <= 1 ? 'More good than bad' : n.down >= 4 ? 'Mostly weakening' : n.down >= 3 && n.up <= 1 ? 'More bad than good' : 'A mixed quarter';
    return { n, head, tot: biz.length || 1 };
  }
  
  function spark(vals, zero) {
    const v = vals.map((x) => (isN(x) ? x : null)); const ok = v.filter(isN); if (ok.length < 2) return '';
    const W = 92, H = 30; let lo = Math.min.apply(null, ok), hi = Math.max.apply(null, ok);
    if (zero) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); } if (hi === lo) { hi += 1; lo -= 1; }
    const x = (i) => 3 + (i / Math.max(1, v.length - 1)) * (W - 8), y = (val) => H - 4 - ((val - lo) / (hi - lo)) * (H - 8);
    const pts = []; v.forEach((val, i) => { if (isN(val)) pts.push([x(i), y(val)]); });
    let s = zero && lo < 0 && hi > 0 ? S.line(2, y(0), W - 2, y(0), '') : '';
    s += S.poly(pts, ''); const lp = pts[pts.length - 1]; s += S.circle(lp[0], lp[1], 2.8, '');
    return S.wrap(W, H, 'Trend over recent quarters', s, 'ern-spark');
  }
  const tipRows = (title, rows, note) => `<b>${title}</b>${rows.filter(Boolean).map((r) => `<span class="r"><span>${r[0]}</span><i class="${r[2] || ''}" style="font-style:normal">${r[1]}</i></span>`).join('')}${note ? `<span class="nt">${note}</span>` : ''}`;
  const cls = (v) => (isN(v) ? (v > 0 ? 'up' : v < 0 ? 'dn' : '') : '');

  /* ---------------- chart engine (drawn 1:1, hover/tap tooltips) ---------------- */
  function emptySVG(W, H, msg, title) {
    return S.wrap(W, H, msg, S.rect(1, 1, W - 2, H - 2, 'ern-na', 6) + S.text(W / 2, H / 2 - 4, esc(title || 'Not reported'), 'md ink b', 'middle') + S.text(W / 2, H / 2 + 16, esc(msg), 'sm mut', 'middle'));
  }
  function xLabels(n, cx, sw, labels, y, last) {
    const maxL = Math.max.apply(null, labels.map((l) => String(l).length).concat([1]));
    const k = Math.max(1, Math.ceil((maxL * 6 + 8) / sw)); let s = '';
    for (let i = 0; i < n; i++) if ((n - 1 - i) % k === 0) s += S.text(cx(i), y, esc(labels[i]), 'xs mono' + (i === last ? ' ink b' : ''), 'middle');
    return s;
  }
  function scaleOf(all, zero, nt) {
    let lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    if (zero !== false) { lo = Math.min(0, lo); hi = Math.max(0, hi); } else { const pad = (hi - lo) * 0.18 || Math.abs(hi) * 0.05 || 1; lo -= pad; hi += pad; }
    if (hi === lo) { hi = lo + 1; }
    const tk = SML.ticks(lo, hi, nt || 4);
    if (!tk.length) tk.push(lo, hi);
    if (zero !== false) {
      const step = tk.length > 1 ? tk[1] - tk[0] : hi - lo, rd = (v) => Math.round(v / step) * step;
      while (tk[0] > lo + step * 1e-6) tk.unshift(rd(tk[0] - step));
      while (tk[tk.length - 1] < hi - step * 1e-6) tk.push(rd(tk[tk.length - 1] + step));
      lo = tk[0]; hi = tk[tk.length - 1];
    }
    return { lo, hi, tk: tk.filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9) };
  }
  /* bars. c: {H, labels, series:[{vals, cls(v,i)}], ghost:{vals,cls}, line:{vals,cls}, refs:[{v,cls,label}], fmt, strip:{label, vals},
     arc:{a,b,text}, marks:[{i,text}], aria, tip(i), empty, last} */
  function drawBars(W, c) {
    const n = c.labels.length, compact = W < 480, H = c.H;
    const stripH = c.strip ? 18 : 0;
    const padL = compact ? 40 : 48, padR = c.padR || 8, padT = c.arc ? 38 : 14, padB = 20 + stripH;
    const x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB;
    const all = [];
    c.series.forEach((se) => se.vals.forEach((v) => { if (isN(v)) all.push(v); }));
    if (c.ghost) c.ghost.vals.forEach((v) => { if (isN(v)) all.push(v); });
    if (c.line) c.line.vals.forEach((v) => { if (isN(v)) all.push(v); });
    (c.refs || []).forEach((r) => all.push(r.v));
    if (!n || !all.length) return { svg: emptySVG(W, Math.min(H, 180), c.empty || 'No data for this chart.'), hover: null };
    const sc = scaleOf(all, true, compact ? 4 : 5), y = SML.lin(sc.lo, sc.hi, y1, y0);
    const sw = (x1 - x0) / n, cx = (i) => x0 + sw * (i + 0.5);
    let s = '';
    sc.tk.forEach((v) => { s += S.line(x0, y(v), x1, y(v), 's-grid'); s += S.text(x0 - 6, y(v) + 3.5, c.fmt(v), 'xs mono', 'end'); });
    s += '<g class="ern-hl"></g>';
    (c.refs || []).forEach((r) => { s += S.line(x0, y(r.v), x1, y(r.v), r.cls || 'ern-gl'); if (r.label && !compact) s += S.text(x1 - 2, y(r.v) - 4, esc(r.label), 'xs mono mut', 'end'); });
    if (c.ghost) { const gw = Math.min(sw * 0.8, 44); c.ghost.vals.forEach((v, i) => { if (!isN(v)) return; const a = y(Math.max(v, 0)), b = y(Math.min(v, 0)); s += S.rect(cx(i) - gw / 2, a, gw, Math.max(1, b - a), c.ghost.cls || 'ern-ghost', 2); }); }
    const ns = c.series.length, gwid = Math.min(sw * (c.ghost ? 0.5 : 0.7), (c.maxBar || 36) * ns), bw = gwid / ns;
    c.series.forEach((se, k) => se.vals.forEach((v, i) => {
      const bx = cx(i) - gwid / 2 + k * bw;
      if (!isN(v)) { s += S.rect(bx + 1, y(0) - 8, Math.max(2, bw - 2), 8, 'ern-na', 1); return; }
      const a = y(Math.max(v, 0)), b = y(Math.min(v, 0));
      s += S.rect(bx + (ns > 1 ? 0.75 : 0), a, Math.max(1.5, bw - (ns > 1 ? 1.5 : 0)), Math.max(1.4, b - a), se.cls(v, i), bw > 7 ? 2 : 0);
    }));
    s += S.line(x0, y(0), x1, y(0), 's-mut');
    if (c.line) {
      let run = [];
      const flush = () => { if (run.length > 1) s += S.poly(run, c.line.cls || 's-acc w2'); run = []; };
      c.line.vals.forEach((v, i) => { if (isN(v)) run.push([cx(i), y(v)]); else flush(); }); flush();
      c.line.vals.forEach((v, i) => { if (isN(v)) s += S.circle(cx(i), y(v), i === n - 1 ? 4 : 2.8, c.line.dot || 'f-acc'); });
    }
    (c.marks || []).forEach((mk) => { const v = c.series[0].vals[mk.i]; if (!isN(v)) return; s += S.text(cx(mk.i), y(Math.max(v, 0)) - 4, mk.text, 'xs mono mut', 'middle'); });
    if (c.arc && isN(c.series[0].vals[c.arc.a]) && isN(c.series[0].vals[c.arc.b])) {
      const xa = cx(c.arc.a), xb = cx(c.arc.b), ta = y(Math.max(c.series[0].vals[c.arc.a], 0)) - 5, tb = y(Math.max(c.series[0].vals[c.arc.b], 0)) - 5;
      const peak = Math.max(16, Math.min(ta, tb) - 20);
      s += S.path(`M${SML.R1(xa)} ${SML.R1(ta)} C${SML.R1(xa)} ${SML.R1(peak)} ${SML.R1(xb)} ${SML.R1(peak)} ${SML.R1(xb)} ${SML.R1(tb - 4)}`, 'nf s-acc w15');
      s += S.polygon([[xb, tb], [xb - 4, tb - 7], [xb + 4, tb - 7]], 'f-acc');
      const t = c.arc.text, w = tw(t, 11.5, true) + 4, mx = clamp((xa + xb) / 2, x0 + w / 2, x1 - w / 2);
      s += S.text(mx, peak - 7, esc(t), 'sm mono b acc', 'middle');
    }
    s += xLabels(n, cx, sw, c.labels, y1 + 13, c.last != null ? c.last : n - 1);
    if (c.strip) {
      s += S.text(x0 - 6, y1 + 13 + stripH, esc(c.strip.label), 'xs mono acc b', 'end');
      const dec = sw >= 44 ? 1 : 0, wMax = Math.max.apply(null, c.strip.vals.map((v) => (isN(v) ? F.spct(v, dec).length : 1)).concat([1])) * 6 + 6;
      const k = Math.max(1, Math.ceil(wMax / sw));
      c.strip.vals.forEach((v, i) => { if ((n - 1 - i) % k !== 0) return; s += S.text(cx(i), y1 + 13 + stripH, isN(v) ? F.spct(v, dec) : '·', 'xs mono ' + (isN(v) ? (v > 0 ? 'up' : v < 0 ? 'dn' : 'mut') : 'mut'), 'middle'); });
    }
    const xs = c.labels.map((_, i) => cx(i));
    return { svg: S.wrap(W, H, c.aria, s), hover: { xs, x0, x1, W, H, hl: (i) => S.rect(cx(i) - sw / 2, y0 - 6, sw, y1 - y0 + 10, 'ern-hlr', 3), tip: c.tip } };
  }
  /* lines. c: {H, labels, series:[{name, vals, cls, dot, tcls}], fmt, zero, aria, tip, endLabels, last} */
  function drawLines(W, c) {
    const n = c.labels.length, compact = W < 480, H = c.H;
    const endL = c.endLabels !== false && !compact;
    const padL = compact ? 40 : 48, padR = endL ? 58 : 12, padT = 14, padB = 22;
    const x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB;
    const all = []; c.series.forEach((se) => se.vals.forEach((v) => { if (isN(v)) all.push(v); }));
    if (!n || !all.length) return { svg: emptySVG(W, Math.min(H, 180), c.empty || 'No data for this chart.'), hover: null };
    const sc = scaleOf(all, c.zero, 4), y = SML.lin(sc.lo, sc.hi, y1, y0);
    const sw = (x1 - x0) / n, cx = (i) => x0 + sw * (i + 0.5);
    let s = '';
    sc.tk.forEach((v) => { s += S.line(x0, y(v), x1, y(v), 's-grid'); s += S.text(x0 - 6, y(v) + 3.5, c.fmt(v), 'xs mono', 'end'); });
    if (sc.lo < 0 && sc.hi > 0) s += S.line(x0, y(0), x1, y(0), 's-mut');
    s += '<g class="ern-hl"></g>';
    const ends = [];
    c.series.forEach((se) => {
      let run = [];
      const flush = () => { if (run.length > 1) s += S.poly(run, se.cls + ' w25'); run = []; };
      se.vals.forEach((v, i) => { if (isN(v)) run.push([cx(i), y(v)]); else flush(); }); flush();
      if (c.bridge) { let pi = -1; se.vals.forEach((v, i) => { if (!isN(v)) return; if (pi >= 0 && i - pi > 1) s += S.line(cx(pi), y(se.vals[pi]), cx(i), y(v), se.cls + ' w15 dash2'); pi = i; }); }
      let li = -1; se.vals.forEach((v, i) => { if (isN(v)) { s += S.circle(cx(i), y(v), 2.6, se.dot); li = i; } });
      if (li >= 0) { s += S.circle(cx(li), y(se.vals[li]), 4.2, se.dot + ' ern-mk'); ends.push({ y: y(se.vals[li]), t: c.fmt2 ? c.fmt2(se.vals[li]) : c.fmt(se.vals[li]), cls: se.tcls }); }
    });
    if (endL && ends.length) {
      ends.sort((a, b) => a.y - b.y);
      for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
      const over = ends[ends.length - 1].y - (y1 + 4); if (over > 0) ends.forEach((e) => { e.y -= over; });
      ends.forEach((e) => { s += S.text(x1 + 8, e.y + 4, esc(e.t), 'sm mono b ' + e.cls); });
    }
    s += xLabels(n, cx, sw, c.labels, y1 + 14, c.last != null ? c.last : n - 1);
    const xs = c.labels.map((_, i) => cx(i));
    return { svg: S.wrap(W, H, c.aria, s), hover: { xs, x0, x1, W, H, hl: (i) => S.line(cx(i), y0 - 4, cx(i), y1, 's-mut dash2'), tip: c.tip } };
  }
  
  /* ---------------- what each section draws and says ---------------- */
  const H0 = (W) => Math.round(clamp(W * 0.46, 210, 300));
  const nQ = (W) => (W < 480 ? 8 : W < 700 ? 12 : 16);
  const qTitle = (q) => `${q.long} quarter${q.fq && q.fy ? ` · fiscal ${esc(q.fq)} ${esc(q.fy)}` : ''}`;
  /* Every chart as a function of its width (and view). G draws: on the page the functions above; in the Worker they only
     take down what to draw (worker/email-chart.js). */
  function figures(D, G) {
    const L = D.L, YA = D.YA;
    return {
      rev(W) {
      const Qs = D.QL.slice(-G.n(W)), iL = Qs.length - 1, iY = YA ? Qs.indexOf(YA) : -1;
      return G.bars(W, {
        H: H0(W) + 18, labels: Qs.map((q) => q.short), fmt: axMoney,
        series: [{ vals: Qs.map((q) => q.rev), cls: (v, i) => (i === iL ? 'f-acc' : i === iY ? 'ern-bya' : 'ern-bar') }],
        strip: { label: 'YoY', vals: Qs.map((q) => q.revY) },
        arc: iY >= 0 && isN(L.revY) ? { a: iY, b: iL, text: SP(L.revY, W < 480 ? 0 : 1) + ' vs a year ago' } : null,
        aria: `Revenue for the last ${Qs.length} quarters. Latest ${money(L.rev)}, ${SP(L.revY)} from a year earlier.`,
        empty: 'Revenue is not reported in these filings.',
        tip: (i) => { const q = Qs[i]; return tipRows(qTitle(q), [['Revenue', money(q.rev)], ['vs a year ago', SP(q.revY), cls(q.revY)], ['vs the quarter before', SP(q.revQ), cls(q.revQ)]], q.derived ? 'Fourth quarter worked out from the annual report minus the first nine months.' : ''); },
      });
      },
      profit(W, pm) {
      const Qs = D.QL.slice(-G.n(W)), iL = Qs.length - 1, eps = pm === 'eps';
      const vals = Qs.map((q) => (eps ? q.eps : q.ni)), yoy = Qs.map((q) => (eps ? q.epsY : q.niY));
      return G.bars(W, {
        H: H0(W) + 18, labels: Qs.map((q) => q.short), fmt: eps ? axUsd : axMoney,
        series: [{ vals, cls: (v, i) => (v >= 0 ? 'f-up' : 'f-dn') + (i === iL ? '' : ' o70') }],
        strip: { label: 'YoY', vals: yoy },
        marks: eps && W >= 480 ? Qs.map((q, i) => (q.derived ? { i, text: '≈' } : null)).filter(Boolean) : [],
        aria: eps ? `Diluted EPS for the last ${Qs.length} quarters.` : `Net income for the last ${Qs.length} quarters.`,
        empty: eps ? 'Diluted EPS is not reported.' : 'Net income is not reported.',
        tip: (i) => { const q = Qs[i]; return tipRows(qTitle(q), [['Net income', smoney(q.ni), cls(q.ni)], ['Net income YoY', SP(q.niY), cls(q.niY)], ['Diluted EPS', (q.derived && isN(q.eps) ? '≈' : '') + usd(q.eps), cls(q.eps)], ['EPS YoY', SP(q.epsY), cls(q.epsY)]], q.derived ? '≈ Fourth-quarter EPS is approximate: the full year minus the first nine months.' : ''); },
      });
      },
      margin(W, mOn) {
      const Qs = D.QL.slice(-G.n(W));
      const ser = [];
      if (mOn.gm) ser.push({ name: 'Gross', vals: Qs.map((q) => q.gm), cls: 's-info', dot: 'f-info', tcls: 'info' });
      if (mOn.om) ser.push({ name: 'Operating', vals: Qs.map((q) => q.om), cls: 's-acc', dot: 'f-acc', tcls: 'acc' });
      if (mOn.nm) ser.push({ name: 'Net', vals: Qs.map((q) => q.nm), cls: 's-up', dot: 'f-up', tcls: 'up' });
      if (!ser.length) return { svg: G.empty(W, 180, mOn.gm || mOn.om || mOn.nm ? 'Turn on a line with the chips above.' : 'Margins need revenue and profit, which are not reported.'), hover: null };
      return G.lines(W, {
        H: H0(W), labels: Qs.map((q) => q.short), fmt: axPct, fmt2: (v) => P(v), series: ser,
        aria: 'Gross, operating and net margin by quarter, in percent of revenue.',
        tip: (i) => { const q = Qs[i]; return tipRows(qTitle(q), [['Gross margin', P(q.gm)], ['Operating margin', P(q.om)], ['Net margin', P(q.nm)]], isN(q.gm) ? '' : 'No gross margin: cost of sales is not reported.'); },
      });
      },
      fcf(W, fm) {
      const Qs = D.QL.slice(-G.n(W)), t = fm === 'ttm', iL = Qs.length - 1;
      const f = Qs.map((q) => (t ? q.ttmFc : q.fc)), o = Qs.map((q) => (t ? q.ttmCfo : q.cfo));
      const onlyO = !f.some(isN) && o.some(isN);
      return G.bars(W, {
        H: H0(W), labels: Qs.map((q) => q.short), fmt: axMoney,
        ghost: onlyO ? null : { vals: o, cls: 'ern-ghost' },
        series: [{ vals: onlyO ? o : f, cls: (v, i) => (onlyO ? (i === iL ? 'f-info' : 'ern-bar') : (v >= 0 ? 'f-up' : 'f-dn') + (i === iL ? '' : ' o70')) }],
        aria: `Operating cash flow and free cash flow, ${t ? 'rolling 12 months' : 'each quarter'}.`,
        empty: 'Cash flow is not reported in these filings.',
        tip: (i) => { const q = Qs[i]; return t ? tipRows('12 months to ' + q.long, [['Operating cash flow', smoney(q.ttmCfo)], ['Capex', q.ttmCx != null ? NEG + money(q.ttmCx) : 'n/a'], ['Free cash flow', smoney(q.ttmFc), cls(q.ttmFc)]]) : tipRows(qTitle(q), [['Operating cash flow', smoney(q.cfo)], ['Capex', q.cx != null ? NEG + money(q.cx) : 'n/a'], ['Free cash flow', smoney(q.fc), cls(q.fc)]], q.derived ? 'Fourth quarter worked out from the annual report minus the first nine months.' : ''); },
      });
      },
      debt(W) {
      const Bs = D.B.slice(-G.n(W)), iL = Bs.length - 1;
      return G.bars(W, {
        H: H0(W), labels: Bs.map((b) => b.short), fmt: axMoney, last: iL,
        series: [{ vals: Bs.map((b) => b.ci), cls: () => 'f-info' }, { vals: Bs.map((b) => (D.noDebt ? 0 : b.dt)), cls: () => 'f-dn o70' }],
        line: { vals: Bs.map((b) => b.nc), cls: 's-acc w2', dot: 'f-acc' },
        aria: 'Cash and investments, debt and net cash at each quarter end.',
        empty: 'The balance sheet has no cash or debt figures.',
        tip: (i) => { const b = Bs[i]; return tipRows(dShort(b.end), [['Cash + investments', money(b.ci)], ['Debt', D.noDebt ? 'none reported' : money(b.dt)], [isN(b.nc) && b.nc < 0 ? 'Net debt' : 'Net cash', isN(b.nc) ? money(Math.abs(b.nc)) : 'n/a', isN(b.nc) ? (b.nc >= 0 ? 'up' : 'dn') : '']]); },
      });
      },
      shares(W) {
      const Qs = D.QL.slice(-G.n(W));
      return G.lines(W, {
        H: Math.round(H0(W) * 0.85), labels: Qs.map((q) => q.short), fmt: (v) => shares(v), zero: false, endLabels: true, bridge: true,
        series: [{ name: 'Diluted shares', vals: Qs.map((q) => q.sh), cls: 's-vio', dot: 'f-vio', tcls: 'vio' }],
        aria: 'Diluted share count by quarter.', empty: 'The share count is not reported.',
        tip: (i) => { const q = Qs[i]; return tipRows(qTitle(q), [['Diluted shares', shares(q.sh)], ['Buybacks', money(q.bb)], ['Dividends', money(q.dv)], ['Stock-based pay', money(q.sb)]], q.sh == null ? 'No share count for this quarter (common for fourth quarters worked out from the annual report).' : ''); },
      });
      },
      annual(W, am) {
      const A = D.A.slice(-10), k = aKey[am], tv = D.ttm[tKey[am]];
      const labels = A.map((a) => 'FY' + String(a.fy).slice(2)), vals = A.map((a) => a[k]);
      const hasT = isN(tv); if (hasT) { labels.push(W < 480 ? 'TTM' : 'Last 12m'); vals.push(tv); }
      const n = vals.length;
      return G.bars(W, {
        H: H0(W), labels, fmt: am === 'eps' ? axUsd : axMoney, maxBar: 40,
        series: [{ vals, cls: (v, i) => (hasT && i === n - 1 ? 'ern-ttm' : v < 0 ? 'f-dn' : i === n - (hasT ? 2 : 1) ? 'f-acc' : 'ern-bar') }],
        aria: `${aNm[am]} by fiscal year.`, empty: `Yearly ${aNm[am].toLowerCase()} is not reported.`,
        tip: (i) => { if (hasT && i === n - 1) return tipRows('Last 12 months (TTM)', [[aNm[am], am === 'eps' ? usd(tv) : smoney(tv)]], 'The latest four quarters added together.'); const a = A[i]; const p = i > 0 ? A[i - 1] : null; const g = p ? gr(a[k], p[k]) : null; return tipRows('Fiscal ' + a.fy + (a.end ? ' (ended ' + dShort(a.end) + ')' : ''), [[aNm[am], am === 'eps' ? usd(a[k]) : smoney(a[k]), cls(a[k])], ['vs the year before', SP(g), cls(g)], am === 'fcf' ? ['FCF per share', usd(a.fcps)] : null]); },
      });
      },
      price(W) { return G.price(W, priceFig(D)); },
      reac(W) {
      const R = D.reac.slice(W < 480 ? -8 : -12);
      if (!R.length) return { svg: G.empty(W, 120, 'No earnings reactions in the data.'), hover: null };
      return G.bars(W, {
        H: Math.round(clamp(W * 0.3, 160, 210)), labels: R.map((r) => r.short), fmt: axPct,
        series: [{ vals: R.map((r) => r.pct), cls: (v) => (v >= 0 ? 'f-up' : 'f-dn') }],
        refs: isN(D.avgMove) ? [{ v: D.avgMove, label: 'typical move ±' + P(D.avgMove) }, { v: -D.avgMove }] : [],
        aria: 'Stock move around each earnings report, in percent.',
        tip: (i) => { const r = R[i]; return tipRows(r.long + ' quarter', [['Report date', dShort(r.release)], ['Move', SP(r.pct), cls(r.pct)]], 'From the last close before the results to the first close after.'); },
      });
      },
    };
  }
  const aKey = { rev: 'rev', eps: 'eps', fcf: 'fc' }, tKey = { rev: 'revenue', eps: 'eps', fcf: 'fcf' }, aNm = { rev: 'Revenue', eps: 'Diluted EPS', fcf: 'Free cash flow' };
  const marginsOn = (D) => ({ gm: D.QL.some((q) => isN(q.gm)), om: D.QL.some((q) => isN(q.om)), nm: D.QL.some((q) => isN(q.nm)) });

  /* the sentence under each chart: [pill, color, text] */
  function says(D, VS) {
    const L = D.L, YA = D.YA, V = (k) => VS.find((x) => x.k === k) || {};
    const sv = D.season, pv = V('profit'), ev = V('eps'), mv = V('margin'), cv = V('cash'), bv = V('balance'), shv = V('shares'), vv = V('value');
    const capexNA = !D.QL.some((q) => isN(q.cx));
    const bbTxt = !isN(L.ttmBb) || !isN(L.ttmSb) || L.ttmSb <= 0 ? '' : L.ttmBb > 0.5 ? ` Buybacks over the last year (${money(L.ttmBb)}) were ${F.num(L.ttmBb / L.ttmSb, 1)} times the stock-based pay (${money(L.ttmSb)}).` : ` There were no buybacks in the last year, while stock-based pay was ${money(L.ttmSb)}.`;
    const pmsg = [];
    if (D.ser.length >= 2) { const a = D.ser[0], z = D.ser[D.ser.length - 1]; pmsg.push(`The stock went from ${usd(a.c)} (${dShort(a.s)}) to ${usd(z.c)} (${dShort(z.s)}), ${SP((z.c / a.c - 1) * 100)}.`); }
    else if (!isN(D.price)) pmsg.push('No price data came with this lookup, so the price chart and valuation ratios are not available.');
    else pmsg.push('No price history came with this lookup.');
    if (isN(D.avgMove)) pmsg.push(`Around its last ${D.reac.length} reports it moved ${P(D.avgMove)} on average, either way.`);
    if (vv.text && isN(D.price)) pmsg.push(vv.text);
    return {
      rev: [isN(L.revY) ? (L.revY >= 0 ? 'Growing' : 'Shrinking') : 'Sales', isN(L.revY) ? (L.revY >= 0 ? 'up' : 'dn') : 'info',
        (isN(L.revY) ? `Sales ${SP(L.revY)} vs the same quarter a year ago (${money(L.rev)} vs ${money(YA.rev)}). ` : isN(L.rev) ? `Sales were ${money(L.rev)}. ` : 'Revenue is not reported. ') + (sv ? sv.text : 'Compare each quarter with the same quarter last year: many businesses have a busy season.')],
      profit: [VL[pv.v] || 'Profit', pv.v === 'up' ? 'up' : pv.v === 'down' ? 'dn' : 'acc', `${pv.text}${ev.text && ev.v !== 'na' ? ' ' + ev.text : ''}`],
      margin: [VL[mv.v] || 'Margins', mv.v === 'up' ? 'up' : mv.v === 'down' ? 'dn' : 'acc', mv.text + (D.QL.some((q) => isN(q.gm)) ? '' : ' There is no gross margin line: this company does not report a cost of sales, which is normal for banks and many service firms.')],
      fcf: [VL[cv.v] || 'Cash', cv.v === 'up' ? 'up' : cv.v === 'down' ? 'dn' : 'acc', capexNA ? `Capex is not reported in these filings, so free cash flow cannot be worked out (common for banks and insurers).${D.QL.some((q) => isN(q.cfo)) ? ' The bars show operating cash flow only.' : ''}` : cv.text + (isN(D.ttm.fcf) && isN(D.ttm.netInc) && D.ttm.netInc > 0 ? ` That is ${F.num(D.ttm.fcf / D.ttm.netInc * 100, 0)}% of net income over the same 12 months.` : '')],
      debt: [VL[bv.v] || 'Balance', bv.v === 'up' ? 'up' : bv.v === 'down' ? 'dn' : 'acc', bv.text + (D.noDebt ? ' No debt appears in the filings.' : '')],
      shares: [VL[shv.v] || 'Shares', shv.v === 'up' ? 'up' : shv.v === 'down' ? 'dn' : 'acc', shv.text + bbTxt],
      price: [vv.vl || 'Price', 'vio', pmsg.join(' ')],
      annual(am) {
        const A = D.A.filter((a) => isN(a[aKey[am]]));
        if (A.length < 2) return ['Long view', 'info', `Not enough yearly ${aNm[am].toLowerCase()} figures to show a trend.`];
        const f = A[0], l = A[A.length - 1], yrs = l.fy - f.fy, a = f[aKey[am]], b = l[aKey[am]];
        let falls = 0; for (let i = 1; i < A.length; i++) if (A[i][aKey[am]] < A[i - 1][aKey[am]]) falls++;
        const fm2 = am === 'eps' ? (v) => usd(v) : money;
        let h = `${aNm[am]} went from ${fm2(a)} in fiscal ${f.fy} to ${fm2(b)} in fiscal ${l.fy}`;
        let pill = 'Long view', pc = 'info';
        if (a > 0 && b > 0 && yrs > 0) { const cg = (Math.pow(b / a, 1 / yrs) - 1) * 100; h += `: about ${SP(cg)} a year on average over ${yrs} years`; pill = cg >= 0 ? 'Grew' : 'Shrank'; pc = cg >= 0 ? 'up' : 'dn'; }
        h += falls ? `. It fell from one year to the next ${falls === 1 ? 'once' : falls + ' times'} in ${A.length - 1} years.` : '. It rose every single year.';
        if (am === 'eps') h += ' For a value investor, a long record of rising EPS and free cash flow per share matters more than any one quarter.';
        return [pill, pc, h];
      },
    };
  }
  const shareReads = (D) => [['Buybacks, 12 months', money(D.L.ttmBb)], ['Dividends, 12 months', money(D.L.ttmDv)], ['Stock-based pay, 12 months', money(D.L.ttmSb)]];

  /* what happened this quarter, as sentences: [kind, text] */
  function happened(D, VS) {
    const L = D.L, YA = D.YA, items = [];
    const add = (k, h) => items.push([k, h]);
    const b = (v, t) => `<b class="${v > 0 ? 'up' : v < 0 ? 'dn' : ''}">${t}</b>`;
    const rel = D.m.latest && D.m.latest.release && D.m.latest.release.date;
    add('info', `${esc(D.m.name || D.m.ticker)} reported its ${D.qName}${D.fiscal ? ` (${D.fiscal})` : ''}${rel ? ` on ${dShort(rel)}` : ''}.`);
    const vs = (k) => VS.find((v) => v.k === k) || {};
    if (isN(L.rev)) {
      if (isN(L.revY)) {
        const prior = D.QL.slice(0, -1).slice(-3).map((q) => q.revY).filter(isN), gp = prior.length ? mean(prior) : null;
        let s = `Sales were <b>${moneyW(L.rev)}</b>, ${L.revY >= 0 ? 'up' : 'down'} ${b(L.revY, P(Math.abs(L.revY)))} from a year ago`;
        if (isN(gp)) s += Math.abs(L.revY - gp) < 2 ? `, close to the ${P(gp)} average of the quarters before.` : L.revY > gp ? `, faster than the ${P(gp)} average of the quarters before.` : `, slower than the ${P(gp)} average of the quarters before.`;
        else s += '.';
        if (isN(L.revQ) && Math.sign(L.revQ) !== Math.sign(L.revY) && Math.abs(L.revQ) >= 1) s += ` Against the quarter just before, sales were ${L.revQ >= 0 ? 'up' : 'down'} ${P(Math.abs(L.revQ))}, which is why the year-ago comparison is the fair one.`;
        add(vs('sales').v || 'flat', s);
      } else add('info', `Sales were <b>${moneyW(L.rev)}</b>. There is no year-ago quarter in the data to compare with.`);
    }
    const mg = vs('margin');
    if (mg.v && mg.v !== 'na') add(mg.v, mg.text.replace(/^(Operating|Net) margin/, (x) => 'The ' + x.toLowerCase()) + (mg.v === 'up' ? ' More of each sale turned into profit.' : mg.v === 'down' ? ' Less of each sale turned into profit.' : ''));
    if (isN(L.ni)) {
      const c = cmp(L.ni, YA && YA.ni, 5);
      let s;
      if (c && c.kind === 'pos') s = `Net income ${c.p >= 0 ? 'rose' : 'fell'} ${b(c.p, P(Math.abs(c.p)))} to <b>${moneyW(L.ni)}</b>`;
      else if (c && c.kind === 'toProfit') s = `It made a <b>${moneyW(L.ni)}</b> profit (after a loss a year ago)`;
      else if (c && c.kind === 'toLoss') s = `It lost <b>${moneyW(Math.abs(L.ni))}</b> (after a profit a year ago)`;
      else if (c && c.kind === 'neg') s = `It lost <b>${moneyW(Math.abs(L.ni))}</b> (a ${c.p < 0 ? 'smaller' : 'bigger'} loss than a year ago)`;
      else s = `Net income was <b>${moneyW(L.ni)}</b>`;
      if (isN(L.eps)) { s += ` and diluted EPS was <b>${L.derived ? '≈' : ''}${usd(L.eps)}</b>`; if (isN(L.epsY)) s += ` (${b(L.epsY, SP(L.epsY))})`; }
      s += '.';
      if (isN(L.epsY) && isN(L.niY) && L.epsY - L.niY >= 1.5 && isN(D.shChg) && D.shChg < 0) s += ` EPS grew faster than profit because the share count fell ${P(-D.shChg)}.`;
      add(c ? c.v : 'info', s);
    }
    const cs = vs('cash'); if (cs.v && cs.v !== 'na') add(cs.v, cs.text);
    if (D.BL && isN(D.BL.ci)) {
      const nc = D.BL.nc; let s = `It ended the quarter with <b>${moneyW(D.BL.ci)}</b> of cash and investments and ${D.noDebt ? 'no debt reported' : `<b>${moneyW(D.BL.dt)}</b> of debt`}`;
      if (isN(nc)) s += ` (${nc >= 0 ? 'net cash' : 'net debt'} ${moneyW(Math.abs(nc))}${D.BYA && isN(D.BYA.nc) ? `, against ${D.BYA.nc >= 0 ? 'net cash' : 'net debt'} of ${moneyW(Math.abs(D.BYA.nc))} a year earlier` : ''})`;
      add(vs('balance').v || 'info', s + '.');
    }
    if (isN(L.bb) || isN(L.dv)) {
      const parts = []; if (isN(L.bb) && L.bb > 0) parts.push(`<b>${moneyW(L.bb)}</b> buying back its own shares`); if (isN(L.dv) && L.dv > 0) parts.push(`<b>${moneyW(L.dv)}</b> on dividends`);
      if (parts.length) add('info', `In the quarter it spent ${parts.join(' and ')}.`);
    }
    if (D.lastReac) add(D.lastReac.pct > 0.5 ? 'up' : D.lastReac.pct < -0.5 ? 'down' : 'flat', `The stock moved ${b(D.lastReac.pct, SP(D.lastReac.pct))} around the report, from the last close before the results to the first close after${isN(D.avgMove) ? `. Its typical move after a report is about ${P(D.avgMove)} either way` : ''}.`);
    add('info', 'Analyst estimates and the company’s guidance are not part of this data, so this page cannot say whether the quarter beat expectations. Check the earnings release and the call for the outlook.');
    return items;
  }

  function priceFig(D) {
    const ser = D.ser; if (ser.length < 2) return { ser, marks: [] };
    const d0 = ser[0].d, d1 = ser[ser.length - 1].d, last = ser[ser.length - 1].c;
    const marks = D.reac.filter((r) => r.d >= d0 && r.d <= d1 + 7).map((r) => ({ r, d: r.d, p: D.priceAt(r.d) || last }));
    if (!marks.length) D.QL.forEach((q) => { const d = q.release ? dn(q.release) : null; const px = d != null ? D.priceAt(d) : null; if (d != null && d >= d0 && d <= d1 && isN(px)) marks.push({ r: null, d, p: px }); });
    return { ser, marks };
  }
  function drawPrice(W, c) {
    const ser = c.ser, compact = W < 480, H = Math.round(clamp(W * 0.42, 230, 340));
    if (ser.length < 2) return { svg: emptySVG(W, 180, 'No price history for this stock.'), hover: null };
    const padL = compact ? 40 : 48, padR = 10, padT = compact ? 16 : 30, padB = 22;
    const x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB;
    const d0 = ser[0].d, d1 = ser[ser.length - 1].d, xd = SML.lin(d0, d1 === d0 ? d0 + 1 : d1, x0, x1);
    const cs = ser.map((p) => p.c), sc = scaleOf(cs, false, compact ? 4 : 5), y = SML.lin(sc.lo, sc.hi, y1, y0);
    const gid = SML.uid('erng');
    let s = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ern-st0"/><stop offset="1" class="ern-st1"/></linearGradient></defs>`;
    sc.tk.forEach((v) => { s += S.line(x0, y(v), x1, y(v), 's-grid'); s += S.text(x0 - 6, y(v) + 3.5, axUsd(v), 'xs mono', 'end'); });
    const yr0 = new Date(d0 * 864e5).getUTCFullYear(), yr1 = new Date(d1 * 864e5).getUTCFullYear();
    for (let yr = yr0 + 1; yr <= yr1; yr++) { const xx = xd(Date.UTC(yr, 0, 1) / 864e5); if (xx < x0 + 4 || xx > x1 - 4) continue; s += S.line(xx, y0, xx, y1, 's-grid'); s += S.text(xx, y1 + 14, String(yr), 'xs mono', 'middle'); }
    s += '<g class="ern-hl"></g>';
    const step = Math.max(1, Math.floor(ser.length / Math.max(60, x1 - x0)));
    const pts = []; ser.forEach((p, i) => { if (i % step === 0 || i === ser.length - 1) pts.push([xd(p.d), y(p.c)]); });
    s += `<polygon points="${SML.R1(x0)},${SML.R1(y1)} ${pts.map((p) => SML.R1(p[0]) + ',' + SML.R1(p[1])).join(' ')} ${SML.R1(pts[pts.length - 1][0])},${SML.R1(y1)}" fill="url(#${gid})"/>`;
    s += S.poly(pts, 's-ink w15');
    /* report markers */
    const marks = c.marks.map((mk) => ({ r: mk.r, x: xd(Math.min(mk.d, d1)), y: y(mk.p) }));
    let lastLX = -1e9;
    marks.forEach((mk, k) => {
      s += S.line(mk.x, mk.y + 5, mk.x, y1, 's-line dash2');
      const col = mk.r ? (mk.r.pct >= 0 ? 'f-up' : 'f-dn') : 'f-mut';
      s += S.circle(mk.x, mk.y, k === marks.length - 1 ? 5.5 : 4.5, col + ' ern-mk');
      if (k === marks.length - 1) s += S.circle(mk.x, mk.y, 8.5, 'ern-ring');
      if (!compact && mk.r) { const t = F.spct(mk.r.pct, Math.abs(mk.r.pct) < 1 ? 1 : 0), w = tw(t, 10, true) + 6; if (mk.x - lastLX >= w) { const ty = Math.max(11, mk.y - (k === marks.length - 1 ? 14 : 10)); s += S.text(clamp(mk.x, x0 + w / 2, x1 - w / 2), ty, t, 'xs mono b ' + (mk.r.pct >= 0 ? 'up' : 'dn'), 'middle'); lastLX = mk.x; } }
    });
    const lp = pts[pts.length - 1]; s += S.circle(lp[0], lp[1], 3.5, 'f-ink');
    const xs = ser.map((p) => xd(p.d));
    return {
      svg: S.wrap(W, H, `Share price over about five years with ${marks.length} earnings reports marked.`, s),
      hover: { xs, x0, x1, W, H,
        hl: (i) => S.line(xs[i], y0 - 6, xs[i], y1, 's-mut dash2') + S.circle(xs[i], y(ser[i].c), 4, 'f-ink ern-mk'),
        tip: (i) => { const p = ser[i]; const near = marks.filter((mk) => mk.r && Math.abs(mk.r.d - p.d) <= 6)[0]; return tipRows(dShort(p.s), [['Close', usd(p.c)], near ? ['Report: ' + near.r.long + ' quarter', SP(near.r.pct), cls(near.r.pct)] : null], near ? 'Move from the last close before the results to the first close after.' : ''); } },
    };
  }
  /* ---- 10-year lens ---- */
  function lensBasis(D) {
    const sh = nz(D.SH && D.SH.sh, D.shOut);
    const fcfps = isN(D.ttm.fcf) && isN(sh) && sh > 0 ? D.ttm.fcf / sh : null;
    const eps = D.ttm.eps;
    const hist = (k) => { const A = D.A.filter((a) => isN(a[k]) && a[k] > 0); if (A.length < 2) return null; const f = A[0], l = A[A.length - 1], yrs = l.fy - f.fy; if (yrs < 3) return null; return { cg: (Math.pow(l[k] / f[k], 1 / yrs) - 1) * 100, f: f.fy, l: l.fy }; };
    const div = D.L ? D.L.ttmDv : null;
    return {
      fcf: { m0: fcfps, nm: 'Free cash flow per share', short: 'FCF/share', hist: hist('fcps'), payout: isN(div) && isN(D.ttm.fcf) && D.ttm.fcf > 0 ? div / D.ttm.fcf * 100 : 0 },
      eps: { m0: eps, nm: 'EPS', short: 'EPS', hist: hist('eps'), payout: isN(div) && isN(D.ttm.netInc) && D.ttm.netInc > 0 ? div / D.ttm.netInc * 100 : 0 },
    };
  }
  const defaultsFor = (b, price) => ({
    g: b.hist ? clamp(Math.round(b.hist.cg * 2) / 2, 0, 15) : 5,
    m: isN(b.m0) && b.m0 > 0 && isN(price) ? clamp(Math.round(price / b.m0), 8, 30) : 18,
    d: clamp(Math.round((b.payout || 0) / 5) * 5, 0, 100),
  });
  const lensStart = (D) => { const B = lensBasis(D), basis = isN(B.fcf.m0) && B.fcf.m0 > 0 ? 'fcf' : isN(B.eps.m0) && B.eps.m0 > 0 ? 'eps' : 'fcf'; return { B, basis, df: defaultsFor(B[basis], D.price) }; };
  function irr(P0, flows) {
    const npv = (r) => flows.reduce((s, f, k) => s + f / Math.pow(1 + r, k + 1), 0) - P0;
    let lo = -0.99, hi = 3;
    if (npv(lo) < 0) return -0.99; if (npv(hi) > 0) return hi;
    for (let k = 0; k < 90; k++) { const mid = (lo + hi) / 2; if (npv(mid) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  function lensMath(P0, m0, g, mult, pay) {
    const flows = []; let div = 0, m = m0;
    for (let t = 1; t <= 10; t++) { m = m0 * Math.pow(1 + g, t); const d = pay * m; div += d; flows.push(d + (t === 10 ? mult * m : 0)); }
    return { m10: m, V: mult * m, div, r: irr(P0, flows) };
  }
  /* the 10-year lens for one set of assumptions: { res (what to draw), recipe, reads [label, value, color], msg [color, pill, text] } */
  function lensCalc(D, B, basis, P0, g, mult, pay, bm) {
    const b = B[basis];
    if (!isN(b.m0) || b.m0 <= 0) return { res: null,
      recipe: `<span>${b.nm} over the last 12 months is ${isN(b.m0) ? `<b>${usd(b.m0)}</b>, below zero` : 'not available'}, so growth math cannot start from it.</span>`,
      reads: [['Implied yearly return', 'n/a'], ['Growth the price implies', 'n/a']],
      msg: ['info', 'No starting point', `${isN(b.m0) ? 'A loss or negative cash flow cannot be grown into a price.' : 'This number is missing from the data.'} ${basis === 'fcf' && isN(B.eps.m0) && B.eps.m0 > 0 ? 'Try starting from EPS instead.' : basis === 'eps' && isN(B.fcf.m0) && B.fcf.m0 > 0 ? 'Try starting from free cash flow per share instead.' : 'Companies without profits are usually valued on sales (P/S) and on when profits might arrive.'}`] };
    if (!isN(P0) || P0 <= 0) return { res: null,
      recipe: '<span>Type the price you would pay per share to see the math.</span>',
      reads: [['Implied yearly return', 'n/a'], ['Growth the price implies', 'n/a']],
      msg: ['info', 'Need a price', isN(D.price) ? 'Type a price above zero.' : 'No share price came with the data. Type the current price from your broker to use the calculator.'] };
    const r = lensMath(P0, b.m0, g, mult, pay);
    /* reverse: the growth that makes the implied return equal the benchmark */
    const f = (gg) => lensMath(P0, b.m0, gg, mult, pay).r - bm;
    let gImp = null, gTxt;
    if (f(-0.5) > 0) gTxt = 'below −50%';
    else if (f(1.0) < 0) gTxt = 'above 100%';
    else { let lo = -0.5, hi = 1.0; for (let k = 0; k < 60; k++) { const mid = (lo + hi) / 2; if (f(mid) > 0) hi = mid; else lo = mid; } gImp = (lo + hi) / 2; gTxt = F.spct(gImp * 100, 1); }
    const rp = r.r * 100;
    const hi = b.hist ? ` For comparison, it grew ${F.spct(b.hist.cg, 1)} a year from fiscal ${b.hist.f} to ${b.hist.l}.` : '';
    const gap = rp - bm * 100;
    return { res: { P0, r: r.r, bm },
      recipe: `<span>${b.short} now</span><b>${usd(b.m0)}</b><span>grows ${F.spct(g * 100, 1)} a year →</span><b>${usd(r.m10)}</b><span>in year 10, × ${mult} =</span><b class="acc">${usd(r.V)} a share</b>${pay > 0 ? `<span>+ dividends along the way</span><b>${usd(r.div)}</b>` : ''}<span>vs</span><b>${usd(P0)} today</b>`,
      reads: [['Price in year 10', usd(r.V)], ['Implied yearly return', r.r <= -0.989 ? '−100%' : F.spct(rp, 1), rp >= bm * 100 ? 'up' : 'dn'], ['Your benchmark', F.num(bm * 100, 1) + '%'], ['Growth the price implies', gTxt]],
      msg: [gap >= 0 ? 'up' : 'dn', 'Math, not advice', `If ${b.nm.toLowerCase()} grows ${F.spct(g * 100, 1)} a year and investors pay ${mult}× it in year 10, buying at ${usd(P0)} works out to about <b>${r.r <= -0.989 ? '−100%' : F.spct(rp, 1)} a year</b>, ${Math.abs(gap) < 0.5 ? 'about the same as' : gap > 0 ? 'above' : 'below'} your ${F.num(bm * 100, 1)}% benchmark. To match the benchmark at that multiple, it would need to grow about <b>${gTxt}</b> a year for 10 years.${hi} The real question is whether those assumptions are believable.`] };
  }
  function drawLens(W, res) {
    if (!res) return { svg: emptySVG(W, 140, 'The math needs a positive starting number and a price.', 'Nothing to project yet'), hover: null };
    const compact = W < 480, H = Math.round(clamp(W * 0.36, 190, 260));
    const padL = compact ? 46 : 54, padR = compact ? 12 : 92, padT = 14, padB = 22;
    const x0 = padL, x1 = W - padR, y0 = padT, y1 = H - padB;
    const a = [], b = []; for (let t = 0; t <= 10; t++) { a.push(1000 * Math.pow(1 + Math.max(res.r, -0.99), t)); b.push(1000 * Math.pow(1 + res.bm, t)); }
    const sc = scaleOf(a.concat(b), false, 4), y = SML.lin(sc.lo, sc.hi, y1, y0), x = (t) => x0 + (t / 10) * (x1 - x0);
    let s = '';
    sc.tk.forEach((v) => { s += S.line(x0, y(v), x1, y(v), 's-grid'); s += S.text(x0 - 6, y(v) + 3.5, '$' + F.num(v, 0), 'xs mono', 'end'); });
    for (let t = 0; t <= 10; t += compact ? 2 : 1) s += S.text(x(t), y1 + 14, t === 0 ? 'Now' : 'Y' + t, 'xs mono', 'middle');
    s += '<g class="ern-hl"></g>';
    s += S.poly(b.map((v, t) => [x(t), y(v)]), 's-info w2 dash');
    s += S.poly(a.map((v, t) => [x(t), y(v)]), 's-acc w25');
    s += S.circle(x(10), y(a[10]), 4.5, 'f-acc ern-mk') + S.circle(x(10), y(b[10]), 4, 'f-info ern-mk');
    if (!compact) {
      let ya = y(a[10]), yb = y(b[10]); if (Math.abs(ya - yb) < 30) { if (ya <= yb) { ya = yb - 30; } else { yb = ya - 30; } }
      s += S.text(x1 + 10, ya - 2, '$' + F.num(a[10], 0), 'md mono b acc') + S.text(x1 + 10, ya + 12, 'your math', 'xs mut');
      s += S.text(x1 + 10, yb - 2, '$' + F.num(b[10], 0), 'md mono b info') + S.text(x1 + 10, yb + 12, 'benchmark', 'xs mut');
    }
    const xs = a.map((_, t) => x(t));
    return { svg: S.wrap(W, H, '$1,000 growing at the implied return vs your benchmark over 10 years.', s),
      hover: { xs, x0, x1, W, H, hl: (t) => S.line(x(t), y0, x(t), y1, 's-mut dash2'), tip: (t) => tipRows(t === 0 ? 'Today' : 'Year ' + t, [['$1,000 at your math', '$' + F.num(a[t], 0), 'up'], ['$1,000 at the benchmark', '$' + F.num(b[t], 0)]]) } };
  }

  /* ---------------- titles, figures, table and notes ---------------- */
  /* section titles: [number, title, one line under it] */
  const heads = (D) => ({
    report: ['01', 'Report card', `The ${D.qName} compared with the same quarter a year earlier.`],
    happened: ['02', 'What happened this quarter', `Written automatically from the filed numbers, in plain words.`],
    charts: ['03', 'Is it improving? The charts', `Hover or tap any chart to see the numbers. Each chart has the words it uses, explained underneath.`],
    lens: ['04', 'The 10-year lens', `What would you need to believe for today’s price to pay off? An educational calculator with the company’s real numbers and your assumptions.`],
    words: ['05', 'Words to know', `Every idea on this page: what it is, why it matters, how it moves the stock around earnings, and what it means for a 10-year owner.`],
  });
  const countLine = (n) => `${n.up} improving · ${n.flat} steady · ${n.down} weakening${n.na ? ` · ${n.na} without data` : ''} (valuation is shown apart)`;
  const SNAPSHOT = 'A snapshot of one report, worked out with simple rules from the filed numbers. It is not a forecast and not a reason to buy or sell.';
  const ONEQ = 'One quarter is a snapshot. Look at the trend across several quarters and years before you decide what it means, and remember the price already reflects what investors expected.';
  const kpis = (D) => [
    ['Share price', usd(D.price), D.priceDate ? 'close ' + dShort(D.priceDate) : 'not available'],
    ['Market cap', money(D.mcap), 'price × shares'],
    ['Revenue, 12 months', money(D.ttm.revenue), 'TTM'],
    ['Net income, 12 months', money(D.ttm.netInc), 'TTM'],
    ['P/E', isN(D.pe) ? X(D.pe) : 'n/a', isN(D.pe) ? 'price ÷ TTM EPS' : isN(D.ttm.eps) && D.ttm.eps <= 0 ? 'no profit, no P/E' : 'not available'],
    ['FCF yield', P(D.fcfYield), isN(D.fcfYield) ? 'TTM free cash ÷ market cap' : 'not available'],
  ];
  const datesLine = (D) => { const lt = D.m.latest || {}, rel = lt.release || null; return `${rel && rel.date ? `<span>Results released <b>${dShort(rel.date)}</b></span>` : ''}${lt.form ? `<span>${esc(lt.form)} filed <b>${dShort(lt.filed)}</b></span>` : ''}<span>Quarter ended <b>${dShort(D.L.end)}</b></span>`; };
  const filingLinks = (D) => {
    const m = D.m, lt = m.latest || {}, rel = lt.release || null, out = [];
    if (lt.url) out.push([esc(lt.url), `${esc(lt.form || 'Filing')} on SEC.gov`]);
    if (rel && rel.url) out.push([esc(rel.url), 'Earnings release (8-K)']);
    if (isN(m.cik)) out.push([`https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&amp;CIK=${String(m.cik).padStart(10, '0')}&amp;type=10-&amp;dateb=&amp;owner=include&amp;count=40`, 'All filings on EDGAR']);
    return out;
  };
  /* chart panels: [kicker, title, how to read it] */
  const PANELS = {
    rev: ['Sales', 'Revenue by quarter', 'The orange bar is the latest quarter; the dashed one is the same quarter a year earlier, the fair comparison.'],
    profit: ['Profit', 'Net income and EPS', 'Green bars are profits, red bars are losses. The row underneath shows the change from a year earlier.'],
    margin: ['Margins', 'How much of each sales dollar is kept', 'Gross, operating and net margin each quarter. Tap the chips to show or hide a line.'],
    fcf: ['Cash', 'Free cash flow', 'Pale bars are operating cash flow; the solid bars inside are what is left after capex (free cash flow).'],
    debt: ['Balance sheet', 'Cash vs debt', 'Blue: cash and investments. Red: debt. The orange line is the difference (net cash above zero, net debt below).'],
    shares: ['Ownership', 'Share count', 'Diluted shares each quarter, in millions. Falling means buybacks; rising means dilution.'],
    annual: ['The long view', 'Ten years, one bar per fiscal year', 'Yearly totals from the annual reports. The dashed bar is the last 12 months.'],
    price: ['The stock', 'Five years of price, with every earnings report', 'Dots mark each report: green if the stock rose around it, red if it fell. Below: the size of each move.'],
  };
  const tableCols = ['Quarter', 'Revenue', 'YoY', 'Gross margin', 'Operating margin', 'Net income', 'EPS (diluted)', 'Op. cash flow', 'Capex', 'Free cash flow', 'Shares'];
  function tableRows(D) {
    const td = (v, f, c2) => [isN(v) ? f(v) : 'n/a', !isN(v) ? 'na' : c2 || ''];
    return D.QL.slice(-12).reverse().map((q) => ({ now: q === D.L, q: `${esc(q.label || q.short)}${q.fq ? ` · ${esc(q.fq)}` : ''}`, c: [
      td(q.rev, money),
      td(q.revY, (v) => F.spct(v, 1), cls(q.revY)),
      td(q.gm, (v) => P(v), q.gm < 0 ? 'dn' : ''),
      td(q.om, (v) => P(v), q.om < 0 ? 'dn' : ''),
      td(q.ni, smoney, q.ni < 0 ? 'dn' : ''),
      td(q.eps, (v) => (q.derived ? '≈' : '') + usd(v), q.eps < 0 ? 'dn' : ''),
      td(q.cfo, smoney),
      td(q.cx, money),
      td(q.fc, smoney, q.fc < 0 ? 'dn' : ''),
      td(q.sh, shares),
    ] }));
  }
  const MORE = [
    ['l-rc-words', 'Earnings words in plain English', 'Every earnings term, with Hoppy’s Coffee Cart and Apple side by side.'],
    ['l-rc-apple-income', 'Apple’s earnings, line by line', 'A real income statement as a waterfall, from revenue to EPS.'],
    ['l-rc-price', 'How earnings move the stock price', 'Price = EPS × P/E, and why guidance matters most.'],
    ['l-rc-apple-call', 'Listen: Apple’s earnings call, explained', 'A plain-words retelling of a real call, with the numbers on screen.'],
  ];
  const LENSNOTE = 'Educational model, not a recommendation. It assumes the per-share number grows at one steady rate, the stock trades at your multiple in year 10, and dividends are a fixed share of it, paid each year and not reinvested. The default growth is the company’s own yearly growth over the annual reports shown (kept between 0% and 15%); the default benchmark of 8% is a placeholder you can change. Real results will differ, sometimes by a lot.';
  /* data notes and sources, as paragraphs */
  function noteLines(D) {
    const m = D.m, notes = Array.isArray(m.notes) ? m.notes.filter((x) => typeof x === 'string') : [], pr = m.price || {};
    return [
      `<p>From the company’s SEC filings (GAAP, as filed). The quarterly report (10-Q) usually appears a few days after the earnings release; analyst estimates and guidance are not included.${D.sample ? ' <b>This result uses made-up sample data.</b>' : ''}</p>`,
      notes.length ? `<ul>${notes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '',
      `<p>Money in US dollars${m.units && m.units.money ? ` (${esc(m.units.money)} in the data)` : ''}. Net cash on this page = cash + short- and long-term investments − short- and long-term debt. Margins, growth rates, TTM sums, the report card and the 10-year lens are worked out on this page from the filed numbers.${pr.source ? ` Prices: ${esc(pr.source)}${pr.lastDate ? `, last close ${dShort(pr.lastDate)}` : ''}.` : ''}</p>`,
      !D.sample && m.latest && m.latest.url ? `<p><a href="${esc(m.latest.url)}" target="_blank" rel="noopener noreferrer">Open the ${esc(m.latest.form || 'filing')} on SEC.gov</a>${m.latest.release && m.latest.release.url ? ` · <a href="${esc(m.latest.release.url)}" target="_blank" rel="noopener noreferrer">the earnings release</a>` : ''}</p>` : '',
      `<p>Education only. Nothing here is investment advice or a prediction; it is not a reason to buy or sell any stock.</p>`,
    ].filter(Boolean);
  }
  
export { derive, verdicts, headline, VL, money, usd, isN, dShort, esc, tw, figures, marginsOn, says, shareReads, happened, lensStart, lensCalc, heads, countLine, SNAPSHOT, ONEQ, kpis, datesLine, filingLinks, PANELS, tableCols, tableRows, MORE, LENSNOTE, noteLines, C, ORDER,
  drawBars, drawLines, drawPrice, drawLens, emptySVG, spark, axMoney, axPct, axUsd, shares, P };
