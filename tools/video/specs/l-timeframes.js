// 2-min vs 15-min (Reading Charts · lesson 2). Example from the lesson: map on the 15-minute chart (support $42 twice,
// high $43.20), trigger on the 2-minute: buy $42.30, stop $41.85 (risk $0.45) vs $41.40 below the 15-minute candle
// (risk $0.90); target $43.20 is $0.90 away: 2R vs 1R.
const TF = mkPath([[0, 42.6], [.12, 42.9], [.3, 42.25], [.45, 42.5], [.62, 41.9], [.8, 42.7], [.9, 42.55], [1, 42.8]], .07, 7);
const MAP = fromCloses([41.6, 41.9, 42.3, 42.6, 42.4, 42.15, 42.1, 42.5, 42.8, 43.0, 42.7, 42.35, 42.15, 42.6, 42.9, 43.1, 42.95, 42.7, 42.45, 42.25, 42.1], { open: 41.4, wick: .12, seed: 5 });
MAP[6].l = 42.0; MAP[12].l = 42.0; MAP[15].h = 43.2;
const TRG = K4([[42.42, 42.46, 42.3, 42.33], [42.33, 42.36, 42.18, 42.2], [42.2, 42.25, 42.08, 42.12], [42.12, 42.18, 42.04, 42.1], [42.1, 42.12, 41.95, 42.15], [42.15, 42.33, 42.12, 42.3], [42.3, 42.4, 42.26, 42.37]]);
VIDEO({
  id: 'l-timeframes', label: 'Reading Charts · Lesson 2', url: 'firedbunny.com/lessons/2-min-vs-15-min',
  endLine: 'Compare both charts side by side in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Reading Charts · lesson 2', title: ['2-MIN VS ', '15-MIN'], size: 200,
      sub: 'Why traders read a <span style="color:var(--gold)">slow chart</span><br>and a <span style="color:var(--info)">fast chart</span> together',
      beats: ['The same morning of trading can look completely different, depending on the chart you watch.', 'So traders use two: a slow chart for direction, and a fast chart for timing.'] },

    { id: 'split', chap: 'Timeframes', kick: 'The same 15 minutes, two ways',
      beats: ['A timeframe is how much time each candle covers.', 'On a fifteen minute chart, one candle holds fifteen minutes of trading.', 'On a two minute chart, the same fifteen minutes is split into seven or eight smaller candles.'],
      draw(t, c, el) {
        let s = DEFS; const u = pr(t, at(c, 1) + .2, (at(c, 2) + c[2][1] - at(c, 1)) - .4), Y = (p) => 760 - (p - 41.8) * 380;
        const k0 = pr(t, .2, .6);
        s += `<g opacity="${k0}"><rect x="170" y="230" width="560" height="560" rx="24" fill="#131b2c" stroke="${GOLD}" stroke-opacity=".5"/><text x="200" y="285" font-family="Mono" font-size="30" font-weight="600" fill="${GOLD}">15-MIN · 1 candle</text>
          <rect x="860" y="230" width="900" height="560" rx="24" fill="#131b2c" stroke="${INFO}" stroke-opacity=".5"/><text x="890" y="285" font-family="Mono" font-size="30" font-weight="600" fill="${INFO}">2-MIN · 7–8 candles</text></g>`;
        if (u > 0) { s += cndl(450, 110, formed(TF, u), Y, { ww: 8 });
          for (let j = 0; j < 8; j++) { const a = j / 7.5, b = Math.min(1, (j + 1) / 7.5); const k = sliceCandle(TF, a, b, u); if (k) s += cndl(940 + j * 102, 56, k, Y, { ww: 5 }); } }
        const rem = 15 * (1 - u); s += `<text x="450" y="838" text-anchor="middle" font-family="Mono" font-size="28" fill="${MUT}" opacity="${k0}">${u <= 0 ? '15:00' : Math.floor(rem) + ':' + String(Math.floor((rem % 1) * 60)).padStart(2, '0')} left</text>`;
        svgOf(el).innerHTML = s;
      } },

    { id: 'roles', chap: 'Two jobs', type: 'versus', kick: 'Each chart has a job',
      left: { h: '15-min: direction', icon: 'eye', col: GOLD, at: 0, items: ['Filters out noise', 'Shows the trend', 'Marks the levels that matter today'] },
      right: { h: '2-min: timing', icon: 'target', col: INFO, at: 1, items: ['Shows the detail inside each move', 'Times the entry and the retest', 'Places a tight stop'] },
      beats: ['The fifteen minute chart filters out noise. Use it to find the trend, and the levels that matter today.', 'The two minute chart shows the detail inside each move. Use it to time your entry, see the retest happen, and place a tight stop.', 'And when the two disagree, the higher timeframe usually wins.'] },

    { id: 'map', chap: 'Example', type: 'chart', kick: 'Example · map on the 15-minute chart', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      candles: MAP, yr: [41.3, 43.4], ystep: .5, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 4 }, cw: 40,
      levels: [{ p: 42, label: 'SUPPORT $42 · held twice', at: [0, 4.6], col: GOLD, lx: 630, below: true }, { p: 43.2, label: '15-MIN HIGH $43.20', at: 1, col: UP, lx: 1100 }],
      marks: [{ i: 6, label: 'held', col: GOLD, at: [0, 5.4], pos: 'below' }, { i: 12, label: 'held', col: GOLD, at: [0, 6.0], pos: 'below' }, { i: 20, label: '10:15 · $42.10', col: INFO, at: 2, pos: 'below', al: 'r', dx: 20 }],
      beats: ['Here is an example. On the fifteen minute chart, DEMO is making higher highs and higher lows, and forty-two dollars has held as support twice.', 'So your plan is to look for a long, near forty-two.', 'At ten fifteen, price drifts back to forty-two ten. So you switch to the two minute chart.'] },

    { id: 'trigger', chap: 'Trigger', type: 'chart', kick: 'Trigger on the 2-minute chart',
      candles: TRG, yr: [41.3, 43.35], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 4.5, from: 3 }, cw: 70, right: 1180, tradeW: 260,
      levels: [{ p: 43.2, label: 'TARGET · 15-min high $43.20', at: [2, .3], col: UP, lx: 140 }, { p: 41.4, label: '15-min stop $41.40', at: [1, 6], col: MUT, lx: 140, below: true }],
      marks: [{ i: 4, label: 'tests $41.95, closes $42.15', col: GOLD, at: [0, 2.6], pos: 'below' }, { i: 5, label: 'closes $42.30', col: UP, at: [0, 5.6], pos: 'above', until: 1 }],
      trade: { i: 5, entry: 42.3, stop: 41.85, target: 43.2, at: [1, .4], stopAt: [1, 2.5], targetAt: 2 },
      extra: (t, c) => { const k = pr(t, at(c, 3) + .3, .5); return `<g opacity="${k}" transform="translate(140,${300 + 15 * (1 - eo(k))})"><rect width="620" height="150" rx="20" fill="#161f31" stroke="${LINE}"/><text x="30" y="56" font-family="Mono" font-size="28" fill="${UP}">2-min stop: risk $0.45 → 2R</text><text x="30" y="110" font-family="Mono" font-size="28" fill="${MUT}">15-min stop: risk $0.90 → 1R</text></g>`; },
      beats: ['On the two minute chart, a candle tests forty-one ninety-five, then closes back at forty-two fifteen. The next one closes higher, at forty-two thirty.', 'You buy at forty-two thirty, with a stop at forty-one eighty-five, just below the two minute low, instead of forty-one forty, below the fifteen minute candle.', 'Your target stays the fifteen minute high, at forty-three twenty.', 'The tighter stop risks forty-five cents instead of ninety. So the same ninety cent move to the target pays two R, instead of one.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'search', h: 'Hunting for agreement', p: 'Flipping through timeframes until one agrees with the trade you already want.', col: DN, at: 1 },
        { icon: 'down', h: 'Fighting the bigger trend', p: 'Taking a 2-minute signal against a clear 15-minute trend.', col: DN, at: 2 },
        { icon: 'sliders', h: 'New charts every day', p: 'Changing your pair of timeframes daily, so no chart ever becomes familiar.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Flipping through timeframes until one agrees with the trade you already want.', 'Taking a two minute signal against a clear fifteen minute trend.', 'And using a different pair of timeframes every day, so no chart ever becomes familiar.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'MAP ON THE 15, <span style="color:var(--gold)">TRIGGER ON THE 2</span>',
      items: [{ icon: 'eye', h: 'Higher timeframe: direction and key levels', col: GOLD },
        { icon: 'target', h: 'Lower timeframe: entry timing and stop placement', col: INFO },
        { icon: 'scale', h: 'When they disagree, the higher timeframe usually wins', p: 'Pick two timeframes and use the same ones every day.' }],
      beats: ['So, remember. The higher timeframe gives you direction and the key levels.', 'The lower timeframe gives you entry timing and stop placement.', 'When they disagree, the higher timeframe usually wins. So pick two timeframes, and use the same ones every day.'] },
  ],
});
