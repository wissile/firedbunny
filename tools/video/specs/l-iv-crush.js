// IV & earnings (Options & the Wheel · lesson 6). Example from the lesson: DEMO $100, IV 90%, 7-day $100 call about $5.00
// (Black-Scholes $4.97); DEMO opens $103 and IV falls to 35%: the call is about $3.75 (BS $3.70–3.82), $3.00 intrinsic plus
// about $0.75 time value; loss about $1.25 per share = $125. The options priced in roughly 10% (straddle ≈ 0.8 × 100 × 0.9 ×
// √(7/365) ≈ $10). Vega example from the deep section: 0.15 × 2 points = $0.30; 90% → 35% is 55 points. The IV path in the
// first chart is an illustration of the shape, not data.
const IVP = (d) => (d < 0 ? 40 + 50 * Math.pow((d + 12) / 12, 2.2) : 35 + 2 * Math.sin(d));
VIDEO({
  id: 'l-iv-crush', label: 'Options & the Wheel · Lesson 6', url: 'firedbunny.com/lessons/iv-and-earnings',
  endLine: 'Test how much a move the IV drop eats in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 6', title: ['IV & ', 'EARNINGS'], size: 220,
      sub: 'Why an option can lose money<br>even when the stock moves <span style="color:var(--gold)">your way</span>',
      beats: ['Before earnings, option prices are pumped up by expected volatility.', 'After the news, that air comes out.'] },

    { id: 'iv', chap: 'Implied volatility', type: 'line', kick: 'Implied volatility around an earnings report · an illustration',
      x: [-12, 6], y: [20, 100], xt: [-12, -8, -4, 0, 4], yt: [20, 40, 60, 80, 100], xfmt: (v) => (v === 0 ? 'report' : v > 0 ? '+' + v : String(v)), yfmt: (v) => v + '%', xl: 'DAYS FROM EARNINGS →', yl: 'IMPLIED VOLATILITY',
      series: [{ f: (d) => (d < 0 ? IVP(d) : IVP(d)), x: [-12, -.01], col: GOLD, at: [0, .3], dur: 4 }, { f: (d) => (d < .4 ? 90 - 55 * d / .4 : IVP(d)), x: [0, 6], col: DN, at: [1, .6], dur: 1.6 }],
      marks: [{ x: -.01, label: 'nobody knows the news', col: GOLD, at: [0, 4.2], dx: -160, dy: -10 }, { s: 1, x: 1, label: 'IV crush', col: DN, at: [1, 2.4], dy: -50 }],
      beats: ['Implied volatility, or IV, is the size of move the market expects, baked into an option\'s price. Before earnings, nobody knows the news, so IV and option prices climb.', 'Once the news is out, the uncertainty is gone, and IV collapses. This is called IV crush.'] },

    { id: 'example', chap: 'Example', type: 'stack', kick: 'Example · a call bought the day before earnings · DEMO is a made-up stock', unit: 90,
      cols: [{ x: 420, w: 380, label: 'Before · DEMO $100 · IV 90%', at: [0, .3], parts: [{ v: 5, col: GOLD, label: 'Time value $5.00', at: [0, 2.6] }] },
        { x: 1120, w: 380, label: 'After · DEMO $103 · IV 35%', at: [1, .3], parts: [{ v: 3, col: UP, label: 'Intrinsic $3.00', at: [2, .3] }, { v: .75, col: GOLD, label: '$0.75', at: [2, 3] }] }],
      extra: (t, c) => tag(1310, 360, 'call ≈ $3.75', INK, { fs: 26, al: 'c', op: pr(t, at(c, 2) + 4.4, .5) }) + tag(1310, 300, '−$1.25 a share · −$125', DN, { fs: 26, al: 'c', op: pr(t, at(c, 3) + .4, .5) }),
      beats: ['Here is an example. DEMO is at one hundred dollars the day before earnings, with IV at ninety percent. A one hundred call expiring in seven days costs about five dollars. All of it is time value.', 'Earnings beat. DEMO opens at one hundred three, up three percent. And IV falls to thirty five percent.', 'The call is now worth about three seventy-five. Its intrinsic value is three dollars, but most of its time value vanished with the IV.', 'You sell for a loss of about a dollar twenty-five per share, or one hundred twenty-five per contract, after guessing the direction right.'] },

    { id: 'expected', chap: 'The expected move', type: 'formula', kick: 'How big a move was priced in?', label: 'A common shortcut',
      formula: 'STRADDLE ÷ PRICE ≈ EXPECTED MOVE', fsize: 96,
      lines: [{ html: 'At-the-money call + put for the first expiry after earnings', at: [0, 2.4] }, { html: 'DEMO $100 · straddle ≈ $10 → about <b style="color:var(--gold)">10%</b> either way', at: [1, .3] }, { html: 'DEMO moved <b style="color:var(--down)">3%</b>: much less than priced in', at: [2, .3] }],
      beats: ['To see how big a move the market is pricing in, a common shortcut is the price of the at-the-money straddle: a call plus a put at the same strike, for the first expiration after earnings.', 'In this example, the straddle cost about ten dollars, on a one hundred dollar stock. So the options were pricing in a move of roughly ten percent, either way.', 'DEMO moved three percent. To profit from buying options into earnings, the stock has to move more than the market already expected.'] },

    { id: 'vega', chap: 'Vega', type: 'formula', kick: 'Vega: what one point of IV is worth', label: 'Vega',
      formula: '$ CHANGE PER 1 POINT OF IV', fsize: 100,
      lines: [{ html: 'Vega 0.15 × IV up 2 points ≈ <b style="color:var(--up)">+$0.30</b>', at: [0, 3.2] }, { html: 'IV 90% → 35% = <b style="color:var(--down)">55 points</b> × vega', at: [1, .3] }],
      beats: ['Vega estimates how much an option\'s price changes, for each one point change in implied volatility. A call with a vega of point one five gains about thirty cents if IV rises two points.', 'So a fall in IV from ninety percent to thirty five is fifty five points. Multiplied by the option\'s vega, that is a large part of its price.'] },

    { id: 'handle', chap: 'Ways to handle earnings', type: 'cards', head: 'WAYS TRADERS <span style="color:var(--gold)">HANDLE IT</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Stay out', p: 'Close or avoid options that expire just after the report.', col: INFO, at: [0, .2] },
        { icon: 'pie', h: 'Buy shares', p: 'No IV to lose, though they can gap just as far.', col: INFO, at: [0, 3] },
        { icon: 'shield', h: 'Sell with defined risk', p: 'Often in a spread that caps the loss.', col: INFO, at: [1, .2] },
        { icon: 'cal', h: 'Pick the expiry', p: 'Later expiries lose less to the drop, but cost more.', col: INFO, at: [1, 4.6] }],
      beats: ['Some traders stay out, closing or avoiding options that expire just after the report. Others buy shares instead, which carry no implied volatility to lose, though they can gap just as far.', 'Some sell options to collect the inflated premium, often in a spread that caps the loss, because a surprise move can be several times the expected one. And an option expiring weeks later loses less to the IV drop, but costs more.', 'And it is not only earnings. Fed meetings, product events and court rulings move IV too, and the same crush can follow any scheduled event.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'search', h: 'Not checking the price', p: 'Buying before earnings without checking the move priced in.', col: DN, at: 1 },
        { icon: 'target', h: '"I was right, so I win"', p: 'A correct direction guess is not a profit.', col: DN, at: 2 },
        { icon: 'warn', h: 'Too much size', p: 'Selling into earnings: a gap can be several times the expected move.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Buying options right before earnings, without checking how big a move is already priced in.', 'Assuming a correct direction guess means a profit.', 'And selling premium into earnings with too much size. A surprise gap can be several times the expected move.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE AIR <span style="color:var(--gold)">COMES OUT</span>',
      items: [{ icon: 'bolt', h: 'High IV means expensive options', col: GOLD },
        { icon: 'down', h: 'IV usually drops sharply right after earnings', p: 'A small move your way can still lose money.', col: DN },
        { icon: 'sliders', h: 'Vega: price change per 1 point of IV', col: INFO }],
      beats: ['So, remember. High IV means expensive options.', 'IV usually drops sharply right after earnings, so a small move your way can still lose money.', 'And vega shows how much the price changes, for each point of IV.'] },
  ],
});
