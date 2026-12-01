// 13, 48 & 200 EMA (Indicators · lesson 2). Example from the lesson: 15-minute chart, DEMO at $64 with the 13 EMA $63.50,
// 48 EMA $62.80, 200 EMA $60.10 (the series below gives 63.52 / 62.77 / 60.13 at that bar); pullback to $63.45, close
// $63.70, buy, stop $62.70; trail under the 13; the 13 crosses below the 48 sixty bars (about two sessions) later at a close
// of $66.10 (checked: first cross after entry is that bar). Risk $1.00, reward $2.40 = 2.4R.
const tail = (a, k) => a.slice(a.length - k);
const RL = genCandles({ n: 300, wp: [[0, 52], [90, 49], [160, 50.5], [215, 47.5], [240, 48.6], [299, 57.5]], vol: .45, seed: 31, wick: .35 });
const RLC = RL.map((k) => k.c), RW = 80;
const RE = [13, 48, 200].map((n) => tail(ema(RLC, n), RW));

const N = 320, ST = [];
for (let i = 0; i < N; i++) { const j = i - (N - 10); ST.push((j < 0 ? 64 - .78 + .036 * j : 64 - .78 + .078 * j) + .06 * Math.sin(i * 1.7) + .04 * Math.sin(i * 3.1)); }
ST[N - 1] = 64; ST.push(63.85, 63.52, 63.7);
{ let p = 63.7; for (let i = 0; i < 18; i++) ST.push(+(p += .2 + .09 * Math.sin(i * 1.3)).toFixed(2)); for (let i = 0; i < 12; i++) ST.push(+(p += .11 * Math.sin(i * 1.4)).toFixed(2)); for (let i = 0; i < 30; i++) ST.push(+(p -= .05 + .05 * Math.sin(i * 1.9)).toFixed(2)); }
const EN = N + 2, EX = EN + 60; ST[EX - 1] = +(ST[EX - 1] - .2).toFixed(2); ST[EX] = 66.1; ST.length = EX + 1; ST.push(65.95, 65.8, 65.9);
const W0 = N - 14, SW = ST.slice(W0), SK = fromCloses(SW, { open: SW[0] - .05, wick: .07, seed: 7 });
const i64 = N - 1 - W0, iPull = N + 1 - W0, iEn = EN - W0, iEx = EX - W0;
SK[iPull].l = 63.45;
const SE = [13, 48, 200].map((n) => ema(ST, n).slice(W0));
const STK = [{ n: 13, col: GOLD }, { n: 48, col: INFO }, { n: 200, col: VIOLET }];
VIDEO({
  id: 'l-ema-stack', label: 'Indicators · Lesson 2', url: 'firedbunny.com/lessons/13-48-and-200-ema',
  endLine: 'Scrub through the stack in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Indicators · lesson 2', title: ['13, 48 ', '& 200 EMA'], size: 190,
      sub: 'Three averages for the <span style="color:var(--gold)">fast</span>,<br>the medium and the <span style="color:var(--violet)">big</span> trend',
      beats: ['Three moving averages on one chart: one for the fast trend, one for the medium, and one for the big trend.', 'When the thirteen EMA is above the forty-eight, and the forty-eight is above the two hundred, all three trends agree on up.'] },

    { id: 'roles', chap: 'Three jobs', type: 'chart', kick: 'One chart, three trends',
      candles: tail(RL, RW), yr: [45.5, 58.5], ystep: 2, yfmt: (v) => '$' + v, reveal: { at: [0, .2], dur: 3 }, cw: 12,
      ema: [{ ...STK[0], vals: RE[0], at: [0, 2.2], label: '13 · momentum', dy: -30 }, { ...STK[1], vals: RE[1], at: [1, .3], label: '48 · medium trend', dy: 4 }, { ...STK[2], vals: RE[2], at: [2, .3], label: '200 · big trend', dy: 30 }],
      beats: ['The thirteen EMA tracks fast momentum, and makes a handy trailing stop.', 'The forty-eight EMA shows the medium trend. It behaves almost exactly like the popular fifty.', 'And the two hundred is the big trend that nearly everyone watches. There is nothing magic about these numbers. What matters is using the same three every day.'] },

    { id: 'stack', chap: 'Reading the stack', type: 'cards', head: 'READ THE <span style="color:var(--gold)">STACK</span>',
      cards: [{ icon: 'up', h: 'Stacked up', p: '13 above 48 above 200. Clean uptrend: look for longs on pullbacks to the 13 or 48.', col: UP, at: [0, 0.2] },
        { icon: 'down', h: 'Stacked down', p: '13 below 48 below 200. Clean downtrend: look for shorts on rallies to the 13 or 48.', col: DN, at: [1, 0.2] },
        { icon: 'sliders', h: 'Mixed', p: 'The trend is changing or choppy. Wait, or trade smaller.', col: GOLD, at: [2, 0.2] }],
      beats: ['Stacked up means thirteen above forty-eight above two hundred: the cleanest uptrend. A common plan is to look for longs on pullbacks to the thirteen or the forty-eight.', 'Stacked down is the mirror image. Look for shorts on rallies to the thirteen or the forty-eight.', 'Anything else is mixed. The trend is changing or choppy, so wait, or trade smaller.', 'The space between the lines matters too. Lines fanning apart show a strengthening trend. Lines squeezing together show it losing steam.', 'These are FiredBunny\'s rules of thumb for day trading, not facts. Test them in the trade replay before using real money.'] },

    { id: 'filter', chap: 'The 200 as a filter', type: 'versus', kick: 'Which side of the 200 EMA?',
      left: { h: 'Above the 200', icon: 'up', col: UP, at: 0, items: ['The big picture is bullish', 'Many traders take only longs'] },
      right: { h: 'Below the 200', icon: 'down', col: DN, at: [0, 3.5], items: ['The big picture is bearish', 'Many traders take only shorts'] },
      beats: ['Price above the two hundred EMA keeps the big picture bullish. Many traders only take longs above it, and only take shorts below it.', 'It is a filter, not a buy signal. It tells you the long-term trend is up, and nothing more.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · trading with the stack on a 15-minute chart', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      candles: SK, yr: [59.6, 68.1], ystep: 1, yfmt: (v) => '$' + v, cw: 11, reveal: { from: i64 - 6, steps: [{ at: [0, .2], dur: 1.5, to: i64 + 1 }, { at: [1, .2], dur: 2, to: iPull + 1 }, { at: [2, .2], dur: 1.2, to: iEn + 1 }, { at: [3, .2], dur: 5, to: iEx - 6 }, { at: [4, .2], dur: 2.5 }] },
      ema: STK.map((e, j) => ({ ...e, vals: SE[j], at: 0, dur: .01 })),
      marks: [{ i: iPull, label: 'touches the 13 · $63.45', col: GOLD, at: [1, 1.6], until: [2, .6], pos: 'below', al: 'l', dx: -20 }, { i: iEx, label: '13 crosses below 48 · exit $66.10', col: DN, at: [4, 2.4], pos: 'below', al: 'r', dx: 20 }],
      extra: (t, c, g) => { let s = '';
        const k0 = pr(t, at(c, 0) + 1.8, .5); const x = g.X(i64);
        if (k0 > 0) s += `<g opacity="${k0 * (1 - pr(t, at(c, 1), .5))}"><line x1="${x}" x2="${x}" y1="${g.Tp}" y2="${g.B}" stroke="${MUT}" stroke-dasharray="4 8"/>${tag(x - 16, g.Y(64.45), 'DEMO $64.00', INK, { fs: 22, al: 'r' })}${tag(x - 16, g.Y(63.5) - 6, '13 EMA $63.50', GOLD, { fs: 22, al: 'r' })}${tag(x - 16, g.Y(62.8) + 18, '48 EMA $62.80', INFO, { fs: 22, al: 'r' })}${tag(x - 16, g.Y(60.1), '200 EMA $60.10', VIOLET, { fs: 22, al: 'r' })}</g>`;
        const ke = pr(t, at(c, 2) + .8, .5); if (ke > 0) { const xe = g.X(iEn); const xr = g.X(iEx);
          s += `<g opacity="${ke}"><line x1="${xe}" x2="${g.X(Math.min(iEx, Math.max(iEn + 12, g.rv - 1)))}" y1="${g.Y(63.7)}" y2="${g.Y(63.7)}" stroke="${GOLD}" stroke-width="3"/><line x1="${xe}" x2="${xe + 200}" y1="${g.Y(62.7)}" y2="${g.Y(62.7)}" stroke="${DN}" stroke-width="3" stroke-dasharray="10 8"/>${tag(xe + 214, g.Y(63.7) + 28, 'BUY $63.70', GOLD, { fs: 22, mono: true })}${tag(xe + 214, g.Y(62.7), 'STOP $62.70', DN, { fs: 22, mono: true })}</g>`; }
        const kt = pr(t, at(c, 3) + .2, .5); if (kt > 0) { const last = Math.min(iEx, Math.floor(g.rv) - 1); const pts = [];
          for (let i = iEn; i <= Math.min(last, iEx); i++) pts.push(`${g.X(i).toFixed(1)},${g.Y(SE[0][i] - .15).toFixed(1)}`);
          if (pts.length > 1) s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${DN}" stroke-width="3" stroke-dasharray="6 6" opacity="${kt}"/>`; if (last >= iEn + 18) s += tag(g.X(iEn + 14), g.Y(SE[0][iEn + 14] - .15) + 34, 'trailing stop, under the 13', DN, { fs: 20, op: kt * pr(g.rv, iEn + 18, 2) }); }
        const kr = pr(t, at(c, 5) + .2, .5); if (kr > 0) s += `<g opacity="${kr}" transform="translate(140,${g.Y(62.3) + 12 * (1 - eo(kr))})"><rect width="500" height="100" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">risk $1.00 · reward $2.40</text><text x="24" y="86" font-family="Bebas" font-size="42" fill="${GOLD}">= 2.4R</text></g>`;
        return s; },
      beats: ['Here is an example. On the fifteen minute chart, DEMO trades at sixty-four dollars. The thirteen EMA is at sixty-three fifty, the forty-eight at sixty-two eighty, and the two hundred at sixty ten. Stacked up.', 'Price pulls back to sixty-three forty-five, touching the thirteen EMA, while the forty-eight and the two hundred keep rising.', 'A candle closes back at sixty-three seventy. You buy, with a stop at sixty-two seventy, just under the forty-eight EMA.', 'As the trend continues, you trail your stop up, under the thirteen EMA.', 'Two days later, the thirteen crosses below the forty-eight. The stack is broken, so you exit at sixty-six ten.', 'You risked one dollar to make two forty: a two point four R trade that followed the trend, instead of predicting it.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'sliders', h: 'Buying into a tangle', p: 'Mixed averages mean chop.', col: DN, at: 1 },
        { icon: 'down', h: '"It\'s too far above the 200"', p: 'Stretched is not the same as finished.', col: DN, at: 2 },
        { icon: 'cal', h: 'New periods every week', p: 'Changing the numbers to fit the latest chart.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Buying pullbacks while the thirteen, forty-eight and two hundred are tangled. Mixed averages mean chop.', 'Shorting just because price is far above the two hundred EMA. Stretched is not the same as finished.', 'And changing the periods every week, to fit the latest chart.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FAST, MEDIUM, <span style="color:var(--gold)">BIG</span>',
      items: [{ icon: 'layers', h: '13 = momentum, 48 = medium trend, 200 = big trend', col: GOLD },
        { icon: 'up', h: 'Stacked averages mean the trend is clean', p: 'Mixed averages mean wait, or trade smaller.', col: UP },
        { icon: 'cal', h: 'Use the same numbers every day', p: 'They matter less than the consistency.', col: INFO }],
      beats: ['So, remember. Thirteen is momentum, forty-eight the medium trend, and two hundred the big trend.', 'Stacked averages mean the trend is clean. Mixed averages mean wait, or trade smaller.', 'And the exact numbers matter less than using the same ones every day.'] },
  ],
});
