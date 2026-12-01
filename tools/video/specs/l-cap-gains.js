// Short vs long-term gains (Taxes for Traders · lesson 1). Restates the lesson (US federal rules as the lesson states them).
// Example: 100 DEMO bought at $50 on March 1, 2025; $90 on January 15, 2026; bracket 24%, long-term 15%.
// Checked: (90 − 50) × 100 = 4,000; × 24% = 960; × 15% = 600; 960 − 600 = 360.
VIDEO({
  id: 'l-cap-gains', label: 'Taxes for Traders · Lesson 1', url: 'firedbunny.com/lessons/short-vs-long-term-gains',
  endLine: 'Work out your own holding period in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Taxes for Traders · lesson 1', title: ['SHORT VS ', 'LONG-TERM GAINS'], size: 170,
      sub: 'Hold a winner more than one year,<br>and the US taxes it at a <span style="color:var(--gold)">lower rate</span>',
      beats: ['Hold a winner more than one year, and the US taxes the gain at a lower, long-term rate.', 'A capital gain is the profit from selling something for more than you paid. You owe tax only when you sell. That is called realizing the gain.'] },

    { id: 'rule', chap: 'The one-year line', type: 'versus', kick: 'US federal rules · general education, not tax advice',
      left: { h: '1 year or less: short-term', icon: 'clock', col: DN, at: 0, items: ['Taxed like your salary: 10% to 37%', 'Day trades, swing trades', 'Most option premium'] },
      right: { h: 'More than 1 year: long-term', icon: 'cal', col: UP, at: 1, items: ['Taxed at 0%, 15% or 20%', 'The rate depends on your income', 'Same gain, a lower rate'] },
      beats: ['Held one year or less, it is a short-term gain, taxed like your salary, at ten to thirty-seven percent. Day trades, swing trades and most option premium are short-term.', 'Held more than one year, it is a long-term gain, taxed at zero, fifteen or twenty percent, depending on your income.'] },

    { id: 'when', chap: 'When tax is owed', type: 'cards', head: 'WHEN <span style="color:var(--gold)">TAX IS OWED</span>',
      cards: [{ icon: 'cash', h: 'When you sell', p: 'Not while you hold. Selling realizes the gain.', col: GOLD, at: [0, .3] },
        { icon: 'lock', h: 'IRA and Roth IRA', p: 'Trades inside them are not taxed each time you sell.', col: UP, at: [0, 3] },
        { icon: 'user', h: 'Your own situation', p: 'Talk to a tax professional.', col: INFO, at: [1, .3] }],
      beats: ['So tax is owed when you sell, not while you hold. And trades inside an IRA or a Roth IRA are not taxed each time you sell.', 'This is general education about US federal rules, not tax advice. Talk to a tax professional about your own situation.'] },

    { id: 'dates', chap: 'Example', type: 'timeline', kick: 'Example · 100 shares of DEMO, a made-up stock · 24% bracket, 15% long-term rate',
      steps: [{ n: 'MAR 1, 2025', h: 'Buy at $50', p: '100 shares.', col: INFO, at: [0, .3] },
        { n: 'JAN 15, 2026', h: '$90: a $4,000 gain', p: '($90 − $50) × 100. Held less than a year.', col: DN, at: [1, .3] },
        { n: 'MAR 2, 2026', h: 'Long-term from here', p: 'The holding period starts the day after you buy.', col: UP, at: [2, .3] }],
      beats: ['Here is an example. You bought one hundred shares of DEMO at fifty dollars on March first, 2025.', 'On January fifteenth, 2026, they trade at ninety dollars. The gain is forty dollars times a hundred: four thousand dollars. But you have held less than a year, so it is short-term.', 'The holding period starts the day after you buy, so selling on March second, 2026, or later, makes the gain long-term.'] },

    { id: 'tax', chap: 'Example', type: 'bars', kick: 'Tax on the same $4,000 gain', max: 1500, fmt: (v) => '$' + Math.round(v),
      items: [{ label: 'Sell January 15', sub: 'short-term · × 24%', v: 960, col: DN, at: [0, .4] }, { label: 'Sell March 2', sub: 'long-term · × 15%', v: 600, col: UP, at: [0, 3.4] }],
      notes: [{ html: 'Waiting about six weeks saves <b style="color:var(--gold)">$360</b>, if the price holds up', at: [1, .3], top: 250 }],
      beats: ['Sell today, and the tax is four thousand times twenty-four percent: nine hundred sixty dollars. Sell in March at the same price, and it is four thousand times fifteen percent: six hundred.', 'Waiting saves three hundred sixty dollars, as long as the price holds up. Weigh that against how far the stock could fall in the next six weeks.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'cal', h: 'Selling days too early', p: 'Check the purchase date before you sell a big winner.', col: DN, at: 1 },
        { icon: 'down', h: 'Letting tax decide everything', p: 'A falling stock can cost far more than the tax.', col: DN, at: 2 },
        { icon: 'building', h: 'Forgetting state tax', p: 'Most states tax capital gains too.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Selling a few days before the one-year mark. Check the purchase date before you sell a big winner.', 'Letting tax decide everything. Holding a falling stock to save nine points of tax can cost far more than the tax.', 'And forgetting state tax. Most states tax capital gains too, at their own rates.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">ONE-YEAR</span> LINE',
      items: [{ icon: 'clock', h: 'Short-term, 1 year or less: taxed like income, 10% to 37%', col: DN },
        { icon: 'cal', h: 'Long-term, more than 1 year: 0%, 15% or 20%', col: UP },
        { icon: 'cash', h: 'Tax is owed when you sell, not while you hold', col: GOLD },
        { icon: 'lock', h: 'Retirement accounts like IRAs don\'t tax each trade', col: INFO }],
      beats: ['So, remember. Short-term, one year or less, is taxed like income: ten to thirty-seven percent.', 'Long-term, more than one year, is taxed at zero, fifteen or twenty percent.', 'Tax is owed when you sell, not while you hold.', 'And retirement accounts like IRAs don\'t tax each trade.'] },
  ],
});
