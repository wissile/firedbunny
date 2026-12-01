// Tax-loss harvesting (Taxes for Traders · lesson 2). Restates the lesson (US federal rules as the lesson states them).
// Example: $6,000 short-term gains, 24% bracket; DEMO-A down $4,500, DEMO-B down $3,000.
// Checked: 6,000 × 24% = 1,440; 4,500 + 3,000 = 7,500; 7,500 − 6,000 = 1,500 (under $3,000); × 24% = 360; 1,440 + 360 = 1,800.
VIDEO({
  id: 'l-tax-loss', label: 'Taxes for Traders · Lesson 2', url: 'firedbunny.com/lessons/tax-loss-harvesting',
  endLine: 'Plan your own harvest in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Taxes for Traders · lesson 2', title: ['TAX-LOSS ', 'HARVESTING'], size: 190,
      sub: 'Losers cancel out gains,<br>and up to <span style="color:var(--gold)">$3,000</span> more can cut your income',
      beats: ['Selling losers cancels out gains.', 'And up to three thousand dollars of extra loss can reduce your regular income, each year.'] },

    { id: 'order', chap: 'How it works', type: 'timeline', kick: 'US federal rules · general education, not tax advice',
      steps: [{ n: '01', h: 'Losses cancel gains', p: 'Realized losses come off realized gains first.', col: UP, at: [0, 2] },
        { n: '02', h: 'Up to $3,000 off income', p: 'Each year. $1,500 if married filing separately.', col: GOLD, at: [1, .3] },
        { n: '03', h: 'The rest carries forward', p: 'To future years, with no expiry.', col: INFO, at: [1, 4] },
        { n: '04', h: 'Mind the 30 days', p: 'Rebuy the same stock and the loss is postponed.', col: DN, at: [2, .3] }],
      beats: ['Tax-loss harvesting means selling positions that are down, to realize the loss. Realized losses first cancel realized gains, so less of your profit is taxed.', 'If your losses are bigger than your gains, up to three thousand dollars a year, or fifteen hundred if married filing separately, can reduce your ordinary income. Anything left over carries forward to future years, with no expiry.', 'Watch the wash sale rule: buy the same stock back within thirty days, and the loss is postponed. Many investors switch to a similar, but not identical, fund to stay invested.'] },

    { id: 'net', chap: 'Example', type: 'stack', kick: 'Example · this year, in thousands of dollars · DEMO-A and DEMO-B are made up', unit: 60,
      cols: [{ x: 420, w: 380, label: 'Short-term gains', at: [0, .3], parts: [{ v: 6, col: UP, label: 'Gains $6,000', at: [0, .6] }] },
        { x: 1120, w: 380, label: 'Losses you harvest', at: [1, .3], parts: [{ v: 4.5, col: DN, label: 'DEMO-A −$4,500', at: [1, .6] }, { v: 3, col: '#a8505a', label: 'DEMO-B −$3,000', at: [1, 2] }] }],
      extra: (t, c) => tag(960, 300, 'net loss: $1,500', GOLD, { fs: 26, al: 'c', op: pr(t, at(c, 2) + .3, .5) }),
      beats: ['Here is an example. This year you have six thousand dollars of short-term gains from swing trades, in a twenty-four percent bracket. Without harvesting, the tax is one thousand four hundred forty dollars.', 'Two positions are down: DEMO-A by forty-five hundred, and DEMO-B by three thousand. You sell both, and realize seventy-five hundred dollars of losses.', 'The losses cancel all six thousand of gains, and leave a net loss of fifteen hundred.'] },

    { id: 'saving', lsize: 35, chap: 'Example', type: 'formula', kick: 'Total saving this year', label: 'At a 24% bracket',
      formula: '$1,440 + $360 = $1,800', fsize: 130,
      lines: [{ html: 'Gains wiped out: $6,000 × 24% = <b style="color:var(--up)">$1,440</b> of tax gone', at: [0, .3] }, { html: 'Net loss under $3,000: $1,500 × 24% = <b style="color:var(--up)">$360</b> off income tax', at: [0, 4] }, { html: 'To stay invested: a similar fund, not identical. Wait <b style="color:var(--gold)">31 days</b> to rebuy.', at: [1, .3] }],
      beats: ['That fifteen hundred is under the three thousand dollar limit, so it lowers your ordinary income: three hundred sixty dollars less tax. Total saving this year: eighteen hundred dollars.', 'To stay invested, buy a similar fund that is not identical, and wait at least thirty-one days before buying DEMO-A or DEMO-B back.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'clock', h: 'Rebuying within 30 days', p: 'The wash sale rule postpones the loss.', col: DN, at: 1 },
        { icon: 'flag', h: 'Never getting back in', p: 'Plan the replacement before you sell.', col: DN, at: 2 },
        { icon: 'lock', h: 'Harvesting in an IRA or 401(k)', p: 'Nothing is taxed there, so nothing to harvest.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Buying the same stock back within thirty days. The wash sale rule postpones the loss you just harvested.', 'Selling a position you still believe in, and never getting back in. Plan the replacement before you sell.', 'And harvesting inside an IRA or a four oh one K. Gains and losses there are not taxed, so there is nothing to harvest.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'HARVEST <span style="color:var(--gold)">THE LOSERS</span>',
      items: [{ icon: 'scale', h: 'Losses cancel gains first', col: UP },
        { icon: 'cash', h: 'Up to $3,000 of net loss a year can offset regular income', col: GOLD },
        { icon: 'cal', h: 'Leftover losses carry forward to next year', col: INFO },
        { icon: 'clock', h: 'Don\'t rebuy the same stock within 30 days', col: DN }],
      beats: ['So, remember. Losses cancel gains first.', 'Up to three thousand dollars of net loss a year can offset regular income.', 'Leftover losses carry forward to next year.', 'And don\'t rebuy the same stock within thirty days, or the loss is deferred.'] },
  ],
});
