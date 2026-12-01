// Where your extra money should go (Investing for Decades · lesson 4). Restates the lesson (October 2026 yields; 2026
// 0% capital-gains thresholds). Example: a $15,000 bonus. Checked: 5,000 × 4.2% = 210; 10,000 × 0.06% = 6; 10,000 + 300/month
// for 25 years at 7%/12 ≈ 300,300; 10,000 + 90,000 = 100,000 put in.
VIDEO({
  id: 'l-extra-money', label: 'Investing for Decades · Lesson 4', url: 'firedbunny.com/lessons/where-your-extra-money-should-go',
  endLine: 'Sort your own money by date in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Investing for Decades · lesson 4', title: ['WHERE YOUR EXTRA ', 'MONEY SHOULD GO'], size: 144,
      sub: 'Soon: safe. Years away:<br>low-cost stock funds, <span style="color:var(--gold)">automatically</span>.',
      beats: ['Money you need soon stays safe.', 'Money you will not touch for years goes into low-cost stock funds, automatically.'] },

    { id: 'date', chap: 'Match money to the date', type: 'timeline', kick: 'After the order: cushion, match, debt, emergency fund, HSA and Roth, max the 401(k), then taxable', head: 'MATCH THE MONEY <span style="color:var(--gold)">TO THE DATE</span>',
      steps: [{ n: 'UNDER 2 YEARS', h: 'Cash', p: 'High-yield savings ≈ 4.0–4.3%, T-bills 4.26%.', col: INFO, at: [0, 4] },
        { n: '2–5 YEARS', h: 'Mostly bonds', p: 'CDs or a Treasury ladder, little stock.', col: GOLD, at: [2, 0.3] },
        { n: '5–10 YEARS', h: 'A balanced mix', p: '', col: VIOLET, at: [2, 2.4] },
        { n: '10+ YEARS', h: 'Stock index funds', p: 'Low-cost, like a total world fund.', col: UP, at: [2, 4] }],
      beats: ['First, the order: a starter cushion, the full match, high-interest debt, a full emergency fund, an HSA and Roth IRA, max the four oh one K, then a taxable account.', 'Then match the money to the date. Money you need within two years stays in cash or Treasury bills.', 'Two to five years: mostly bonds, CDs, or a Treasury ladder. Five to ten years: a balanced mix. And ten years or more: mostly low-cost stock index funds.'] },

    { id: 'taxable', chap: 'A taxable account', type: 'cards', head: 'A TAXABLE <span style="color:var(--gold)">BROKERAGE ACCOUNT</span>',
      cards: [{ icon: 'bank', h: 'Any large broker', p: 'Vanguard, Fidelity, Schwab, or J.P. Morgan at Chase.', col: INFO, at: [0, .3] },
        { icon: 'globe', h: 'One simple fund', p: 'VTWAX at Vanguard, or its ETF twin VT almost anywhere.', col: UP, at: [0, 3] },
        { icon: 'receipt', h: 'Taxes', p: '0% on long-term gains up to $49,450 single, $98,900 joint.', col: GOLD, at: [1, .3] }],
      beats: ['Any large broker works, including J P Morgan Self-Directed Investing if you bank at Chase, with no commission on online stock and ETF trades. A simple choice: a total world fund, at Vanguard or as its ETF twin almost anywhere.', 'In a taxable account, you pay tax on dividends and on gains when you sell. Qualified dividends and long-term gains get the zero, fifteen or twenty percent rates. Keep turnover low.'] },

    { id: 'automate', chap: 'Automate it', type: 'versus', kick: 'Set a recurring transfer and investment for the day after payday',
      left: { h: 'Lump sum now', icon: 'bolt', col: UP, at: 1, items: ['Markets rise more often than fall', 'Usually ends ahead'] },
      right: { h: 'Spread it out', icon: 'cal', col: GOLD, at: 1, items: ['Wins if prices drop early', 'Easier first step', 'Set the schedule, then stick to it'] },
      beats: ['Set a recurring transfer and investment for the day after payday, and raise it by one percent of pay with every raise. Automation removes the two things that ruin returns: forgetting, and reacting to headlines.', 'For a windfall, investing it all at once usually ends ahead, because markets rise more often than they fall. Spreading it out wins when prices drop early. If spreading it out is what gets you invested, set the schedule in advance, and stick to it.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a $15,000 bonus after tax · cushion and tax-advantaged accounts already full', max: 350000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Car money, next year', sub: 'high-yield savings: ≈ $210 a year', v: 5000, col: INFO, at: [0, .4] }, { label: 'Long run: VT', sub: '0.06% fee: ≈ $6 a year', v: 10000, col: GOLD, at: [1, .3] }, { label: 'Put in over 25 years', sub: '+ $300 a month', v: 100000, col: '#56627e', at: [2, .3] }, { label: 'After 25 years at 7%', sub: '', v: 300300, col: UP, at: [2, 3] }],
      beats: ['You split the bonus by date. Five thousand is for a car you will replace next year, so it goes into a high-yield savings account: about two hundred ten dollars of interest.', 'Ten thousand is for the long run, so you buy a total world ETF in a taxable account, with no commission. Its fee costs about six dollars a year.', 'Then you set three hundred dollars a month after payday. At seven percent a year, it grows to about three hundred thousand dollars in twenty-five years, from a hundred thousand put in.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Soon money in stocks', p: 'Needed in a year or two.', col: DN, at: 1 },
        { icon: 'bank', h: 'Cash in checking', p: 'Average savings ≈ 0.6%.', col: DN, at: 2 },
        { icon: 'cal', h: 'Waiting for the right time', p: 'Months or years.', col: DN, at: 3 },
        { icon: 'receipt', h: 'Pricey managed accounts', p: 'One index fund would do.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Putting money you need in a year or two into stocks.', 'Leaving a large cash pile in checking, when good savings accounts pay about four percent.', 'Waiting months or years for the right time to invest a windfall.', 'And paying for a managed account with high fees, when one low-cost index fund would do the job.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BY DATE, <span style="color:var(--gold)">AUTOMATICALLY</span>',
      items: [{ icon: 'layers', h: 'Cushion, match, debt, emergency, HSA/Roth, 401(k), then taxable', col: GOLD },
        { icon: 'cal', h: 'Short-term money in cash or T-bills, long-term in stock funds', col: INFO },
        { icon: 'globe', h: 'VTWAX or VT: the world in one fund', col: UP },
        { icon: 'clock', h: 'Automate it. Any plan you keep beats waiting.', col: VIOLET }],
      beats: ['So, remember. The order: a cushion, the full match, high-interest debt, a full emergency fund, an HSA and Roth IRA, max the four oh one K, then taxable investing.', 'Short-term money goes in cash or T-bills, and long-term money in low-cost stock funds.', 'A total world fund gives you the world in one fund.', 'And automate the transfer and the purchase. A lump sum usually beats spreading out, but any plan you stick to beats waiting.'] },
  ],
});
