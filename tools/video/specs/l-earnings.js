// Earnings reports (Company Fundamentals · lesson 2). Example from the lesson: 100 DEMO at $80, stop $77, planned risk $300;
// analysts expect EPS $1.00, DEMO reports $1.08 (an 8% beat); management cuts full-year guidance 5%; next morning opens $73
// (73 ÷ 80 − 1 = −8.75%), skipping the $77 stop; fills near $73: −$7 a share = −$700 ≈ 2.3R. Daily candles are illustrative.
const EK = fromCloses([78.6, 79.2, 78.9, 79.6, 80.1, 79.7, 80.4, 79.9, 80.3, 80.0, 79.8, 80.0], { open: 78.2, wick: .35, seed: 88 });
EK.push({ o: 73, h: 73.8, l: 72.4, c: 73.3, v: 1 });
const iG = EK.length - 1;
VIDEO({
  id: 'l-earnings', label: 'Company Fundamentals · Lesson 2', url: 'firedbunny.com/lessons/earnings-reports',
  endLine: 'See more earnings examples in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Fundamentals · lesson 2', title: ['EARNINGS ', 'REPORTS'], size: 200,
      sub: 'Why stocks jump or drop<br>when a company <span style="color:var(--gold)">reports</span>',
      beats: ['When a company reports, its stock reacts to the surprise against expectations, and to the forecast.', 'More than to the raw numbers.'] },

    { id: 'eps', chap: 'The headline number', type: 'formula', kick: 'Four times a year, before the open or after the close', label: 'Earnings per share',
      formula: 'EPS = PROFIT ÷ SHARES', fsize: 130,
      lines: [{ html: 'Analysts publish <b style="color:var(--gold)">estimates</b> ahead of time', at: [1, .3] }, { html: 'So the price already reflects what people expect', at: [1, 3.4] }],
      beats: ['Four times a year, a company reports its results, usually before the market opens or after it closes. The headline number is EPS, earnings per share: profit divided by the number of shares.', 'Analysts publish estimates ahead of time, so the price already reflects what people expect.'] },

    { id: 'surprise', chap: 'Surprise and guidance', type: 'cards', head: 'WHAT <span style="color:var(--gold)">MOVES</span> THE STOCK',
      cards: [{ icon: 'up', h: 'A beat', p: 'Results above the estimates.', col: UP, at: [0, .3] },
        { icon: 'down', h: 'A miss', p: 'Results below the estimates.', col: DN, at: [0, 2] },
        { icon: 'eye', h: 'Guidance', p: 'Management\'s forecast. A lower one can sink a stock after a great quarter.', col: GOLD, at: [1, .3] }],
      beats: ['A beat means results came in above the estimates. A miss means below.', 'Management also gives guidance: its forecast for the coming quarter or year. A stock\'s price is a bet on future profits, so a lower forecast can sink a stock, even after a great quarter.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · a beat that still fell', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      candles: EK, yr: [71.5, 82], ystep: 2, yfmt: (v) => '$' + v, cw: 50, right: 1300, reveal: { from: 2, steps: [{ at: [0, .2], dur: 3, to: iG }, { at: [3, .2], dur: 1.2 }] },
      levels: [{ p: 77, label: 'STOP $77', col: DN, at: [0, 3], lx: 140, below: true }],
      marks: [{ i: iG - 1, label: 'reports $1.08 vs $1.00: a beat', col: UP, at: [1, .6], pos: 'above', al: 'r', dx: 20 }, { i: iG - 1, label: 'guidance cut 5%', col: DN, at: [2, .6], pos: 'below', al: 'r', dx: 20 }, { i: iG, label: 'opens $73 · −8.75%', col: DN, at: [3, 1.6], pos: 'below', al: 'r', dx: 20 }],
      extra: (t, c, g) => { let s = ''; const kg = pr(t, at(c, 3) + 1.6, .5); if (kg > 0) s += `<g opacity="${kg}"><line x1="${g.X(iG - 1)}" x2="${g.X(iG)}" y1="${g.Y(77)}" y2="${g.Y(77)}" stroke="${DN}" stroke-width="6"/><text x="${(g.X(iG - 1) + g.X(iG)) / 2}" y="${g.Y(77) - 16}" text-anchor="middle" font-size="22" font-weight="700" fill="${DN}">gap skips the stop</text></g>`;
        const k = pr(t, at(c, 4) + .3, .5); if (k > 0) s += `<g opacity="${k}" transform="translate(150,${280 + 12 * (1 - eo(k))})"><rect width="540" height="140" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">planned: −$300</text><text x="24" y="84" font-family="Mono" font-size="24" fill="${DN}">took: 100 × −$7 = −$700</text><text x="24" y="124" font-family="Mono" font-size="24" fill="${GOLD}">≈ 2.3R</text></g>`;
        return s; },
      beats: ['Here is an example. You hold one hundred shares of DEMO at eighty dollars, going into earnings, with a stop at seventy-seven. You planned to risk three hundred dollars.', 'Analysts expect EPS of a dollar. DEMO reports one oh eight: a beat of eight percent.', 'But management cuts its full-year guidance by five percent. Traders now expect lower profits next year.', 'The next morning, the stock opens at seventy-three: a gap of minus eight point seven five percent, that skips right past your seventy-seven stop.', 'Your stop becomes a market order, and fills near seventy-three. The loss is seven dollars a share: seven hundred dollars. You planned to lose three hundred, and took about two point three R.'] },

    { id: 'gaps', chap: 'Trading around earnings', type: 'cards', head: 'BEFORE <span style="color:var(--gold)">THE REPORT</span>',
      cards: [{ icon: 'cal', h: 'Check the date', p: 'Before every swing or option trade.', col: GOLD, at: [0, .3] },
        { icon: 'sliders', h: 'Close, or trade smaller', p: 'An overnight gap can jump straight past your stop.', col: INFO, at: [0, 3] },
        { icon: 'bolt', h: 'Options lose IV after', p: 'Implied volatility drops after the report.', col: DN, at: [1, .3] }],
      beats: ['Earnings moves often happen as an overnight gap, that jumps straight past your stop. So many short-term traders close positions before earnings, or trade smaller.', 'And options bought right before the report can lose value afterwards, as implied volatility drops, even when you guess the direction right.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'Only the headline', p: 'Guidance and revenue often decide the move.', col: DN, at: 1 },
        { icon: 'layers', h: 'Full size through earnings', p: 'A gap can blow past your stop.', col: DN, at: 2 },
        { icon: 'bolt', h: 'Options before the report', p: 'IV crush can cost you even if you are right.', col: DN, at: 3 },
        { icon: 'cal', h: 'Not checking the date', p: 'Look it up before every swing or option trade.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading only the headline beat or miss. Guidance and revenue often decide which way the stock moves.', 'Holding a full-size swing trade through earnings. An overnight gap can blow straight past your stop.', 'Buying options right before the report. Implied volatility drops afterwards, so options can lose value even when you guess the direction right.', 'And forgetting to check the date. Look up the next earnings date before every swing or option trade.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">SURPRISE</span> MOVES IT',
      items: [{ icon: 'bolt', h: 'Price moves on the surprise, not on the number itself', col: GOLD },
        { icon: 'eye', h: 'Guidance about the future often outweighs the last quarter', col: INFO },
        { icon: 'warn', h: 'Earnings can gap a stock past your stop loss', col: DN },
        { icon: 'cal', h: 'Check the earnings date before every swing or option trade', col: UP }],
      beats: ['So, remember. Price moves on the surprise, not on the number itself.', 'Guidance about the future often outweighs the last quarter.', 'Earnings can gap a stock past your stop loss.', 'So check the earnings date before every swing trade, or option trade.'] },
  ],
});
