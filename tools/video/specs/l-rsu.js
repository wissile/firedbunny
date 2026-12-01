// RSUs: taxes at vest and when to sell (Company Benefits · lesson 5). Restates the lesson (2026 federal brackets, single).
// Example: Sam, $220,000 salary, 400 RSUs at $150. Checked: 400 × 150 = 60,000; 220,000 − 16,100 = 203,900 (above 201,775);
// 263,900: 52,325 × 32% = 16,744 + 7,675 × 35% = 2,686 → 19,430; 22% × 60,000 = 13,200; (1.45% + 0.9%) × 60,000 = 1,410;
// 14,610 ÷ 150 ≈ 98 shares sold; 19,430 − 13,200 = 6,230; 60,000 − 19,430 − 1,410 = 39,160.
VIDEO({
  id: 'l-rsu', label: 'Company Benefits · Lesson 5', url: 'firedbunny.com/lessons/rsus-taxes-at-vest-and-when-to-sell',
  endLine: 'Plan your next vest with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 5', title: ['RSUS: TAXES AT VEST ', 'AND WHEN TO SELL'], size: 128,
      sub: 'Pay that arrives as shares.<br>Holding them is <span style="color:var(--gold)">a fresh bet</span>.',
      beats: ['RSUs are pay that arrives as shares.', 'They are taxed when they vest, and holding them is a fresh bet on one stock.'] },

    { id: 'what', chap: 'How they work', type: 'timeline', kick: 'A restricted stock unit: a promise of shares on set vesting dates', head: 'FOUR YEARS, <span style="color:var(--gold)">ONE-YEAR CLIFF</span>',
      steps: [{ n: 'GRANT', h: 'No tax', p: 'A promise of shares.', col: MUT, at: [0, .3] },
        { n: 'MONTH 12', h: 'A quarter vests', p: 'Then the rest every quarter.', col: INFO, at: [0, 2.4] },
        { n: 'VEST', h: 'Taxed as pay', p: 'Like a cash bonus. Basis = that day\'s price.', col: GOLD, at: [1, .3] },
        { n: 'SALE', h: 'Only the move after', p: 'A capital gain or loss.', col: UP, at: [1, 3.4] }],
      beats: ['A common schedule is four years with a one-year cliff: nothing for twelve months, then a quarter of the grant, then the rest every quarter. Leave before a date, and the unvested units are gone.', 'At vest, the shares\' market value is taxed as pay, exactly like a cash bonus. Your cost basis is the price that day, so when you sell, only the move after vest is a capital gain or loss.'] },

    { id: 'gap', chap: 'The withholding gap', type: 'formula', kick: 'Employers usually withhold a flat 22% on vesting shares (37% above $1 million)', label: 'Sell to cover',
      formula: '22% WITHHELD ≠ YOUR BRACKET', fsize: 110,
      lines: [{ html: 'In the 24%, 32% or 35% bracket, the rest is due in April', at: [0, 4] }, { html: 'Fix: save the gap, raise withholding, or pay estimates', at: [1, .3] }],
      beats: ['Employers usually withhold federal tax on vesting shares at a flat twenty-two percent, often by quietly selling some shares. If your real top bracket is twenty-four, thirty-two or thirty-five percent, that is not enough, and the rest is due in April.', 'The fixes: move the gap into savings at each vest, raise your withholding, or make estimated payments.'] },

    { id: 'test', lsize: 38, chap: 'Hold or sell?', type: 'formula', kick: 'If this vest were paid as a cash bonus, would you spend it all on your employer\'s stock?', label: 'The bonus test',
      formula: 'SELLING AT VEST ≈ NO EXTRA TAX', fsize: 104,
      lines: [{ html: 'Many planners: keep any one stock under about 10% of net worth', at: [1, .3] }, { html: 'Count RSUs, ESPP shares, options, and company stock in the 401(k)', at: [1, 3.4] }],
      beats: ['Ask yourself: if this vest were a cash bonus, would you spend it all on your employer\'s stock? If not, selling at vest is the same decision, and it adds almost no tax, because the price barely moved since it was taxed.', 'Holding ties your savings to the company that already pays your salary. Many planners suggest keeping any single stock under about ten percent of your net worth.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Sam, single, $220,000 salary · 400 RSUs vest at $150 = $60,000 · 2026 federal', max: 30000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Tax actually owed', sub: '32% and 35% brackets', v: 19430, col: DN, at: [0, .4] }, { label: 'Withheld at 22%', sub: '≈ 98 shares sold to cover', v: 13200, col: GOLD, at: [1, .3] }, { label: 'Due in April', sub: 'saved the day shares land', v: 6230, col: INFO, at: [2, .3] }],
      notes: [{ html: 'He sells the rest at $150 into an index fund, and keeps about <b style="color:var(--up)">$39,160</b>', at: [3, .3], top: 250 }],
      beats: ['The sixty thousand dollar vest is added to Sam\'s pay. Already in the thirty-two percent bracket, it is taxed at thirty-two and thirty-five percent: about nineteen thousand four hundred of federal income tax.', 'Payroll withholds twenty-two percent, thirteen thousand two hundred, plus Medicare, by selling about ninety-eight of the four hundred shares.', 'The gap, about sixty-two hundred dollars, is due in April. Sam moves it to savings the day the shares land.', 'Then Sam sells the remaining shares at their cost basis, with no extra tax, and puts the money in an index fund: about thirty-nine thousand kept, with no surprise bill.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: '"22% covers it"', p: 'Not above the 22% bracket.', col: DN, at: 1 },
        { icon: 'lock', h: 'Holding every vest', p: 'Selling at vest adds no tax.', col: DN, at: 2 },
        { icon: 'cal', h: '"Taxed when sold"', p: 'Taxed as pay at vest.', col: DN, at: 3 },
        { icon: 'receipt', h: 'A $0 cost basis', p: 'Taxed twice.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Assuming the twenty-two percent withheld covers the tax. Above the twenty-two percent bracket, you owe the difference in April.', 'Holding every vest because selling feels like losing money. Selling at vest adds no tax, and holding is a new bet on one stock.', 'Thinking the shares are taxed only when sold. The value is taxed as pay on the vest date, whether you sell or not.', 'And ignoring a zero dollar cost basis on your tax form, and paying tax on the vest value a second time.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TAXED <span style="color:var(--gold)">AT VEST</span>',
      items: [{ icon: 'cal', h: 'Taxed as pay at vest. Basis is that day\'s price.', col: GOLD },
        { icon: 'percent', h: 'A flat 22% withheld is often too little', col: DN },
        { icon: 'cash', h: 'Selling at vest costs almost no extra tax', col: UP },
        { icon: 'pie', h: 'Keep your employer\'s stock a small slice', col: INFO }],
      beats: ['So, remember. RSUs are taxed as pay on the vest date, and your cost basis is that day\'s price.', 'Withholding is a flat twenty-two percent, often too little at higher incomes.', 'Selling right at vest costs almost no extra tax.', 'And keep any one stock, especially your employer\'s, to a small slice of your net worth.'] },
  ],
});
