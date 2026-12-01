// Your full FIRE plan (Stress-Test Your Plan · lesson 4). Restates the lesson (2026 rules). Checked: 1.2M × 1.5% = 18,000;
// 62,000 × (1 − 700/1,200) = 25,833; 43,833 − 32,200 = 11,633; 43,833 ÷ 21,150 = 207%; 6.87% × 43,833 = 3,011; + 32,200 =
// 76,033 = 359%; 9.96% × 76,033 = 7,573; 7,573 − 3,010 = 4,563 = 14% of 32,200.
VIDEO({
  id: 'l-fire-planner', label: 'Stress-Test Your Plan · Lesson 4', url: 'firedbunny.com/lessons/your-full-fire-plan',
  endLine: 'Build your year-by-year plan in the FIRE planner',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Stress-Test Your Plan · lesson 4', title: ['YOUR FULL ', 'FIRE PLAN'], size: 210,
      sub: 'A yearly budget <span style="color:var(--gold)">for your money</span>',
      beats: ['A FIRE plan is a yearly budget for your money:', 'what you save, what you spend, which account pays, and what tax you owe.'] },

    { id: 'order', chap: 'The order the money comes out', type: 'timeline', kick: 'Today\'s dollars, returns after inflation, to 95', head: 'WHICH ACCOUNT <span style="color:var(--gold)">PAYS</span>',
      steps: [{ n: '1', h: 'Cash and taxable', p: 'Only the gain is taxed, often at 0%.', col: UP, at: [0, .3] },
        { n: '2', h: 'A Roth ladder', p: 'Convert up to the deduction: no tax.', col: GOLD, at: [1, .3] },
        { n: '3', h: 'Roth, then pre-tax', p: 'From 59½, or 55 under the Rule of 55.', col: INFO, at: [2, .3] },
        { n: '4', h: 'Social Security, HSA', p: 'From your claim age, and 65.', col: VIOLET, at: [2, 3.4] }],
      beats: ['Cash and the taxable account come first. When you sell, you only pay tax on the gain, and a couple\'s gains are taxed at zero percent while taxable income stays under ninety-eight thousand nine hundred.', 'At the same time, a Roth conversion ladder moves pre-tax money into Roth each year, often up to the standard deduction, so it costs no tax.', 'Then Roth contributions and seasoned conversions, then pre-tax money from fifty-nine and a half. And Social Security from your claim age.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a couple stops at 47 · $2.1M: $1.2M taxable ($700K basis), $700K pre-tax, $200K Roth',
      steps: [{ n: 'NEED', h: '$70,000 + health', p: 'About 3.8% of $2.1M.', col: INFO, at: [0, .3] },
        { n: 'INCOME', h: '$43,833', p: '$18,000 dividends + $25,833 of gain.', col: GOLD, at: [1, .3] },
        { n: 'TAX', h: '$0 federal', p: 'All inside the 0% band.', col: UP, at: [2, .3] },
        { n: 'HEALTH', h: '$3,010 a year', p: '207% of the poverty line.', col: UP, at: [3, .3] }],
      beats: ['They need seventy thousand a year for living, plus the marketplace health plan: about three point eight percent of two point one million.', 'The taxable account pays about eighteen thousand of dividends. They sell sixty-two thousand more, and only about twenty-five thousand eight hundred of that is gain.', 'After the standard deduction, eleven thousand six hundred is taxable, all inside the zero percent band. Federal tax: zero.', 'At about two hundred seven percent of the poverty line, they pay about three thousand a year for the benchmark health plan.'] },

    { id: 'convert', lsize: 38, chap: 'Conversions aren\'t free', type: 'formula', kick: 'Add a $32,200 Roth conversion · federal tax stays $0', label: 'Their benchmark premium',
      formula: '$3,010 → $7,573', fsize: 130,
      lines: [{ html: 'Income rises to $76,033: 359% of the poverty line, 9.96% of income', at: [0, 4] }, { html: 'Lost credit: <b style="color:var(--down)">$4,563</b>, about 14% of the amount converted', at: [1, .3] }],
      beats: ['Now they add a thirty-two thousand two hundred dollar Roth conversion. It uses up the standard deduction, and their gains still fit the zero percent band, so federal tax stays zero. But income rises to seventy-six thousand.', 'Their premium jumps to about seventy-five hundred. The tax-free conversion costs about forty-five hundred dollars of lost credit: fourteen percent of the amount converted.'] },

    { id: 'read', chap: 'Reading the result', type: 'cards', head: 'READING <span style="color:var(--gold)">THE RESULT</span>',
      cards: [{ icon: 'target', h: 'The earliest age', p: 'The first stop age where the plan lasts past 95.', col: GOLD, at: [0, .3] },
        { icon: 'warn', h: 'Test rough paths', p: 'Cautious, and a crash at the start.', col: DN, at: [0, 3.4] },
        { icon: 'shield', h: 'Realistic Social Security', p: 'An estimate that assumes you stop working.', col: INFO, at: [1, .3] }],
      beats: ['Your earliest age is the first stop age where the plan lasts past ninety-five. But an average return is a smooth line that real markets never follow, so test the cautious and crash paths, and give yourself slack.', 'And use a Social Security estimate that assumes you stop working at your stop age.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'Only the average', p: 'Test a crash in year one.', col: DN, at: 1 },
        { icon: 'heart', h: 'No health insurance', p: 'The 2026 cliff is back.', col: DN, at: 2 },
        { icon: 'lock', h: 'All money reachable', p: 'Pre-tax is hard before 59½.', col: DN, at: 3 },
        { icon: 'shield', h: 'Working-to-67 estimates', p: 'Early stops add zeros.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Planning with the average return only. Test a crash in year one.', 'Leaving out health insurance before sixty-five, or assuming the bigger 2021 to 2025 subsidies.', 'Counting all your money as reachable. A plan can have enough in total, and still run short of money you can use.', 'And using a Social Security estimate that assumes you work until sixty-seven.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'YEAR <span style="color:var(--gold)">BY YEAR</span>',
      items: [{ icon: 'cal', h: 'Today\'s dollars, returns after inflation', col: INFO },
        { icon: 'layers', h: 'Taxable first, with a Roth ladder; count lost credit', col: GOLD },
        { icon: 'percent', h: 'Up to $98,900 of taxable income: gains at 0%', col: UP },
        { icon: 'target', h: 'The earliest age that lasts past 95, plus slack', col: VIOLET }],
      beats: ['So, remember. Plan in today\'s dollars, with returns after inflation.', 'Spend cash and taxable money first while a Roth ladder converts pre-tax money, and count any lost health credit as part of the cost.', 'In 2026, a couple can have up to ninety-eight thousand nine hundred of taxable income with gains taxed at zero.', 'And your earliest stop age is where the plan lasts past ninety-five. Give it slack, and redo it every year.'] },
  ],
});
