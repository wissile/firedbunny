// RSI (Indicators · lesson 4). Example from the lesson, with a daily series built to match it (Wilder RSI 14, checked):
// $20 → $24 in eight days, RSI 77.9 (≈ 78); the next six days RSI 73.7–81.1 (between 70 and 82) while price climbs to $26;
// new high $26.40 with RSI 66.1, below the earlier 81.1: a bearish divergence. Stop tightened to $25.60. A short at $24 with
// price at $26 is down $2 a share.
const rsiOf = (c, n = 14) => { const out = c.map(() => null); let g = 0, l = 0; for (let i = 1; i <= n; i++) { const d = c[i] - c[i - 1]; g += Math.max(d, 0); l += Math.max(-d, 0); } g /= n; l /= n; out[n] = 100 - 100 / (1 + g / (l || 1e-9));
  for (let i = n + 1; i < c.length; i++) { const d = c[i] - c[i - 1]; g = (g * (n - 1) + Math.max(d, 0)) / n; l = (l * (n - 1) + Math.max(-d, 0)) / n; out[i] = 100 - 100 / (1 + g / (l || 1e-9)); } return out; };
// the RSI pane under a chart: y 690 (100) to 830 (0)
const pane = (t, c, g, R, o = {}) => { const top = 690, bot = 830, PY = (v) => bot - v / 100 * (bot - top); const k = pr(t, at(c, o.at || 0), .5); if (k <= 0) return '';
  let s = `<g opacity="${k}"><rect x="${g.L - 20}" y="${top}" width="${g.R - g.L + 30}" height="${bot - top}" fill="#0f1626" rx="8"/>`;
  const kz = pr(t, at(c, o.zones == null ? 0 : o.zones), .5);
  s += `<rect x="${g.L - 20}" y="${top}" width="${g.R - g.L + 30}" height="${PY(70) - top}" fill="${DN}" opacity="${.12 * kz}"/><rect x="${g.L - 20}" y="${PY(30)}" width="${g.R - g.L + 30}" height="${bot - PY(30)}" fill="${UP}" opacity="${.12 * kz}"/>`;
  [70, 30].forEach((v) => { s += `<line x1="${g.L - 20}" x2="${g.R + 10}" y1="${PY(v)}" y2="${PY(v)}" stroke="${MUT}" stroke-dasharray="6 8" opacity=".7"/><text x="${o.axisX || 1660}" y="${PY(v) + 8}" text-anchor="end" font-family="Mono" font-size="22" fill="${MUT}">${v}</text>`; });
  s += `<text x="${g.L - 10}" y="${top + 26}" font-size="20" font-weight="600" letter-spacing="2" fill="${MUT}">RSI 14</text>`;
  if (kz > 0) s += `<text x="${g.L + 90}" y="${top + 26}" font-size="18" font-weight="600" letter-spacing="2" fill="${DN}" opacity="${kz}">OVERBOUGHT</text><text x="${g.L + 90}" y="${bot - 10}" font-size="18" font-weight="600" letter-spacing="2" fill="${UP}" opacity="${kz}">OVERSOLD</text>`;
  const m = Math.min(R.length, Math.floor(g.rv)); const pts = []; for (let i = 0; i < m; i++) if (R[i] != null) pts.push(`${g.X(i).toFixed(1)},${PY(R[i]).toFixed(1)}`);
  if (pts.length > 1) s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linejoin="round"/>`;
  return s + '</g>' + (o.more ? o.more(PY) : ''); };

const GK = genCandles({ n: 64, wp: [[0, 50], [12, 57], [20, 54], [30, 47], [38, 45.5], [46, 49], [56, 55], [63, 53]], vol: .5, seed: 44, wick: .4 });
const GR = rsiOf(GK.map((k) => k.c));

const XC = [20.3, 20.1, 20.4, 20.2, 19.9, 20.1, 20.3, 20.0, 19.8, 20.1, 20.2, 19.9, 20.0, 20.2, 19.9, 20.1, 20.0, 19.8, 20.1, 20.0,
  20.6, 21.2, 20.7, 21.6, 22.2, 22.9, 23.3, 24.0, 23.7, 24.4, 24.2, 25.0, 25.4, 26.0, 25.2, 24.6, 25.3, 24.9, 25.6, 25.2, 25.9, 25.5, 26.1, 25.6, 26.4];
const XR = rsiOf(XC), XE = ema(XC, 48), W = 8;
const XK = fromCloses(XC.slice(W), { open: 20.2, wick: .12, seed: 19 });
const XRs = XR.slice(W), XEs = XE.slice(W), d8 = 27 - W, d14 = 33 - W, dH = 44 - W;
VIDEO({
  id: 'l-rsi', label: 'Indicators · Lesson 4', url: 'firedbunny.com/lessons/rsi',
  endLine: 'Change the period and the lines in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Indicators · lesson 4', title: ['R', 'SI'], size: 260,
      sub: 'A 0 to 100 gauge of<br>how <span style="color:var(--gold)">stretched</span> a move is',
      beats: ['RSI compares recent gains with recent losses, on a scale from zero to a hundred.', 'High means the move is stretched up. Low means it is stretched down.'] },

    { id: 'gauge', chap: 'The gauge', type: 'chart', kick: 'Price on top, RSI below', pane: true,
      candles: GK, yr: [44, 58.5], ystep: 2, yfmt: (v) => '$' + v, reveal: { at: [0, .3], dur: 7 }, cw: 14,
      extra: (t, c, g) => pane(t, c, g, GR, { at: [0, .1], zones: 1, more: (PY) => { let s = ''; const hi = GR.reduce((b, v, i) => (v != null && v > (GR[b] || 0) ? i : b), 14), lo = GR.reduce((b, v, i) => (v != null && v < (GR[b] == null ? 999 : GR[b]) ? i : b), 14);
        [[hi, 'mostly up closes', DN, -28], [lo, 'mostly down closes', UP, 30]].forEach(([i, txt, col, dy]) => { const k = pr(t, at(c, 1) + (dy < 0 ? .6 : 2.2), .5); if (k > 0 && g.rv > i) s += tag(g.X(i), PY(GR[i]) + dy, `${txt} · ${Math.round(GR[i])}`, col, { fs: 20, al: 'c', op: k }); }); return s; } }),
      beats: ['RSI, the relative strength index, looks at the last fourteen candles by default. If most of them closed up, RSI is high. If most closed down, it is low.', 'Above seventy is called overbought, and below thirty is called oversold.', 'Those words sound like signals, but they only mean the move is stretched.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · overbought is not a sell signal · daily chart', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.', pane: true,
      candles: XK, yr: [19.3, 27.8], ystep: 1, yfmt: (v) => '$' + v, cw: 20, right: 1400,
      reveal: { from: d8 - 7, steps: [{ at: [0, .2], dur: 3, to: d8 + 1 }, { at: [2, .2], dur: 3, to: d14 + 1 }, { at: [3, .2], dur: 3 }] },
      ema: [{ n: 48, vals: XEs, col: INFO, at: [1, 2.6], dur: 1.6, label: '48 EMA', dy: 28 }],
      marks: [{ i: d8, label: '$24 · RSI 78', col: GOLD, at: [0, 3], pos: 'above', until: [2, .2] }, { i: d14, label: '$26.00', col: UP, at: [2, 3], pos: 'above', al: 'r', dx: 20 }, { i: dH, label: 'new high $26.40', col: UP, at: [3, 2.6], pos: 'above', al: 'r', dx: 20 }],
      extra: (t, c, g) => { let s = pane(t, c, g, XRs, { at: 0, more: (PY) => { let m = '';
          const k1 = pr(t, at(c, 2) + 1.2, .5); if (k1 > 0 && g.rv > d14) m += tag(g.X(d8 + 3), 708, 'stays 70 to 82 for six days', DN, { fs: 20, al: 'c', op: k1 * (1 - pr(t, at(c, 3), .4)) });
          const k2 = pr(t, at(c, 3) + 3.2, .6); if (k2 > 0) { m += `<line x1="${g.X(d14)}" y1="${PY(XRs[d14])}" x2="${g.X(d14) + (g.X(dH) - g.X(d14)) * eo(k2)}" y2="${PY(XRs[d14] + (XRs[dH] - XRs[d14]) * eo(k2))}" stroke="${DN}" stroke-width="4"/>`;
            m += tag(g.X(dH) - 20, PY(XRs[dH]) + 4, `RSI only ${Math.round(XRs[dH])}`, DN, { fs: 20, al: 'r', op: pr(t, at(c, 3) + 3.8, .4) }); }
          return m; } });
        const k3 = pr(t, at(c, 3) + 3.2, .6); if (k3 > 0) s += `<line x1="${g.X(d14)}" y1="${g.Y(XK[d14].h) - 8}" x2="${g.X(d14) + (g.X(dH) - g.X(d14)) * eo(k3)}" y2="${g.Y(XK[d14].h + (XK[dH].h - XK[d14].h) * eo(k3)) - 8}" stroke="${UP}" stroke-width="4"/>`;
        const k4 = pr(t, at(c, 4) + .3, .5); if (k4 > 0) s += `<g opacity="${k4}"><line x1="${g.X(dH - 6)}" x2="${g.X(dH) + 20}" y1="${g.Y(25.6)}" y2="${g.Y(25.6)}" stroke="${DN}" stroke-width="3" stroke-dasharray="10 8"/>${tag(g.X(dH) + 34, g.Y(25.6), 'STOP $25.60', DN, { fs: 22, mono: true })}</g>`;
        const k5 = pr(t, at(c, 4) + 4, .5); if (k5 > 0) s += `<g opacity="${k5}" transform="translate(150,${300 + 12 * (1 - eo(k5))})"><rect width="560" height="100" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">short at $24, price at $26</text><text x="24" y="86" font-family="Bebas" font-size="42" fill="${DN}">−$2 A SHARE</text></g>`;
        return s; },
      beats: ['Here is an example. DEMO rallies from twenty dollars to twenty-four in eight days, and RSI fourteen reads seventy-eight.', 'You feel like shorting, because RSI is above seventy. First, you check the trend: higher highs, and price above the forty-eight EMA.', 'RSI stays between seventy and eighty-two for six more days, while price climbs to twenty-six.', 'Then price makes a new high at twenty-six forty, but RSI only reaches sixty-six, lower than before. That is called a divergence, and it is a warning.', 'So you tighten the stop on your long to twenty-five sixty, instead of shorting. Shorting at seventy-eight would have cost two dollars a share.'] },

    { id: 'use', chap: 'What it is for', type: 'versus', kick: 'Use RSI to manage a trade, not to call tops',
      left: { h: 'Good for', icon: 'check', col: UP, at: 0, items: ['Spotting a stretched move', 'Not chasing a late entry', 'Tightening a stop on a divergence'] },
      right: { h: 'Not for', icon: 'x', col: DN, at: 1, items: ['Calling the top', 'Saying a trend is over', 'Betting against a strong trend'] },
      beats: ['In a strong trend, RSI can stay above seventy for a long time while price keeps climbing. Use it to avoid chasing.', 'Not to call tops. Selling just because RSI is high is a classic beginner mistake. And a divergence is a reason to tighten a stop, not to bet against the trend.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'down', h: 'Shorting at 70', p: 'The moment RSI crosses 70 in a strong uptrend.', col: DN, at: 1 },
        { icon: 'up', h: 'Buying every 30', p: 'In a stock that keeps falling.', col: DN, at: 2 },
        { icon: 'sliders', h: 'A shorter period', p: 'More signals, mostly more noise.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Shorting the moment RSI crosses seventy in a strong uptrend.', 'Buying every reading under thirty, in a stock that keeps falling.', 'And shortening the period to get more signals, which mostly adds noise.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'STRETCHED, <span style="color:var(--gold)">NOT FINISHED</span>',
      items: [{ icon: 'sliders', h: 'RSI runs from 0 to 100. 14 periods is the default.', p: 'A shorter period makes it jumpier.', col: GOLD },
        { icon: 'scale', h: 'Above 70 = stretched up. Below 30 = stretched down.', col: INFO },
        { icon: 'up', h: 'Strong trends can stay overbought for a long time', col: UP }],
      beats: ['So, remember. RSI runs from zero to a hundred, and fourteen periods is the default. A shorter period makes it jumpier.', 'Above seventy means stretched up. Below thirty means stretched down.', 'And strong trends can stay overbought for a long time.'] },
  ],
});
