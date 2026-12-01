// VWAP (Indicators · lesson 3). Table from the lesson: typical prices $40.00, $40.60, $40.30 on 100,000, 50,000 and 150,000
// shares: running VWAP $40.00, $40.20 (6,030,000 ÷ 150,000), $40.25 (12,075,000 ÷ 300,000).
// Example: opens $40, climbs to $41.20 by about 10:30 with every close above VWAP; VWAP is $40.59 (≈ $40.60) when price
// pulls back to $40.65 on light volume; a 2-minute candle wicks to $40.58 and closes $40.80; buy $40.80, stop $40.45,
// target $41.20: risk $0.35, reward $0.40, a bit over 1R. Reclaim chart: first close back above VWAP is computed below.
const VWOF = (K) => { let pv = 0, vv = 0; return K.map((k) => { pv += (k.h + k.l + k.c) / 3 * k.v; vv += k.v; return pv / vv; }); };
const rows = (path, vols, open, w = .05) => path.map((c, i) => { const o = i ? path[i - 1] : open; return [o, Math.max(o, c) + w, Math.min(o, c) - w, c, vols[i]]; });

const RP = [30.1, 30.25, 30.18, 29.98, 29.85, 29.8, 29.88, 29.95, 30.12, 30.22, 30.35, 30.3, 30.45, 30.6, 30.55, 30.72, 30.85, 30.8, 30.92, 30.86, 30.7, 30.55, 30.4, 30.28, 30.12, 30.0, 29.95];
const RK = K4(rows(RP, RP.map((c, i) => (i < 3 ? 2.2 : i < 8 ? 1.4 : i === 8 ? 2 : 1.1)), 30));
const RV = VWOF(RK); const above = RK.map((k, i) => k.c > RV[i]);
const iRec = above.findIndex((a, i) => i > 3 && a && !above[i - 1]);
const iLose = above.findIndex((a, i) => i > iRec + 3 && !a && above[i - 1]);

const EP = [40.08, 40.18, 40.12, 40.25, 40.33, 40.28, 40.4, 40.47, 40.42, 40.52, 40.6, 40.56, 40.66, 40.72, 40.68, 40.78, 40.85, 40.8, 40.9, 40.96, 40.92, 41.0, 41.06, 41.02, 41.1, 41.15, 41.12, 41.2, 41.05, 40.92, 40.8, 40.7, 40.8, 40.9];
const ER = rows(EP, EP.map((c, i) => (i >= 28 && i <= 31 ? .5 : Math.max(.8, 2.6 - .06 * i))), 40, .04);
ER[31][2] = 40.65; ER[32] = [40.7, 40.84, 40.58, 40.8, 1.1];
const EK = K4(ER), EV = VWOF(EK);

