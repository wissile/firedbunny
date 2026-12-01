// ESPP: the 15% discount (Company Benefits · lesson 6). Restates the lesson. Example: Ana, $100,000, 10% for six months,
// lookback, $40 → $50. Checked: 0.85 × 40 = 34; 50 ÷ 34 = 1.47 (+47%); 0.85 × 35 = 29.75; 35 ÷ 29.75 = 1.176 (+17.6%);
// 1.176² ≈ 1.38 (≈ 38% a year); 10% × 100,000 ÷ 2 = 5,000; 5,000 ÷ 34 = 147 shares = 4,998; × 50 = 7,350; gain 2,352;
// × 22% ≈ 517; 2,352 − 517 = 1,835.
VIDEO({
  id: 'l-espp', label: 'Company Benefits · Lesson 6', url: 'firedbunny.com/lessons/espp-the-15-percent-discount',
  endLine: 'Check your plan with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 6', title: ['ESPP: THE ', '15% DISCOUNT'], size: 190,
      sub: 'One of the best <span style="color:var(--gold)">low-risk returns</span> at work',
      beats: ['An ESPP lets you buy company stock below market price.', 'Buying and selling right away is one of the best low-risk returns at work.'] },

    { id: 'how', chap: 'How it works', type: 'cards', head: 'HOW AN ESPP <span style="color:var(--gold)">WORKS</span>',
      cards: [{ icon: 'cash', h: 'Payroll, after tax', p: 'A slice of each paycheck during an offering, often 6 months.', col: INFO, at: [0, .3] },
        { icon: 'percent', h: 'Up to 15% off', p: 'In a qualified plan. Capped at $25,000 of stock a year.', col: GOLD, at: [0, 3.4] },
        { icon: 'clock', h: 'The lookback', p: 'The discount on the lower of the first-day or purchase price.', col: UP, at: [1, .3] }],
      beats: ['An employee stock purchase plan takes a slice of each paycheck, after tax, during an offering period, often six months. On the purchase date it buys company shares at a discount, up to fifteen percent in a qualified plan.', 'Many plans add a lookback: the discount applies to the lower of the price on the first day, or on the purchase day.'] },

    { id: 'lookback', chap: 'The lookback', type: 'versus', kick: '85% of the lower price',
      left: { h: 'Stock rises $40 → $50', icon: 'up', col: UP, at: 0, items: ['You pay 85% × $40 = $34', 'Shares worth $50', 'A 47% gain'] },
      right: { h: 'Stock falls to $35', icon: 'down', col: GOLD, at: 1, items: ['You pay 85% × $35 = $29.75', 'Still 17.6% ahead'] },
      beats: ['If the stock went from forty to fifty dollars, you pay eighty-five percent of forty: thirty-four dollars, for shares worth fifty. A forty-seven percent gain.', 'If it fell to thirty-five, you pay eighty-five percent of thirty-five, and still start seventeen point six percent ahead.'] },

    { id: 'why', lsize: 36, chap: 'Why to enroll', type: 'formula', kick: 'Why most people should enroll', label: 'A 15% discount',
      formula: '1 ÷ 0.85 − 1 = +17.6%', fsize: 130,
      lines: [{ html: 'Over six months: about 38% a year · more, as money goes in gradually', at: [0, 4] }, { html: 'Sell on purchase day: very little stock risk', at: [1, .3] }],
      beats: ['A fifteen percent discount is an instant seventeen point six percent gain on your money, before any price move. Over six months, that works out to about thirty-eight percent a year, and more, because your money goes in gradually.', 'If you sell on purchase day, you take very little stock risk. Enroll if you can live on the smaller paycheck, or start at a lower percentage.'] },

    { id: 'tax', chap: 'How the sale is taxed', type: 'versus', kick: 'Report the adjusted cost basis from Form 3922, or the discount is taxed twice',
      left: { h: 'Disqualifying sale', icon: 'cash', col: GOLD, at: 0, items: ['Including selling right away', 'The discount is taxed as pay', 'Usually nothing withheld: save for April'] },
      right: { h: 'Qualifying sale', icon: 'clock', col: INFO, at: 1, items: ['2 years from start, 1 from purchase', 'More of the gain is long-term', 'But two years in one stock'] },
      beats: ['Selling right away is a disqualifying sale: the discount at purchase is taxed as pay. Employers usually withhold nothing on it, so set aside the tax for April.', 'Holding for a qualifying sale, two years from the start and one year from purchase, saves some tax, but means two years with a big piece of savings in one stock. For most people, selling right away wins on risk.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Ana earns $100,000, puts in 10% for six months, sells on purchase day',
      steps: [{ n: 'SIX MONTHS', h: '$5,000 put in', p: '10% of $100,000, halved.', col: INFO, at: [0, .3] },
        { n: 'PURCHASE', h: '147 shares at $34', p: '85% of $40, with the lookback: $4,998.', col: GOLD, at: [1, .3] },
        { n: 'SAME DAY', h: 'Sold at $50', p: '$7,350: a $2,352 gain, 47%.', col: UP, at: [2, .3] },
        { n: 'TAX', h: 'About $517', p: 'At 22%. About $1,835 kept.', col: DN, at: [3, .3] }],
      beats: ['Over six months, Ana contributes five thousand dollars.', 'The stock is forty on the first day and fifty on purchase day. With the lookback she pays thirty-four, buying a hundred forty-seven shares.', 'She sells them the same day, for seventy-three fifty: a twenty-three fifty-two gain, forty-seven percent.', 'Taxed as pay at twenty-two percent, that is about five hundred seventeen dollars, leaving about eighteen hundred thirty-five in six months. And she reports a cost basis of fifty dollars, not thirty-four, so the gain is not taxed twice.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: '"I can\'t pick stocks"', p: 'You aren\'t picking.', col: DN, at: 1 },
        { icon: 'lock', h: 'Always holding', p: 'A big chunk in one stock.', col: DN, at: 2 },
        { icon: 'receipt', h: 'The broker\'s basis', p: 'Taxed twice on the discount.', col: DN, at: 3 },
        { icon: 'card', h: 'Card debt to fund it', p: 'Lower the percentage instead.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Skipping the plan because you cannot pick stocks. You are not picking: buying at a discount and selling right away is close to a sure gain.', 'Holding every purchase for the qualifying sale, and ending up with a big chunk of savings in one stock.', 'Using the broker\'s cost basis, and paying tax twice on the discount.', 'And contributing so much that you run up credit card debt to cover the smaller paycheck.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BUY AT A DISCOUNT, <span style="color:var(--gold)">SELL</span>',
      items: [{ icon: 'percent', h: '15% off is a 17.6% instant gain. A lookback can add more.', col: GOLD },
        { icon: 'cash', h: 'Selling on purchase day keeps the risk small', col: UP },
        { icon: 'scale', h: 'Disqualifying: discount taxed as pay. Qualifying: more long-term.', col: INFO },
        { icon: 'receipt', h: 'Report the adjusted basis from Form 3922', col: VIOLET }],
      beats: ['So, remember. A fifteen percent discount is a seventeen point six percent instant gain, and a lookback can make it much bigger.', 'Selling on purchase day keeps the stock risk small.', 'A disqualifying sale taxes the discount as pay. A qualifying sale makes more of the gain long-term.', 'And report the adjusted cost basis from Form 3922, to avoid double tax.'] },
  ],
});
