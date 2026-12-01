// Payoff diagrams (Options & the Wheel · lesson 3). Example from the lesson: DEMO $50, sell one $47 put (30 days) for $1.00 =
// $100; best case keep $100 above $47; breakeven $46; at $42 the put is worth $5.00, owe $500: a $400 loss; max loss $4,600
// at zero. The reading scene uses a $50 call for $2.00 with a Black-Scholes "today" value (30 days, 35% vol, illustration).
const mini = (x, y, f, col, title, k) => { const W = 360, H = 200, pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60; pts.push(`${(x + u * W).toFixed(1)},${(y + H / 2 - f(u) * H * .42).toFixed(1)}`); }
  return `<g opacity="${k}" transform="translate(0,${20 * (1 - eo(k))})"><rect x="${x - 30}" y="${y - 70}" width="${W + 60}" height="${H + 110}" rx="22" fill="#131b2c" stroke="${LINE}"/><text x="${x}" y="${y - 28}" font-size="30" font-weight="700" fill="${col}">${title}</text><line x1="${x}" x2="${x + W}" y1="${y + H / 2}" y2="${y + H / 2}" stroke="#3a4766" stroke-width="2"/><polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></g>`; };
VIDEO({
  id: 'l-payoff', label: 'Options & the Wheel · Lesson 3', url: 'firedbunny.com/lessons/payoff-diagrams',
  endLine: 'Read every shape yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 3', title: ['PAYOFF ', 'DIAGRAMS'], size: 190,
      sub: 'Read any option trade in one chart:<br><span style="color:var(--up)">profit</span>, <span style="color:var(--down)">loss</span> and <span style="color:var(--gold)">breakeven</span>',
      beats: ['A payoff diagram shows your profit or loss at every possible stock price, on expiration day.', 'Reading one before you trade shows the most you can make, the most you can lose, and how far the stock has to move.'] },

    { id: 'read', chap: 'Reading the chart', type: 'payoff', kick: 'Reading a chart · buying a $50 call for $2.00',
      f: (x) => (Math.max(x - 50, 0) - 2) * 100, x: [40, 62], y: [-400, 1000], xt: [40, 45, 50, 55, 60], yt: [-200, 0, 200, 400, 600, 800], at: [0, .3],
      today: { f: (x) => (BSC(x, 50, 30 / 365, .35) - 2) * 100, at: [3, .2], label: 'value today', lx: 44, dy: -36 },
      zones: [{ x: 44, y: -290, label: 'flat: the most you can lose', col: DN, at: [1, .4] }, { x: 57.5, y: 680, label: 'sloped: +$100 per $1', col: UP, at: [2, 2.2] }],
      marks: [{ x: 52, y: 0, label: 'breakeven $52', col: GOLD, at: [1, 3], dy: -46 }],
      beats: ['The solid line shows profit or loss at expiration. Above zero you make money, below zero you lose.', 'Read it in three steps. First, find the flat parts, where the result stops changing: here, the most you can lose. Then find where the line crosses zero. That is your breakeven.', 'Then find the sloped part. A slope of one share per dollar means a hundred dollars per contract, for each dollar the stock moves past the strike.', 'The dashed line shows the same trade valued today. It is smoother, because the option still holds some time value.'] },

    { id: 'shapes', chap: 'Four shapes', kick: 'Every strategy is built from four positions',
      beats: ['Every option strategy is built from four basic positions: buying a call, buying a put, selling a call, and selling a put.', 'Each seller\'s line is the buyer\'s line flipped upside down. What one side makes, the other side loses. And selling a call without owning the shares has unlimited risk.'],
      draw(t, c, el) { once(el, kickHtml('Every strategy is built from four positions'));
        const bc = (u) => Math.max(u - .5, 0) * 2.4 - .35, bp = (u) => Math.max(.5 - u, 0) * 2.4 - .35;
        let s = mini(260, 300, bc, UP, 'Buy a call', pr(t, at(c, 0) + 2.6, .5)) + mini(760, 300, bp, UP, 'Buy a put', pr(t, at(c, 0) + 3.6, .5)) + mini(260, 610, (u) => -bc(u), DN, 'Sell a call', pr(t, at(c, 0) + 4.6, .5)) + mini(760, 610, (u) => -bp(u), DN, 'Sell a put', pr(t, at(c, 0) + 5.4, .5));
        const k = pr(t, at(c, 1) + .4, .5); s += `<g opacity="${k}"><text x="1320" y="420" font-size="34" font-weight="700" fill="${INK}">Sellers flip</text><text x="1320" y="466" font-size="34" font-weight="700" fill="${INK}">the buyer's line</text><text x="1320" y="530" font-size="26" fill="${TXT}">what one side makes,</text><text x="1320" y="566" font-size="26" fill="${TXT}">the other side loses</text></g>`;
        const k2 = pr(t, at(c, 1) + 5.6, .5); s += `<g opacity="${k2}">${tag(1320, 700, 'sell a call without the shares:', DN, { fs: 24 })}${tag(1320, 748, 'unlimited risk', DN, { fs: 24 })}</g>`;
        svgOf(el).innerHTML = DEFS + s; } },

    { id: 'example', chap: 'Example', type: 'payoff', kick: 'Example · selling a $47 put on DEMO for $1.00', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      f: (x) => (1 - Math.max(47 - x, 0)) * 100, x: [38, 56], y: [-900, 300], xt: [38, 42, 46, 50, 54], yt: [-800, -600, -400, -200, 0, 200], at: [0, .3],
      marks: [{ x: 50, label: 'today $50', col: MUT, at: [0, 3.2], dy: -50 }, { x: 54.5, label: 'keep the $100', col: UP, at: [1, .4], dy: -50 }, { x: 46, y: 0, label: 'breakeven $46', col: GOLD, at: [2, .4], dy: 50 }, { x: 42, label: '−$400 at $42', col: DN, at: [3, 2] }],
      zones: [{ x: 44, y: -700, label: 'keeps falling: up to −$4,600 at $0', col: DN, at: [4, .8] }],
      beats: ['Here is an example. DEMO trades at fifty dollars. You sell one forty-seven put, expiring in thirty days, for one dollar, and collect one hundred dollars.', 'Best case: DEMO stays above forty-seven, and you keep the whole hundred.', 'Your breakeven is forty-seven minus one: forty-six dollars. Below that, you start losing money.', 'Say DEMO drops to forty-two. The put is worth five dollars, so you owe five hundred, against the hundred you collected: a four hundred dollar loss.', 'Your max profit is one hundred dollars. Your max loss is four thousand six hundred, if DEMO went to zero. Sellers win often, so they must size for the bad case.'] },

    { id: 'sides', chap: 'Buyers and sellers', type: 'versus', kick: 'Two sides, two kinds of risk',
      left: { h: 'Buyers', icon: 'user', col: GOLD, at: 0, items: ['Limited losses', 'Room for big gains', 'Many short-dated options expire worthless'] },
      right: { h: 'Sellers', icon: 'coin', col: VIOLET, at: 1, items: ['Collect the premium up front', 'Win more often', 'Bigger losses when the stock moves hard'] },
      beats: ['Buyers have limited losses and room for big gains, but many short-dated options expire worthless.', 'Sellers collect the premium up front and win more often, but they take larger losses when the stock moves hard against them.'] },

    { id: 'limits', chap: 'What it doesn\'t show', type: 'cards', head: 'WHAT IT <span style="color:var(--gold)">DOESN\'T</span> SHOW', perRow: 4, height: 360,
      cards: [{ icon: 'percent', h: 'The odds', p: 'Not the chance of each outcome.', col: INFO, at: [0, 1] },
        { icon: 'sliders', h: 'The swings', p: 'Not the value before expiration.', col: INFO, at: [0, 2] },
        { icon: 'warn', h: 'Early assignment', p: 'A seller can be assigned early.', col: INFO, at: [0, 3] },
        { icon: 'receipt', h: 'Costs', p: 'Commissions and spreads.', col: INFO, at: [0, 4] }],
      beats: ['A payoff diagram shows only expiration day. Not the chance of each outcome, the swings before expiration, early assignment, or commissions.', 'Use it to see the shape of a trade. Then size the trade for the worst case it shows.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'percent', h: '"They usually expire worthless"', p: 'Selling without a plan for the big move.', col: DN, at: 1 },
        { icon: 'warn', h: 'Naked calls', p: 'Selling calls on shares you don\'t own: unlimited risk.', col: DN, at: 2 },
        { icon: 'eye', h: 'Reading the dashed line', p: 'Only the solid line is the result at expiration.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Selling options because they usually expire worthless, without planning for the big move.', 'Selling calls on shares you do not own, which carries unlimited risk.', 'And reading the dashed line, the value today, as the final result. Only the solid line shows the outcome at expiration.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'KNOW THE <span style="color:var(--gold)">SHAPE</span>',
      items: [{ icon: 'sliders', h: 'Solid line: result at expiration. Dashed: value today.', col: GOLD },
        { icon: 'scale', h: 'A buyer\'s max loss is the premium. A seller\'s max profit is the premium.', col: INFO },
        { icon: 'target', h: 'Know your breakeven before you enter', col: UP }],
      beats: ['So, remember. The solid line is the result at expiration. The dashed line is the value today.', 'A buyer\'s max loss is the premium. A seller\'s max profit is the premium.', 'And know your breakeven before you enter.'] },
  ],
});
