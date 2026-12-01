// Volatility & expected move (Indicators · lesson 5). Example from the lesson: DEMO $80, 14-day ATR $2.40, stop 1 ATR away
// at $77.60; $20,000 account, 1% risk = $200, $200 ÷ $2.40 = 83.3 → 83 shares; IV 30%, 30 days:
// $80 × 0.30 × √(30 ÷ 365) = $6.88, range $73.12 to $86.88 (about $73 to $87), roughly 68% of the time.
// Quiz: $100 × 36% = $36 over a year. The ATR chart below is built so its 14 high-low ranges average exactly $2.40.
const RNG = [2.1, 2.7, 2.3, 1.9, 2.8, 2.5, 2.2, 3.0, 2.4, 2.0, 2.6, 2.3, 2.5, 2.3];
const MID = [78.2, 79.0, 78.4, 79.3, 80.1, 79.2, 80.4, 79.6, 80.8, 80.2, 79.5, 80.6, 79.8, 80.0];
const AK = MID.map((m, i) => { const h = m + RNG[i] / 2, l = m - RNG[i] / 2, up = i % 3 !== 1; const c = up ? h - .3 : l + .35, o = up ? l + .4 : h - .3; return { o, h, l, c, v: 1 }; });
AK[13].c = 80; AK[13].o = 79.2;
const EMV = (p, iv, d) => p * iv * Math.sqrt(d / 365);
VIDEO({
  id: 'l-volatility', label: 'Indicators · Lesson 5', url: 'firedbunny.com/lessons/volatility-and-expected-move',
  endLine: 'Draw your own expected-move cone in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Indicators · lesson 5', title: ['VOLATILITY & ', 'EXPECTED MOVE'], size: 150,
      sub: 'How far a stock tends to move,<br>in <span style="color:var(--gold)">dollars</span>',
      beats: ['Volatility measures how much price swings.', 'Options turn it into an expected move: the range price lands in, about two times out of three.'] },

    { id: 'swings', chap: 'Calm and wild', type: 'line', kick: 'Two stocks, both starting at $100',
      x: [0, 60], y: [80, 120], xt: [0, 20, 40, 60], yt: [80, 90, 100, 110, 120], yfmt: (v) => '$' + v, xl: 'TRADING DAYS →',
      series: [{ f: (x) => 100 + 2.2 * Math.sin(x / 4.1) + 1.1 * Math.sin(x / 1.7) + x * .05, col: INFO, at: [0, .4], dur: 4, label: () => 'calm' },
        { f: (x) => 100 + 9 * Math.sin(x / 5.3) + 4.5 * Math.sin(x / 1.9 + 1) + 2.5 * Math.sin(x * 1.3), col: FLAME, at: [0, 2.2], dur: 4, label: () => 'volatile', ly: 30 }],
      beats: ['Volatility is the size of a stock\'s typical swings. Calm stocks move in small ranges. Volatile stocks can move several percent in a single day.'] },

    { id: 'atr', chap: 'ATR', type: 'chart', kick: 'ATR: the average high-to-low range of the last 14 candles',
      candles: AK, yr: [75.5, 83], ystep: 1, yfmt: (v) => '$' + v, reveal: { at: [0, .2], dur: 3 }, cw: 46, right: 1300, axisX: 1400,
      extra: (t, c, g) => { let s = ''; AK.forEach((k, i) => { const kk = pr(t, at(c, 0) + 1 + i * .2, .3); if (kk <= 0) return; const x = g.X(i) + 34;
          s += `<g opacity="${kk}"><line x1="${x}" x2="${x}" y1="${g.Y(k.h)}" y2="${g.Y(k.l)}" stroke="${GOLD}" stroke-width="2"/><line x1="${x - 5}" x2="${x + 5}" y1="${g.Y(k.h)}" y2="${g.Y(k.h)}" stroke="${GOLD}" stroke-width="2"/><line x1="${x - 5}" x2="${x + 5}" y1="${g.Y(k.l)}" y2="${g.Y(k.l)}" stroke="${GOLD}" stroke-width="2"/><text x="${g.X(i)}" y="${g.B + 34}" text-anchor="middle" font-family="Mono" font-size="19" fill="${MUT}">${RNG[i].toFixed(1)}</text></g>`; });
        const ka = pr(t, at(c, 1) + .2, .5); if (ka > 0) s += `<g opacity="${ka}" transform="translate(1440,${330 + 12 * (1 - eo(ka))})"><rect width="400" height="150" rx="18" fill="#161f31" stroke="${GOLD}" stroke-opacity=".6"/><text x="26" y="48" font-size="22" font-weight="600" letter-spacing="2" fill="${MUT}">AVERAGE OF 14</text><text x="26" y="118" font-family="Bebas" font-size="72" fill="${GOLD}">ATR $2.40</text></g>`;
        const kb = pr(t, at(c, 2) + .2, .5); if (kb > 0) s += `<g opacity="${kb}">${tag(1440, 560, 'a stop tighter than 1 ATR', DN, { fs: 22 })}${tag(1440, 606, 'often gets hit by noise', DN, { fs: 22 })}</g>`;
        return s; },
      beats: ['ATR, the average true range, measures volatility in dollars: the average high-to-low range of the last fourteen candles.', 'Here, those fourteen ranges average two dollars forty. So a normal day covers about two forty, from high to low.', 'Traders use it for stops, because a stop tighter than one ATR often gets hit by normal noise.'] },

    { id: 'sizing', chap: 'Example', type: 'formula', kick: 'Example · sizing a stop with ATR · DEMO is a made-up stock', label: 'DEMO $80 · ATR $2.40',
      formula: 'STOP = 1 ATR AWAY', fsize: 110,
      lines: [{ html: '$80.00 − $2.40 = <b style="color:var(--down)">$77.60</b> stop', at: [0, 2.4] }, { html: '1% of $20,000 = <b style="color:var(--gold)">$200</b> risk', at: [1, .4] }, { html: '$200 ÷ $2.40 = 83.3 → <b style="color:var(--gold)">83 shares</b>', at: [1, 3.4] }],
      beats: ['Here is an example. DEMO trades at eighty dollars, with a fourteen day ATR of two forty. A stop fifty cents away would sit inside normal noise, so you place it one ATR away, at seventy-seven sixty.', 'With a twenty thousand dollar account and one percent risk, that is two hundred dollars. Two hundred divided by two forty is eighty-three shares.'] },

    { id: 'iv', chap: 'Implied volatility', type: 'formula', kick: 'IV: the yearly move that option prices imply', label: 'Expected move',
      formula: 'PRICE × IV × √(DAYS ÷ 365)', fsize: 108,
      lines: [{ html: 'One year · $100 stock · IV 36% → $100 × 0.36 = <b style="color:var(--gold)">±$36</b>', at: [1, .3] }, { html: 'DEMO · 30 days · IV 30% → $80 × 0.30 × √(30 ÷ 365)', at: [2, .3] }],
      big: { html: '≈ ±$6.88', col: GOLD, at: [2, 4.6] },
      beats: ['IV, implied volatility, is the yearly move that option prices imply. The expected move is price, times IV, times the square root of days divided by three sixty-five.', 'Over a full year, it is simply price times IV. A hundred dollar stock with an IV of thirty six percent has an expected move of about thirty six dollars.', 'Options price DEMO at thirty percent IV. Over thirty days, the expected move is about six dollars eighty-eight.'] },

    { id: 'cone', chap: 'The cone', type: 'line', kick: 'DEMO\'s expected-move cone · IV 30%',
      x: [0, 30], y: [70, 90], xt: [0, 10, 20, 30], yt: [72, 76, 80, 84, 88], yfmt: (v) => '$' + v, xl: 'DAYS AHEAD →',
      series: [{ f: () => 80, col: '#3a4766', w: 3, dash: true, at: 0, dur: 1 }, { f: (d) => 80 + EMV(80, .3, d), col: UP, at: [0, .3], dur: 3, label: (x, y) => '$' + y.toFixed(2) }, { f: (d) => 80 - EMV(80, .3, d), col: DN, at: [0, .3], dur: 3, label: (x, y) => '$' + y.toFixed(2) }],
      msg: { html: '<span style="color:var(--muted)">ENDS INSIDE ABOUT</span> <span style="color:var(--gold)">2 IN 3</span>', at: [0, 4], x: 1060, y: 160, size: 64 },
      beats: ['So the market expects DEMO to end the month between about seventy-three and eighty-seven dollars, roughly two times out of three.', 'That also means about one time in three, it ends outside that range. The expected move is a range, not a promise.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'target', h: 'One dollar stop for all', p: 'The same stop on a calm stock and a wild one.', col: DN, at: 1 },
        { icon: 'shield', h: 'A promise', p: 'Price ends outside the expected move about 1 time in 3.', col: DN, at: 2 },
        { icon: 'cal', h: 'Forgetting earnings', p: 'IV usually jumps before earnings and drops right after.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Using the same dollar stop on a calm stock and a wild one.', 'Treating the expected move as a promise. Price ends outside it about one time in three.', 'And forgetting that IV usually jumps before earnings, and drops right after.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'MEASURE THE <span style="color:var(--gold)">SWING</span>',
      items: [{ icon: 'sliders', h: 'ATR = the typical range in dollars', p: 'Use it to size stops.', col: GOLD },
        { icon: 'percent', h: 'IV = the yearly move options are pricing in', p: 'Expected move = price × IV × √(days ÷ 365).', col: INFO },
        { icon: 'warn', h: 'About 1 time in 3, price ends outside the range', col: DN }],
      beats: ['So, remember. ATR is the typical range in dollars. Use it to size stops.', 'IV is the yearly move options are pricing in. The expected move is price times IV, times the square root of days over three sixty-five.', 'And about one time in three, price ends outside that range.'] },
  ],
});
