// The 0% capital gains bracket (Taxes in Early Retirement · lesson 2). Restates the lesson (2026 rules; 2026 ACA, poverty line for
// two 21,150). Checked: 49,450 − 30,000 = 19,450; 32,200 + 24,800 = 57,000 → 2,480; 32,200 + 100,800 = 133,000 → 2,480 + 9,120
// = 11,600 (8.7%); 24,000 + 4,000 = 28,000 = 132%; 2.1% × 28,000 = 588; 78,000 − 32,200 = 45,800; 98,900 − 45,800 = 53,100;
// 78,000 = 369%; 9.96% × 78,000 = 7,769; − 588 ≈ 7,200 = 14% of 50,000; 4,400 + 4,500 = 8,900.
VIDEO({
  id: 'l-zero-bracket', label: 'Taxes in Early Retirement · Lesson 2', url: 'firedbunny.com/lessons/0-percent-capital-gains-bracket',
  endLine: 'Fill your own empty years in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Taxes in Early Retirement · lesson 2', title: ['THE 0% CAPITAL ', 'GAINS BRACKET'], size: 150,
      sub: 'Low-income years are <span style="color:var(--gold)">a tax gift</span>',
      beats: ['Years with little income are a tax gift.', 'Fill them on purpose, with zero percent gains, or Roth conversions taxed at ten to twelve percent.'] },

    { id: 'harvest', chap: 'Gain harvesting', type: 'cards', head: 'GAIN <span style="color:var(--gold)">HARVESTING</span>',
      cards: [{ icon: 'up', h: 'Sell winners', p: 'Pay 0% if the gain fits the band.', col: UP, at: [0, .3] },
        { icon: 'layers', h: 'Buy straight back', p: 'Wash sales only block losses.', col: INFO, at: [0, 3.4] },
        { icon: 'target', h: 'Basis resets', p: 'Single, $30,000 income: ≈ $19,450 of room.', col: GOLD, at: [1, .3] }],
      beats: ['The standard deduction and low brackets reset every January, and room you do not use is gone. So sell investments that have gone up, and buy them straight back. The wash-sale rule only blocks losses.', 'You pay zero percent on the gain, and your basis resets higher. A single person with thirty thousand of taxable income can realize about nineteen thousand four hundred fifty of gains at zero.'] },

    { id: 'convert', chap: 'Roth conversions', type: 'bars', kick: 'Roth conversion tax · married, no other income, 2026', max: 15000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Convert $32,200', sub: 'the standard deduction', v: 0, col: UP, at: [0, 4] }, { label: 'Convert $57,000', sub: 'top of the 10% bracket', v: 2480, col: INFO, at: [1, .3] }, { label: 'Convert $133,000', sub: 'top of 12%: 8.7% average', v: 11600, col: GOLD, at: [1, 3] }],
      beats: ['A Roth conversion is taxed as ordinary income now, so the money grows tax-free after. For a couple, the first thirty-two thousand two hundred is tax-free.', 'Up to fifty-seven thousand, twenty-four eighty of tax. Up to one hundred thirty-three thousand, eleven thousand six hundred: eight point seven percent.', 'Paying ten to twelve percent now beats twenty-two or more later, if large required withdrawals would push you higher.'] },

    { id: 'compete', lsize: 34, chap: 'They compete for room', lsize: 38, type: 'formula', kick: 'Conversions sit underneath, and push gains up', label: 'Once gains spill into 15%, the next conversion dollar costs',
      formula: '12% + 15% ≈ 27%', fsize: 140,
      lines: [{ html: 'Large pre-tax balance: convert in 10–12% first · small one: harvest gains', at: [1, .3] }],
      beats: ['Conversions and gains share the same room. Each dollar converted pushes a dollar of gains from the zero percent band into fifteen. Once that happens, an extra conversion dollar costs twelve plus fifteen percent: about twenty-seven.', 'A common rule of thumb: with a large pre-tax balance, convert in the ten to twelve percent brackets first; with a small one, harvest gains.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Dana and Lee, 52 and 50 · marketplace health insurance for two · 2026',
      steps: [{ n: 'SPEND', h: '$28,000 counts', p: 'Below the deduction. Tax $0. Medicaid range.', col: INFO, at: [0, .3] },
        { n: 'FILL', h: '$78,000 counts', p: '$20,000 converted, $30,000 harvested. Tax $0.', col: UP, at: [1, .3] },
        { n: 'HIDDEN', h: '≈ +$7,200', p: 'Benchmark share jumps to 9.96% of income.', col: DN, at: [2, .3] },
        { n: 'WORTH IT?', h: '$8,900 later', p: 'vs $7,200 now. A smaller move works better.', col: GOLD, at: [3, .3] }],
      beats: ['They spend sixty thousand from taxable savings. Only twenty-four thousand is gain, so with interest, the IRS counts twenty-eight thousand: below the deduction.', 'They convert twenty thousand to Roth, and harvest thirty thousand of gains. Income is now seventy-eight thousand, all gains inside the zero band. Federal tax: still zero.', 'But seventy-eight thousand is three hundred sixty-nine percent of the poverty line, so their health premium jumps by about seventy-two hundred: a hidden tax of about fourteen percent.', 'They expect to save about eighty-nine hundred later. A smaller move, or a year with workplace coverage, would work better.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: 'Harvesting losses at 0%', p: 'The loss is wasted.', col: DN, at: 1 },
        { icon: 'percent', h: 'Spilling into 15%', p: 'About 27% per dollar.', col: DN, at: 2 },
        { icon: 'heart', h: 'Ignoring subsidies', p: '10 to 18 cents a dollar.', col: DN, at: 3 },
        { icon: 'building', h: 'Forgetting the state', p: 'Even at $0 federal.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Harvesting losses in a year when your gains are taxed zero percent anyway.', 'Converting so much that gains spill into the fifteen percent band.', 'Ignoring health subsidies. Below the four hundred percent line, each extra dollar costs about ten to eighteen cents.', 'And forgetting the state, which may tax conversions even when federal tax is zero.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'USE IT <span style="color:var(--gold)">OR LOSE IT</span>',
      items: [{ icon: 'cal', h: 'Low-income years: pay 0 to 12%', col: GOLD },
        { icon: 'up', h: 'Harvest gains: sell and rebuy right away', col: UP },
        { icon: 'layers', h: 'Conversions sit underneath and push gains up', col: INFO },
        { icon: 'heart', h: 'Check subsidies, Medicare and state tax first', col: DN }],
      beats: ['So, remember. Low-income years are a use-it-or-lose-it chance to pay zero to twelve percent.', 'Gain harvesting: sell and rebuy right away. Wash sales only apply to losses.', 'Conversions and gains share the same room. Conversions sit underneath, and push gains up.', 'And check health subsidies, Medicare premiums and state tax before you fill the bands.'] },
  ],
});
