// SMA vs EMA (Indicators · lesson 1). Example from the lesson: DEMO closes $10, $10, $10, $10, then $12.
// 5-SMA = 52 ÷ 5 = $10.40; EMA weight 2 ÷ 6 = 0.33, EMA = 10 + 2 ÷ 3 = $10.67, $0.27 more. Kept at $12: SMA = 10 + 0.4x
// reaches $12 on the fifth bar; EMA = 12 − 2 × (2/3)^x approaches $12 and never touches it. 10-EMA weight 2 ÷ 11 ≈ 18%.
const MA = genCandles({ n: 46, wp: [[0, 58.5], [8, 56.8], [19, 50.6], [23, 51.2], [45, 58.6]], vol: .55, seed: 12, wick: .45 });
const MAC = MA.map((k) => k.c), S10 = sma(MAC, 10), E10 = ema(MAC, 10);
const argmin = (a) => a.reduce((b, v, i) => (v < a[b] ? i : b), 0);
const LOW = argmin(MA.map((k) => k.l)), TS = argmin(S10), TE = argmin(E10);
VIDEO({
  id: 'l-moving-averages', label: 'Indicators · Lesson 1', url: 'firedbunny.com/lessons/sma-vs-ema',
  endLine: 'Change the period yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Indicators · lesson 1', title: ['SMA VS ', 'EMA'], size: 220,
      sub: 'Two ways to smooth price,<br>and why the EMA <span style="color:var(--gold)">reacts faster</span>',
      beats: ['A moving average smooths price into one line.', 'There are two common kinds. The EMA weights recent prices more, so it turns sooner than the SMA.'] },

    { id: 'smooth', chap: 'Two averages', type: 'chart', kick: 'The same candles, two 10-period averages',
      candles: MA, yr: [49, 60.5], ystep: 2, yfmt: (v) => '$' + v, reveal: { at: [0, .2], dur: 6 }, cw: 20,
      ema: [{ n: 10, sma: true, col: INFO, at: [0, 2], dur: 4, label: 'SMA 10' , dy: 26 }, { n: 10, col: GOLD, at: [1, .4], dur: 4, label: 'EMA 10', dy: -26 }],
      marks: [{ i: LOW, label: 'the bottom', col: MUT, at: [2, .2], pos: 'below' }],
      extra: (t, c, g) => { let s = ''; [[TE, E10, GOLD, 'EMA turns', 2.4, -1], [TS, S10, INFO, 'SMA turns', 4.2, 1]].forEach(([i, v, col, txt, d, up]) => { const k = pr(t, at(c, 2) + d, .5); if (k <= 0) return;
          const lx = g.X(i) + 110, ly = g.Y(v[i]) + (up > 0 ? 150 : 90); s += `<g opacity="${k}"><line x1="${g.X(i)}" y1="${g.Y(v[i])}" x2="${lx}" y2="${ly}" stroke="${col}" stroke-width="2" stroke-dasharray="5 6"/><circle cx="${g.X(i)}" cy="${g.Y(v[i])}" r="${lerp(4, 13, back(k))}" fill="#0b0f19" stroke="${col}" stroke-width="5"/>${tag(lx, ly, `${txt} · ${i - LOW > 0 ? i - LOW + ' bars late' : 'at the low'}`, col, { fs: 22 })}</g>`; });
        return s; },
      beats: ['A simple moving average, the SMA, adds up the last N closing prices, and divides by N. Every close counts the same.', 'An exponential moving average, the EMA, gives the newest closes more weight. It hugs price more closely, which is why many day traders prefer it.', 'Both lag, because both are built from past prices. Here the EMA turns up first, and the SMA turns later.'] },

    { id: 'formula', chap: 'The formulas', type: 'formula', kick: 'How each one is built', label: 'EMA weight on the newest close',
      formula: 'WEIGHT = 2 ÷ (N + 1)', fsize: 120,
      lines: [{ html: '<span style="color:var(--info)">SMA</span>  add the last N closes, divide by N', at: [0, .4] }, { html: '<span style="color:var(--gold)">EMA</span>  move part of the way toward the new close', at: [1, .2] }, { html: 'N = 10  →  2 ÷ 11 ≈ <b style="color:var(--gold)">18%</b> of the gap each period', at: [1, 4.6] }],
      beats: ['The SMA adds the last N closes, and divides by N.', 'The EMA starts from its previous value, and moves part of the way toward the new close. The weight is two divided by N plus one. So a ten period EMA moves about eighteen percent of the gap each period.', 'Older prices never drop out of an EMA completely. They just matter less and less.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · same data, two averages · DEMO is a made-up stock', label: 'Five closes',
      formula: '$10 · $10 · $10 · $10 · <span style="color:var(--gold)">$12</span>', fsize: 110,
      lines: [{ html: '<span style="color:var(--info)">SMA 5</span>  (10 + 10 + 10 + 10 + 12) ÷ 5 = <b>$10.40</b>', at: [1, .2] }, { html: '<span style="color:var(--gold)">EMA 5</span>  weight 2 ÷ (5 + 1) = 0.33', at: [2, .2] }, { html: '<span style="color:var(--gold)">EMA 5</span>  10 + 0.33 × (12 − 10) = <b>$10.67</b>', at: [2, 3] }],
      big: { html: 'EMA REACTS $0.27 MORE', col: GOLD, at: 3 }, bsize: 90,
      beats: ['Here is an example. DEMO closes at ten dollars, four times in a row. Then it jumps to twelve.', 'A five period SMA adds the last five closes, and divides by five. That makes ten dollars forty.', 'A five period EMA gives the newest close a weight of two divided by six, or about a third. It moves from ten dollars to ten sixty-seven.', 'The EMA reacted twenty-seven cents more to the new price, so it turns sooner.'] },

    { id: 'catch', chap: 'Example', type: 'line', kick: 'If DEMO keeps closing at $12',
      x: [0, 10], y: [9.8, 12.3], xt: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], yt: [10, 11, 12], yfmt: (v) => '$' + v, xl: 'BARS AFTER THE JUMP →',
      series: [{ f: () => 12, col: '#3a4766', w: 3, dash: true, at: 0, dur: 1 }, { f: (x) => (x < 5 ? 10 + .4 * x : 12), col: INFO, at: [0, .4], dur: 3, label: () => 'SMA', ly: -28 }, { f: (x) => 12 - 2 * Math.pow(2 / 3, x), col: GOLD, at: [1, .2], dur: 3, label: () => 'EMA', ly: 28 }],
      marks: [{ s: 1, x: 5, label: 'SMA reaches $12', col: INFO, at: [0, 3.2], dy: 50 }, { s: 2, x: 1, label: '$10.67', col: GOLD, at: [1, .6], dy: -46 }],
      beats: ['If DEMO keeps closing at twelve, the SMA reaches twelve after five bars.', 'The EMA gets close faster, but never quite touches it. So: use the EMA when you want speed, and the SMA when you want fewer false turns.'] },

    { id: 'length', chap: 'Lag and length', type: 'versus', kick: 'The period changes the trade-off',
      left: { h: 'Short period', icon: 'bolt', col: GOLD, at: 0, items: ['Lags less', 'Flips back and forth in chop', 'More false signals'] },
      right: { h: 'Long period', icon: 'hourglass', col: INFO, at: 1, items: ['Smoother, slower to turn', 'Fewer false signals', 'Shows the big trend'] },
      beats: ['A shorter period lags less, but flips back and forth more when the market is choppy, and gives more false signals.', 'A long period is slow, but it shows the big trend.'] },

    { id: 'popular', chap: 'The averages everyone watches', type: 'cards', head: 'THE ONES <span style="color:var(--gold)">EVERYONE WATCHES</span>',
      cards: [{ icon: 'eye', h: '200-day', p: 'The most widely watched long-term trend line.', col: GOLD, at: [0, .2] },
        { icon: 'sliders', h: '50-day', p: 'The usual medium-term trend line.', col: INFO, at: [0, 2.6] },
        { icon: 'up', h: 'Golden cross', p: 'A shorter average crosses above a longer one. Below is a death cross.', col: UP, at: [1, .2] },
        { icon: 'layers', h: 'Zones, not prices', p: 'Widely watched averages can act as support or resistance.', col: VIOLET, at: [2, .2] }], perRow: 4, height: 420,
      beats: ['Two averages almost everyone watches: the two hundred day, for the long-term trend, and the fifty day, for the medium term.', 'When a shorter average crosses above a longer one, it is called a golden cross. Below, a death cross. Crossovers confirm a trend late, and give false signals in sideways markets.', 'Because so many traders watch these averages, they can act as support in an uptrend, and resistance in a downtrend: as zones, not exact prices.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'eye', h: 'Expecting a prediction', p: 'An average can only confirm a turn after it starts.', col: DN, at: 1 },
        { icon: 'bolt', h: 'Trading every cross', p: 'A very short period gives many false signals in chop.', col: DN, at: 2 },
        { icon: 'search', h: 'Mixing them up', p: 'Check whether your chart shows an SMA or an EMA.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Expecting a moving average to predict a turn. It can only confirm one after it starts.', 'Using a very short period and trading every cross, which gives many false signals in choppy markets.', 'And mixing SMA and EMA, without checking which one your chart is showing.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SMOOTH, <span style="color:var(--gold)">THEN READ</span>',
      items: [{ icon: 'clock', h: 'Both averages lag. The EMA lags less.', col: GOLD },
        { icon: 'bolt', h: 'Short periods react fast and give more false signals', p: 'Long periods are slow but show the big trend.', col: INFO },
        { icon: 'eye', h: 'Use averages to read the trend, not to predict turns', col: UP }],
      beats: ['So, remember. Both averages lag. The EMA lags less.', 'Short periods react fast, and give more false signals. Long periods are slow, but show the big trend.', 'And use averages to read the trend, not to predict turns.'] },
  ],
});
