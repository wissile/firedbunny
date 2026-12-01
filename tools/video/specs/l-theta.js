// Theta: time decay (Options & the Wheel · lesson 5). Example from the lesson: 30-day $100 call on DEMO for $3.20, theta −0.05;
// with 10 days left about $1.85 and theta about −0.09; $0 at expiration with DEMO still at $100 (all $320 was time value).
// Black-Scholes at 27.9% IV matches: $3.19, θ −0.053 at 30 days; $1.84, θ −0.092 at 10 days. The curves below use it.
const IVt = .279, VAL = (dl) => BSC(100, 100, Math.max(dl, 0) / 365, IVt);
VIDEO({
  id: 'l-theta', label: 'Options & the Wheel · Lesson 5', url: 'firedbunny.com/lessons/theta-time-decay',
  endLine: 'Press play and watch time run out in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 5', title: ['THETA: ', 'TIME DECAY'], size: 180,
      sub: 'Options lose value every day,<br>and the melt <span style="color:var(--gold)">speeds up</span> near expiration',
      beats: ['An option\'s time value melts a little every day.', 'And the melting speeds up in the last few weeks.'] },

    { id: 'what', chap: 'Theta', type: 'formula', kick: 'Theta: value lost per day, if nothing else changes', label: 'Read it per contract',
      formula: 'θ −0.05 = −$5 A DAY', fsize: 130,
      lines: [{ html: '−0.05 per share × 100 shares = <b style="color:var(--down)">−$5</b> per contract per day', at: [0, 2.6] }, { html: 'Weekends count: about <b style="color:var(--gold)">7 days</b> of decay over 5 trading days', at: [1, .3] }],
      beats: ['Theta is how much value an option loses per day, if nothing else changes. A theta of minus point oh five means about five dollars per contract, per day.', 'And time keeps passing when the market is closed. Pricing models count calendar days, so options tend to decay seven days over five trading days.'] },

    { id: 'curve', chap: 'The decay curve', type: 'line', kick: 'An at-the-money option\'s value as expiration nears · if the stock goes nowhere',
      x: [0, 90], y: [0, 6], xt: [0, 30, 60, 90], yt: [0, 2, 4, 6], xfmt: (v) => (90 - v) + ' days left', yfmt: (v) => '$' + v, xl: 'TIME PASSING →', yl: 'OPTION VALUE',
      series: [{ f: (x) => VAL(90 - x), col: GOLD, at: [0, .3], dur: 5, fill: 'gGold' }],
      marks: [{ x: 30, label: 'slow at first', col: INFO, at: [0, 3], dy: -50 }, { x: 76, label: 'fastest in the last 30 days', col: DN, at: [1, .6], dy: -60 }],
      beats: ['Decay is not a straight line. When expiration is months away, the option loses only a little each day.', 'In the final weeks, it loses value quickly. At-the-money options lose the most dollars, because they hold the most time value.'] },

    { id: 'example', chap: 'Example', type: 'line', kick: 'Example · a 30-day $100 call, and DEMO goes nowhere', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      x: [0, 30], y: [0, 3.6], xt: [0, 10, 20, 30], yt: [0, 1, 2, 3], xfmt: (v) => (30 - v) + ' left', yfmt: (v) => '$' + v.toFixed(2), xl: 'DAYS →', yl: 'CALL VALUE',
      series: [{ f: (x) => VAL(30 - x), col: GOLD, at: [0, .3], dur: 7, fill: 'gGold' }],
      marks: [{ x: 0, label: '$3.20 · θ −0.05', col: GOLD, at: [0, 2.6], dx: 110, dy: -10 }, { x: 20, label: '10 days left: $1.85 · θ −0.09', col: FLAME, at: [2, .3], dy: -54 }, { x: 30, y: 0, label: '$0', col: DN, at: [3, .3], dy: -40 }],
      beats: ['Here is an example. You buy a thirty day, one hundred dollar call on DEMO, for three twenty. Theta is minus point oh five.', 'DEMO goes nowhere. Early in the month, you lose about five cents a day, or five dollars per contract.', 'With ten days left, the call is worth about one eighty-five, and theta is close to minus point oh nine. So each flat day now costs about nine dollars.', 'On expiration day, DEMO is still at one hundred. The call is worth nothing: all three hundred twenty dollars was time value. A seller of the same call would have kept it.'] },

    { id: 'sides', chap: 'Who it helps', type: 'versus', kick: 'Theta and gamma come as a pair',
      left: { h: 'Buyers fight time', icon: 'hourglass', col: DN, at: 0, items: ['Pay theta every day', 'In exchange for positive gamma', 'A big move can speed up gains'] },
      right: { h: 'Sellers collect it', icon: 'coin', col: UP, at: 1, items: ['Collect theta every day', 'In exchange for negative gamma', 'A big move can speed up losses'] },
      beats: ['Theta hurts option buyers and pays option sellers. A bought option pays theta every day, in exchange for the chance that a big move speeds up its gains.', 'A sold option collects theta, in exchange for the risk that a big move speeds up losses. That is why strategies like the wheel sell options, and let time work for them. Neither side gets something for nothing.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'hourglass', h: 'Buying with days left', p: 'Just when decay is fastest.', col: DN, at: 1 },
        { icon: 'cal', h: 'Forgetting weekends', p: 'Time keeps passing while the market is closed.', col: DN, at: 2 },
        { icon: 'clock', h: 'No time stop', p: 'Letting theta finish off a losing option.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Buying options with only days left and hoping, just when decay is fastest.', 'Forgetting weekends. Time keeps passing while the market is closed.', 'And holding a losing option with no time stop: if the move hasn\'t come by a set date, close the trade, instead of letting theta finish it off.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TIME IS <span style="color:var(--gold)">A COST</span>',
      items: [{ icon: 'hourglass', h: 'Theta is the value lost per day', col: GOLD },
        { icon: 'cal', h: 'Decay speeds up in the last 30 days', p: 'At-the-money options decay the most in dollars.', col: DN },
        { icon: 'scale', h: 'Buyers fight time. Sellers collect it.', col: UP }],
      beats: ['So, remember. Theta is the value an option loses per day.', 'Decay speeds up in the last thirty days, and at-the-money options decay the most in dollars.', 'Buyers fight time. Sellers collect it.'] },
  ],
});
