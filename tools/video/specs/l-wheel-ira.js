// Run the wheel in an IRA (Smart Taxes · lesson 6). Restates the lesson (made-up returns). Checked: 8% × 71% = 5.68%;
// 50,000 × 1.0568^15 = 114,515; 50,000 × 1.08^15 = 158,608; difference 44,094; × 78% = 123,715; 158,608 ÷ 114,515 = 1.385.
VIDEO({
  id: 'l-wheel-ira', label: 'Smart Taxes · Lesson 6', url: 'firedbunny.com/lessons/run-the-wheel-in-an-ira',
  endLine: 'Weigh the trade-offs in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Smart Taxes · lesson 6', title: ['RUN THE WHEEL ', 'IN AN IRA'], size: 180,
      sub: 'Compound with <span style="color:var(--gold)">no yearly tax bill</span>',
      beats: ['Wheel income is mostly short-term, and taxed like salary.', 'Inside a Roth IRA, it compounds without any yearly tax bill.'] },

    { id: 'which', chap: 'Roth or traditional', type: 'cards', head: 'THREE PLACES <span style="color:var(--gold)">TO RUN IT</span>',
      cards: [{ icon: 'check', h: 'Roth IRA', p: 'No tax on trades, none on qualified withdrawals.', col: UP, at: [0, .3] },
        { icon: 'clock', h: 'Traditional IRA', p: 'No tax on trades. Withdrawals taxed as income.', col: GOLD, at: [0, 5] },
        { icon: 'bank', h: 'Taxable', p: 'Taxed yearly, but losses deduct and money is free.', col: INFO, at: [1, .3] }],
      beats: ['Most brokers allow cash-secured puts and covered calls in IRAs, with no margin. A Roth IRA pays no tax on trades, and none on qualified withdrawals after fifty-nine and a half. A traditional IRA taxes every withdrawal as income instead.', 'A taxable account is taxed every year, but losses are deductible, and the money is available any time.'] },

    { id: 'trade', chap: 'The trade-offs', type: 'cards', head: 'THE <span style="color:var(--down)">TRADE-OFFS</span>',
      cards: [{ icon: 'lock', h: 'Contribution limits', p: '$7,500 in 2026: one $75 put ties it all up.', col: DN, at: [0, .3] },
        { icon: 'x', h: 'Losses don\'t help', p: 'A bad year is just a smaller balance.', col: DN, at: [1, .3] },
        { icon: 'hourglass', h: 'Access', p: 'Early withdrawals: a 10% penalty plus tax.', col: GOLD, at: [1, 3] }],
      beats: ['The 2026 IRA limit is seventy-five hundred dollars. One cash-secured put with a seventy-five dollar strike ties up all of it. Bigger balances usually come from a rollover.', 'Losses inside an IRA never reach your tax return. And withdrawals before fifty-nine and a half generally face a ten percent penalty plus tax.'] },

    { id: 'wash', chap: 'The wash-sale trap', type: 'formula', kick: 'The IRA wash-sale trap · Rev. Rul. 2008-5', label: 'A loss in taxable + an IRA buy within 30 days',
      formula: 'THE LOSS IS GONE FOR GOOD', fsize: 104,
      lines: [{ html: 'Check what your IRA bought in the 30 days before', at: [1, .3] }, { html: 'Never wheel a stock you just sold at a loss elsewhere', at: [1, 3] }],
      beats: ['Sell a stock at a loss in your taxable account, then buy it, or get assigned on a put on it, in your IRA within thirty days. That is a wash sale, and the loss cannot be added to the IRA\'s basis.', 'So check what your IRA bought before you harvest, and never wheel a stock in your IRA that you just sold at a loss elsewhere.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $50,000 wheel for 15 years · 8% a year, 29% tax on short-term gains in taxable · made-up', max: 200000, fmt: (v) => '$' + Math.round(v / 100) / 10 + 'K',
      items: [{ label: 'Taxable', sub: 'keeps 5.68% a year', v: 114500, col: DN, at: [0, .3] }, { label: 'Traditional IRA', sub: 'after 22% on withdrawal', v: 123700, col: GOLD, at: [2, .3] }, { label: 'Roth IRA', sub: 'the full 8% compounds', v: 158600, col: UP, at: [1, .3] }],
      notes: [{ html: 'The Roth ends <b style="color:var(--up)">about 39% bigger</b> than taxable, with the same trades', at: [3, .3], top: 250 }],
      beats: ['In a taxable account, each year\'s eight percent is short-term, so twenty-nine percent goes to tax. You keep five point six eight percent a year: about one hundred fourteen thousand five hundred after fifteen years.', 'In a Roth IRA the full eight percent compounds: about one hundred fifty-eight thousand six hundred.', 'A traditional IRA reaches the same balance, but withdrawals are taxed. At twenty-two percent, you keep about one hundred twenty-three thousand seven hundred, still ahead.', 'The Roth ends about thirty-nine percent bigger. The catch: fifty thousand dollars takes years of contributions, or a rollover.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: 'Assigned after a loss', p: 'Within 30 days: gone for good.', col: DN, at: 1 },
        { icon: 'lock', h: 'A pricey stock, small IRA', p: 'The whole account in one position.', col: DN, at: 2 },
        { icon: 'x', h: 'Deducting a bad year', p: 'IRA losses never reach your return.', col: DN, at: 3 },
        { icon: 'hourglass', h: 'Withdrawing early', p: 'A 10% penalty plus tax.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Getting assigned in an IRA on a stock you sold at a loss in your taxable account within thirty days. That loss is lost for good.', 'Wheeling a high-priced stock with a small IRA, which ties the whole account to one or two positions.', 'Expecting to deduct a bad year in an IRA.', 'And withdrawing early to fund trades elsewhere, paying a ten percent penalty plus tax.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'NO YEARLY <span style="color:var(--gold)">TAX BILL</span>',
      items: [{ icon: 'receipt', h: 'Taxable loses a slice of every year\'s gain to tax', col: DN },
        { icon: 'check', h: 'Roth: trades and qualified withdrawals tax-free', col: UP },
        { icon: 'shield', h: 'Puts and covered calls, but no margin, no loss deductions', col: GOLD },
        { icon: 'warn', h: 'Never let your IRA buy a stock you just sold at a loss', col: INFO }],
      beats: ['So, remember. Wheel income is mostly short-term, so a taxable account loses a slice of every year\'s gain to tax.', 'In a Roth IRA, the trades and qualified withdrawals are tax-free. A traditional IRA taxes withdrawals instead.', 'IRAs allow cash-secured puts and covered calls, but no margin, and losses do not count for tax.', 'And never let your IRA buy a stock you just sold at a loss elsewhere: the loss disappears.'] },
  ],
});
