// Retire at 55, 62, 67 or 70? (Early or Late Retirement · lesson 1). Restates the lesson (made-up saver, today's dollars, 4% real).
// Checked: 400,000 × 1.04^10 + 25,000 annuity = 892,250 (55); 1,371,598 (62); 1,804,167 (67); 2,107,482 (70); 2,400 × 12 × 0.70
// = 20,160; 60,000 − 20,160 = 39,840; 28,800 × 1.24 = 35,712; 60,000 − 35,712 = 24,288.
VIDEO({
  id: 'l-retire-age', label: 'Early or Late Retirement · Lesson 1', url: 'firedbunny.com/lessons/retire-at-55-62-67-or-70',
  endLine: 'Test your own dates in the retirement planner',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Early or Late Retirement · lesson 1', title: ['RETIRE AT 55, 62, ', '67 OR 70?'], size: 150,
      sub: 'The biggest lever <span style="color:var(--gold)">in any plan</span>',
      beats: ['Each extra year of work adds a year of saving, and removes a year to fund.', 'And it grows Social Security for life.'] },

    { id: 'four', chap: 'Four things the date decides', type: 'cards', head: 'FOUR THINGS <span style="color:var(--gold)">THE DATE DECIDES</span>', perRow: 4, height: 420,
      cards: [{ icon: 'coin', h: 'Years of saving', p: 'More money, and more compounding.', col: UP, at: [0, .3] },
        { icon: 'hourglass', h: 'Years to fund', p: 'Retire at 55, plan to 95: 40 years.', col: GOLD, at: [0, 3] },
        { icon: 'shield', h: 'Social Security', p: '70% at 62, 100% at 67, 124% at 70.', col: INFO, at: [1, .3] },
        { icon: 'heart', h: 'Health insurance', p: 'Medicare starts at 65.', col: VIOLET, at: [1, 4] }],
      beats: ['Every year you work, you add money and give it another year to compound. And it removes a year to fund: retire at fifty-five and plan to ninety-five, and your money must last forty years.', 'Social Security pays seventy percent of your full benefit at sixty-two, one hundred percent at sixty-seven, and one hundred twenty-four percent at seventy. And Medicare starts at sixty-five.'] },

    { id: 'early', chap: 'The bridge years', type: 'versus', kick: 'Early and late',
      left: { h: 'Retiring early', icon: 'clock', col: GOLD, at: 0, items: ['Penalty-free access before 59½', 'Rule of 55, Roth contributions, taxable', 'Health insurance until 65'] },
      right: { h: 'Retiring late', icon: 'up', col: UP, at: 1, items: ['More contributions, more growth', 'Social Security +8% a year to 70', 'But keep a plan B'] },
      beats: ['Early retirees must bridge two gaps: reaching their money without the ten percent penalty before fifty-nine and a half, and paying for health insurance until sixty-five.', 'Working later helps three ways at once, and Social Security grows eight percent a year from sixty-seven to seventy. But plenty of people stop earlier than planned, so make sure an earlier date still works.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · 45, $400,000 saved, $25,000 a year, 4% after inflation · savings at retirement, today\'s dollars', max: 2500000, fmt: (v) => '$' + (v / 1e6).toFixed(2) + 'M',
      items: [{ label: 'Retire at 55', sub: 'runs out at 81', v: 892250, col: DN, at: [0, .3] }, { label: 'Retire at 62', sub: '174% funded', v: 1371598, col: GOLD, at: [2, .3] }, { label: 'Retire at 67', sub: 'withdraws $31,200 a year', v: 1804167, col: UP, at: [3, .3] }, { label: 'Retire at 70', sub: 'withdraws $24,288 a year', v: 2107482, col: UP, at: [3, 3.4] }],
      beats: ['She plans to spend sixty thousand a year, and expects twenty-four hundred a month of Social Security at sixty-seven. Retire at fifty-five, and savings reach about eight hundred ninety thousand.', 'Claiming at sixty-two pays seventy percent: about twenty thousand a year. With health insurance to buy before sixty-five, her money runs out at eighty-one.', 'Retire at sixty-two instead, and seven more years of saving lift the pot to about one point three seven million. She needs about seven hundred eighty-seven thousand.', 'At sixty-seven, her full benefit cuts withdrawals to thirty-one thousand a year. At seventy, Social Security grows to one hundred twenty-four percent.'] },

    { id: 'long', chap: 'Plan for a long life', type: 'cards', head: 'PLAN FOR <span style="color:var(--gold)">A LONG LIFE</span>',
      cards: [{ icon: 'hourglass', h: 'To 95 at least', p: 'A plan that works to 85 can fail at 92.', col: GOLD, at: [0, .3] },
        { icon: 'shield', h: 'Delay Social Security', p: 'Cheap insurance: the bigger check never runs out.', col: UP, at: [0, 3.4] },
        { icon: 'sliders', h: 'The middle path', p: 'Part-time work in your late 50s and early 60s.', col: INFO, at: [1, .3] }],
      beats: ['Plan to at least ninety-five. Delaying Social Security is one of the cheapest ways to insure a long life, because the larger check never runs out.', 'And retirement does not have to be a cliff. Even twenty thousand a year of part-time earnings cuts what you withdraw when a market drop would hurt most.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'hourglass', h: 'Planning to the average', p: 'Plan to 95 or beyond.', col: DN, at: 1 },
        { icon: 'heart', h: 'Forgetting health cover', p: 'Until Medicare at 65.', col: DN, at: 2 },
        { icon: 'shield', h: 'Claiming at 62 by default', p: 'About 30% smaller, for life.', col: DN, at: 3 },
        { icon: 'warn', h: 'No plan B', p: 'Health or a layoff can end it early.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Planning only to average life expectancy. Many people live well past it.', 'Forgetting the health insurance bill between your last day of work and Medicare at sixty-five.', 'Claiming Social Security at sixty-two by default. It locks in a check about thirty percent smaller for life.', 'And counting on working until seventy, with no plan B if your career ends earlier.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE BIGGEST <span style="color:var(--gold)">LEVER</span>',
      items: [{ icon: 'coin', h: 'One more year: more saved, less to fund, more Social Security', col: UP },
        { icon: 'heart', h: 'Before 65: health cover. Before 59½: penalty-free access.', col: GOLD },
        { icon: 'shield', h: '70% at 62, 100% at 67, 124% at 70, for life', col: INFO },
        { icon: 'hourglass', h: 'Plan to at least 95', col: VIOLET }],
      beats: ['So, remember. Each extra year of work adds a year of saving, removes a year to fund, and grows Social Security.', 'Retiring before sixty-five means paying for health insurance, and before fifty-nine and a half, planning penalty-free access.', 'Social Security pays seventy percent at sixty-two, one hundred at sixty-seven, and one hundred twenty-four at seventy, for life.', 'Plan for the money to last to at least ninety-five. And part-time work in the early years is a powerful middle path.'] },
  ],
});
