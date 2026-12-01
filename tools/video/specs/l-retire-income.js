// Turn savings into a paycheck (Early or Late Retirement · lesson 3). Restates the lesson (2026 brackets, made-up couple). Checked:
// 34,000 + 50,000 = 84,000; 50,000 − 32,200 = 17,800 × 10% = 1,780; 17,800 + 17,000 = 34,800 < 98,900; 50,000 + 17,000 = 67,000;
// + 17,000 = 84,000 < 84,600; 2,480 + 12% × 10,000 = 3,680; 3,680 − 1,780 = 1,900 = 11.2% of 17,000; 67,000 + 40,000 = 107,000.
VIDEO({
  id: 'l-retire-income', label: 'Early or Late Retirement · Lesson 3', url: 'firedbunny.com/lessons/turn-savings-into-a-paycheck',
  endLine: 'Compare withdrawal orders in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Early or Late Retirement · lesson 3', title: ['TURN SAVINGS ', 'INTO A PAYCHECK'], size: 150,
      sub: 'Social Security is the floor.<br>Withdrawals <span style="color:var(--gold)">fill the gap</span>.',
      beats: ['In retirement, you build your own paycheck. Social Security is the floor.', 'And withdrawals fill the gap, in an order that keeps lifetime taxes low.'] },

    { id: 'order', chap: 'Which account first?', type: 'cards', head: 'WHICH ACCOUNT <span style="color:var(--gold)">FIRST?</span>',
      cards: [{ icon: 'layers', h: 'Taxable first', p: 'The classic order. Can leave a huge pre-tax pile.', col: INFO, at: [0, .3] },
        { icon: 'percent', h: 'Fill the low brackets', p: 'Pre-tax up to a line, often the 12% bracket.', col: GOLD, at: [0, 4] },
        { icon: 'check', h: 'Roth last', p: 'No RMDs, tax-free: big costs, or heirs.', col: UP, at: [1, .3] }],
      beats: ['Taxable first, then pre-tax, then Roth, is the classic order. But it can leave a huge pre-tax balance that later meets RMDs and Social Security tax at once. Filling the low brackets each year, in the gap years before Social Security, often cuts lifetime tax.', 'Keep Roth money for last: it has no RMDs, and comes out tax-free.'] },

    { id: 'buckets', chap: 'The bucket plan', type: 'timeline', kick: 'Spend from cash, refill from stocks after good years, from bonds after bad', head: 'THE BUCKET <span style="color:var(--gold)">PLAN</span>',
      steps: [{ n: 'CASH', h: '1 to 2 years', p: 'High-yield savings, T-bills.', col: UP, at: [0, .3] },
        { n: 'BONDS', h: '2 to 5 more years', p: 'Short-term, high-quality.', col: INFO, at: [0, 3] },
        { n: 'STOCKS', h: 'The rest', p: 'For long-term growth.', col: GOLD, at: [0, 5] }],
      beats: ['Keep one to two years of spending in cash, two to five more in short-term bonds, and the rest in stocks. You spend from cash. After good years, refill from stocks; after bad years, from bonds.', 'The value is behavioral: you never have to sell stocks in a crash. Buckets add no return on their own.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · married, both 62, spending $84,000 · ACA plan until 65 · Social Security at 67',
      steps: [{ n: 'SPEND', h: '$84,000', p: '$34,000 brokerage + $50,000 IRA.', col: INFO, at: [0, .3] },
        { n: 'TAX', h: '$1,780', p: 'All in the 10% bracket. Gains at 0%.', col: UP, at: [1, .3] },
        { n: 'CLIFF', h: '$84,600', p: 'ACA subsidies end above it. MAGI: $67,000.', col: DN, at: [2, .3] },
        { n: 'CONVERT', h: '$17,000', p: 'Costs $1,900: about 11%.', col: GOLD, at: [3, .3] }],
      beats: ['Until sixty-seven there is no Social Security, so all eighty-four thousand comes from savings: thirty-four thousand from the brokerage account, and fifty thousand from the IRA.', 'After the standard deduction, their ordinary income is all in the ten percent bracket: seventeen eighty of tax. And their gains are taxed at zero percent.', 'Their modified income is sixty-seven thousand. Above eighty-four thousand six hundred, the marketplace health subsidy ends completely. A forty thousand dollar conversion could cost them thousands a year.', 'So they convert seventeen thousand to Roth, staying under the cliff. It costs nineteen hundred dollars, about eleven percent, and shrinks the RMDs that start at seventy-five.'] },

    { id: 'annuity', chap: 'Annuities and dividends', type: 'versus', kick: 'Buying a paycheck, and a myth',
      left: { h: 'A simple annuity (SPIA)', icon: 'shield', col: UP, at: 0, items: ['Income for life', 'But the money is gone for good', 'Avoid complex, high-fee kinds'] },
      right: { h: '"Only spend dividends"', icon: 'x', col: DN, at: 1, items: ['The price drops by the payout', 'Concentrates you in a few industries', 'Spend from total return'] },
      beats: ['A single-premium immediate annuity turns a lump sum into income for life, but the money is gone for good. The cheapest inflation-protected annuity is delaying Social Security.', 'Only spending dividends feels safe, but a dividend is part of your return paid out. Spend from total return: dividends, interest, and selling a little when needed.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: 'Crossing the ACA cliff', p: 'The whole subsidy, gone.', col: DN, at: 1 },
        { icon: 'clock', h: 'Pre-tax last by default', p: 'RMDs, IRMAA, all at once.', col: DN, at: 2 },
        { icon: 'receipt', h: 'A complex annuity', p: 'High fees, surrender charges.', col: DN, at: 3 },
        { icon: 'down', h: 'Next year\'s cash in stocks', p: 'A crash forces you to sell low.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Converting or withdrawing so much before sixty-five that income crosses the ACA subsidy cliff.', 'Leaving all pre-tax money for last, then facing RMDs, taxable Social Security and IRMAA at once.', 'Buying a complex annuity with high fees after a sales pitch.', 'And keeping next year\'s spending money in stocks, so a crash forces you to sell low.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BUILD YOUR <span style="color:var(--gold)">PAYCHECK</span>',
      items: [{ icon: 'shield', h: 'Social Security and pensions are the floor', col: INFO },
        { icon: 'percent', h: 'Fill the low brackets in the gap years', col: GOLD },
        { icon: 'cash', h: 'One to two years of spending in cash', col: UP },
        { icon: 'scale', h: 'Spend from total return', col: VIOLET }],
      beats: ['So, remember. Social Security and pensions are the floor, and savings fill the gap.', 'Withdrawal order changes lifetime tax: filling the low brackets in the gap years often beats taxable-first.', 'Hold one to two years of spending in cash, so you never have to sell stocks in a crash.', 'A simple annuity or delaying Social Security can buy lifetime income. And spend from total return.'] },
  ],
});
