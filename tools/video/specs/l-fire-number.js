// Your FIRE number (Your FIRE Number · lesson 3). Restates the lesson (the calculator's Couple preset, 5% real). Checked: 65,000 +
// 14,000 + 3,000 = 82,000; ÷ 0.04 = 2.05M; 210,000 × 85% = 178,500; 160,000 + 178,500 + 45,000 + 12,000 = 395,500 (19%);
// 395,500 + 45,000/yr at 5% → 2.05M in 17 years, 1.75M in 15; (82,000 − 28,000) ÷ 0.04 = 1.35M.
VIDEO({
  id: 'l-fire-number', label: 'Your FIRE Number · Lesson 3', url: 'firedbunny.com/lessons/your-fire-number',
  endLine: 'Work out yours in the FIRE number calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Your FIRE Number · lesson 3', title: ['YOUR ', 'FIRE NUMBER'], size: 220,
      sub: 'Money that can pay your spending,<br><span style="color:var(--gold)">for the rest of your life</span>',
      beats: ['Your FIRE number is the invested money that can pay your yearly spending, after other income.', 'For the rest of your life.'] },

    { id: 'formula', chap: 'The formula', type: 'formula', kick: 'The formula', label: 'FIRE number',
      formula: '(SPENDING − OTHER INCOME) ÷ RATE', fsize: 96,
      lines: [{ html: '4% = 25× · 3.5% ≈ 28.6× · 3.25% ≈ 30.8×', at: [0, 4] }, { html: 'Stop at 40, last 50+ years: research points to <b style="color:var(--gold)">3.25–3.5%</b>', at: [1, .3] }],
      beats: ['Your FIRE number is yearly spending minus other yearly income, divided by your withdrawal rate. At four percent, that is twenty-five times; at three and a half, about twenty-nine times.', 'The four percent rule comes from thirty-year retirements. If you stop at forty, your money may need to last fifty years or more, and research points to roughly three and a quarter to three and a half percent.'] },

    { id: 'count', chap: 'Count your net worth carefully', type: 'versus', kick: 'Only money you can actually spend counts',
      left: { h: 'Count', icon: 'check', col: UP, at: 0, items: ['Taxable, Roth and HSA, fully', 'Pre-tax at about 85%', 'Minus debts you\'ll still owe'] },
      right: { h: 'Usually leave out', icon: 'x', col: DN, at: 1, items: ['Home equity you\'ll keep living in', 'Emergency cash', 'Cars and belongings'] },
      beats: ['Count taxable, Roth and HSA money fully. Pre-tax money is taxed when it comes out, so some people count it at about eighty-five percent. Subtract debts you will still owe.', 'Usually leave out home equity, emergency cash, cars and belongings. Counting the house is the most common way people fool themselves: you cannot buy groceries with a living room.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a couple at 38 · today\'s dollars, 5% after inflation',
      steps: [{ n: 'SPEND', h: '$82,000 a year', p: 'Living $65K, health $14K, taxes $3K.', col: DN, at: [0, .3] },
        { n: 'NUMBER', h: '$2.05M', p: '$82,000 ÷ 0.04.', col: GOLD, at: [0, 3.4] },
        { n: 'HAVE', h: '$395,500', p: 'About 19% of the way.', col: INFO, at: [1, .3] },
        { n: 'SS', h: '$1.75M', p: '$1.35M + a $400K bridge to 67.', col: UP, at: [2, .3] },
        { n: 'WHEN', h: '≈ 15 years', p: 'Saving $45,000 a year.', col: UP, at: [3, .3] }],
      beats: ['Living costs, health insurance and taxes come to eighty-two thousand a year. At four percent, their FIRE number is two point oh five million.', 'They count taxable, pre-tax at eighty-five percent, Roth and HSA: three hundred ninety-five thousand five hundred, leaving out emergency cash and home equity. About nineteen percent of the way.', 'With no earnings after their early fifties, a fair Social Security estimate is twenty-eight thousand a year. Long-run need drops to one point three five million, plus a bridge of about four hundred thousand until sixty-seven.', 'Saving forty-five thousand a year, they reach one point seven five million in about fifteen years.'] },

    { id: 'ss', chap: 'Social Security', type: 'cards', head: 'OTHER INCOME <span style="color:var(--gold)">LOWERS IT</span>',
      cards: [{ icon: 'cash', h: 'Rent, part-time work', p: 'Reduces what the portfolio must pay.', col: UP, at: [0, .3] },
        { icon: 'shield', h: 'Social Security', p: 'Starts at 62 at the earliest: plan a bridge.', col: INFO, at: [0, 3] },
        { icon: 'warn', h: 'Your SSA estimate', p: 'Assumes you keep working. Stopping early lowers it.', col: DN, at: [1, .3] }],
      beats: ['Rent or steady part-time work reduces what your portfolio must pay. Social Security helps too, but starts at sixty-two at the earliest, so you need a bridge.', 'And your S S A statement assumes you keep working until you claim. Stopping early fills your record with zero years, and lowers the benefit.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'house', h: 'Counting the house', p: 'Or cash you\'ll never spend.', col: DN, at: 1 },
        { icon: 'percent', h: '4% for 50 years', p: 'With no plan to cut back.', col: DN, at: 2 },
        { icon: 'clock', h: 'No bridge', p: 'Social Security starts at 62+.', col: DN, at: 3 },
        { icon: 'heart', h: 'No health or taxes', p: 'In retirement spending.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Counting equity in a home you plan to keep, or emergency cash you will never spend.', 'Using four percent for a fifty-year retirement, with no plan to cut spending in bad years.', 'Forgetting the gap between retiring and Social Security.', 'And leaving health insurance and taxes out of retirement spending.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'YOUR <span style="color:var(--gold)">NUMBER</span>',
      items: [{ icon: 'target', h: '(Spending − other income) ÷ withdrawal rate', col: GOLD },
        { icon: 'percent', h: 'Long retirements: 3.25–3.5% is the cautious range', col: INFO },
        { icon: 'shield', h: 'Social Security lowers it, but needs a bridge', col: UP },
        { icon: 'house', h: 'Count money you can spend. Leave out the house.', col: DN }],
      beats: ['So, remember. Your FIRE number is spending minus other income, divided by your withdrawal rate.', 'For long retirements, three and a quarter to three and a half percent is the cautious range. Four percent works better with flexible spending.', 'Social Security lowers the number, but needs a bridge until it starts, and an early stop lowers the benefit.', 'And count invested money you can spend. Treat pre-tax money as partly taxed, and leave out the house.'] },
  ],
});