VIDEO({
  id: 'l-vwap', label: 'Indicators · Lesson 3', url: 'firedbunny.com/lessons/vwap',
  endLine: 'Watch VWAP build candle by candle in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Indicators · lesson 3', title: ['VW', 'AP'], size: 260,
      sub: 'Today\'s average price,<br>weighted by <span style="color:var(--gold)">volume</span>',
      beats: ['VWAP is the average price everyone paid today, weighted by volume.', 'Above it, buyers are in control. Below it, sellers are.'] },

    { id: 'calc', chap: 'How it is calculated', kick: 'Volume-weighted average price, candle by candle',
      beats: ['For each candle, take its typical price: the average of the high, the low and the close. Multiply it by the candle\'s volume.', 'Keep running totals. VWAP is the sum of price times volume, divided by all the volume so far.', 'Candle two was higher, but quiet, so it pulled VWAP up only a little, to forty twenty. Candle three was busy, so it weighs more.', 'VWAP starts fresh at every open.'],
      draw(t, c, el) {
        const R = [['1', '$40.00', '100,000', '$4,000,000', '$40.00'], ['2', '$40.60', '50,000', '$2,030,000', '$40.20'], ['3', '$40.30', '150,000', '$6,045,000', '$40.25']];
        const cell = (v, i, hd) => `<div style="flex:${i === 0 ? .6 : 1};text-align:${i === 0 ? 'left' : 'right'};${hd ? 'font:600 22px/1.2 Plex;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)' : `font:500 38px/1 Mono;color:${i === 4 ? 'var(--gold)' : 'var(--text)'}`}">${v}</div>`;
        const h = once(el, `${kickHtml('Volume-weighted average price, candle by candle')}<div class="abs card" style="left:150px;top:250px;width:1620px;padding:34px 50px">
          <div style="display:flex;gap:30px;padding-bottom:20px;border-bottom:2px solid #24304a">${['Candle', 'Typical price', 'Volume', 'Price × volume', 'VWAP so far'].map((v, i) => cell(v, i, 1)).join('')}</div>
          ${R.map((r) => `<div class="tr" style="display:flex;gap:30px;padding:24px 0;border-bottom:1px solid #1c2537">${r.map((v, i) => cell(v, i)).join('')}</div>`).join('')}
          <div class="fm" style="margin-top:26px;font:500 30px/1.4 Mono;color:var(--text)">VWAP = Σ(typical price × volume) ÷ Σ(volume)</div></div>
          <div class="abs tag2" style="left:150px;top:770px;font:500 30px/1.4 Plex;color:var(--text)">Candle 2: higher but <b style="color:var(--info)">quiet</b> · Candle 3: <b style="color:var(--gold)">busy</b>, so it weighs more</div>`);
        const tr = h.querySelectorAll('.tr'); [[0, .4], [1, .6], [1, 3.2], [1, 5.4]].slice(0, 3).forEach((a, i) => show(tr[i], pr(t, at(c, i === 0 ? [0, .6] : i === 1 ? [1, .8] : [1, 3.6]), .5), 16));
        show(h.querySelector('.fm'), pr(t, at(c, [1, .2]), .5), 12); show(h.querySelector('.tag2'), pr(t, at(c, [2, .2]), .5), 16);
        const kr = pr(t, at(c, 3) + .2, .5); const s = `<g opacity="${kr}">${tag(1770, 820, '↺ RESETS AT 9:30 EVERY MORNING', GOLD, { fs: 26, al: 'r' })}</g>`; svgOf(el).innerHTML = s;
      } },

    { id: 'line', chap: 'A line in the sand', type: 'chart', kick: 'An intraday chart with VWAP', volume: { at: 0 },
      candles: RK, yr: [29.5, 31.1], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 5 }, cw: 30, vwap: { at: [0, .6], dur: 5, col: VIOLET, dy: -28 },
      extra: (t, c, g) => tag(g.X(14), g.Y(31.0), 'above VWAP · buyers in control', UP, { fs: 22, al: 'c', op: pr(t, at(c, 1) + .2, .5) }) + tag(g.X(5), g.Y(29.58), 'below VWAP · sellers in control', DN, { fs: 22, al: 'c', op: pr(t, at(c, 1) + 1.6, .5) }),
      beats: ['On a chart, VWAP is one line that builds through the day. Busy, high-volume candles move it more than quiet ones.', 'Big funds use VWAP to judge whether they bought at a good price. Day traders use it as a line in the sand: favor longs above it, and shorts below it.'] },

    { id: 'reclaim', chap: 'Reclaim and loss', type: 'chart', kick: 'Two moments traders watch', volume: { at: 0 },
      candles: RK, yr: [29.6, 31.1], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), cw: 30, vwap: { at: 0, dur: .01, col: VIOLET, dy: -28 },
      dim: { at: [0, 0], keep: [iRec - 1, iRec] }, marks: [{ i: iRec, label: 'reclaim: closes back above', col: UP, at: [0, 1], pos: 'above' }, { i: iLose, label: 'loses VWAP after a run', col: DN, at: [1, .6], pos: 'above', al: 'r', dx: 20 }],
      beats: ['A reclaim, when price drops below VWAP and then closes back above it, is a common long setup.', 'Losing VWAP after a strong run is a warning sign.', 'These are FiredBunny\'s rules of thumb for day trading, not facts. Test them in the trade replay before using real money.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · buying the VWAP pullback on a 2-minute chart', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.', volume: { at: 0 },
      candles: EK, yr: [39.8, 41.4], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), cw: 22, right: 1260, tradeW: 120,
      reveal: { from: 1, steps: [{ at: [0, .2], dur: 4, to: 28 }, { at: [1, .4], dur: 2, to: 32 }, { at: [2, .2], dur: .8, to: 33 }] }, vwap: { at: [0, .2], dur: 4, col: VIOLET, li: 6, dy: 40 },
      levels: [{ p: 41.2, label: 'MORNING HIGH $41.20', col: UP, at: [0, 3.4], lx: 140 }],
      marks: [{ i: 31, label: 'pullback to $40.65', col: INFO, at: [1, 2.4], pos: 'below', al: 'r', dx: 20 }, { i: 32, label: 'wicks $40.58, closes $40.80', col: GOLD, at: [2, 1.2], pos: 'below', al: 'r', dx: 20, until: [3, .2] }],
      trade: { i: 32, entry: 40.8, stop: 40.45, target: 41.2, at: [3, .2], stopAt: [3, 1.4], targetAt: [4, .2] },
      extra: (t, c, g) => { const k1 = pr(t, at(c, 1) + .2, .5) * (1 - pr(t, at(c, 3), .4)); let s = k1 > 0 ? tag(g.X(20), g.Y(EV[20]) + 44, 'VWAP NOW $40.60', VIOLET, { fs: 22, op: k1, al: 'c' }) : '';
        const kr = pr(t, at(c, 5) + .2, .5); if (kr > 0) s += `<g opacity="${kr}" transform="translate(560,${g.Y(40.3) + 12 * (1 - eo(kr))})"><rect width="520" height="100" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">risk $0.35 · reward $0.40</text><text x="24" y="86" font-family="Bebas" font-size="42" fill="${GOLD}">≈ 1.1R</text></g>`;
        return s; },
      beats: ['Here is an example. DEMO opens at forty dollars, and climbs to forty-one twenty by ten thirty, staying above VWAP the whole time.', 'VWAP is now forty sixty. Price pulls back to forty sixty-five, on light volume.', 'A two minute candle wicks to forty fifty-eight, and closes at forty eighty, back above VWAP.', 'You buy at forty eighty, with a stop at forty forty-five, below VWAP and the wick.', 'Your first target is the morning high, at forty-one twenty.', 'You risk thirty five cents to make forty, a bit over one R, with room for more if the trend holds.'] },

    { id: 'limits', chap: 'Its limits', type: 'cards', head: 'WHAT VWAP <span style="color:var(--gold)">CAN\'T</span> DO',
      cards: [{ icon: 'clock', h: 'Intraday only', p: 'Standard VWAP resets every session. It is not for daily charts.', col: INFO, at: [0, .2] },
        { icon: 'hourglass', h: 'Slower by afternoon', p: 'Each new candle is a smaller share of the total, so it lags more.', col: INFO, at: [1, .2] },
        { icon: 'eye', h: 'No long-term trend', p: 'Pair it with the EMA stack for the bigger picture.', col: INFO, at: [2, .2] }],
      beats: ['VWAP is an intraday tool. The standard version resets every session.', 'It lags more as the day goes on, because each new candle is a smaller share of the total. Early in the session, it rests on few candles and can jump.', 'And it says nothing about the long-term trend, so pair it with the EMA stack.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'cal', h: 'Yesterday\'s VWAP', p: 'VWAP resets at every open.', col: DN, at: 1 },
        { icon: 'sliders', h: 'Every touch on a choppy day', p: 'Price keeps crossing back and forth.', col: DN, at: 2 },
        { icon: 'clock', h: 'Late-day crosses', p: 'By the afternoon VWAP barely moves.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Using a VWAP carried over from yesterday. VWAP resets at every open.', 'Buying every touch of VWAP on a choppy day, when price keeps crossing back and forth.', 'And giving late-day VWAP crosses too much weight. By the afternoon, VWAP barely moves.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TODAY\'S <span style="color:var(--gold)">FAIR PRICE</span>',
      items: [{ icon: 'clock', h: 'VWAP resets at every open', p: 'Busy, high-volume candles count more than quiet ones.', col: GOLD },
        { icon: 'scale', h: 'Above VWAP: buyers in control. Below: sellers.', col: UP },
        { icon: 'target', h: 'Price often pulls back to VWAP and reacts there', col: VIOLET }],
      beats: ['So, remember. VWAP resets at every open, and busy, high-volume candles count more than quiet ones.', 'Above VWAP, buyers are in control. Below it, sellers are.', 'And price often pulls back to VWAP, and reacts there.'] },
  ],
});
