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
  
export { derive, verdicts, headline, VL, money, usd, isN, dShort };
