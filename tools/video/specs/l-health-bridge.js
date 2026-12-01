// Bridging the gap to Medicare (Health Care and Social Security · lesson 2). Restates the lesson (2026 figures as the lesson cites
// them; COBRA price is an example). Checked: 18 × 800 = 14,400; 50,000 ÷ 15,650 = 319%; 9.96% × 50,000 = 4,980 ÷ 12 = 415; 42 ×
// 415 = 17,430; 14,400 + 17,430 = 31,830; 60 × 415 = 24,900; 31,830 − 24,900 = 6,930.
VIDEO({
  id: 'l-health-bridge', label: 'Health Care and Social Security · Lesson 2', url: 'firedbunny.com/lessons/bridging-the-gap-to-medicare',
  endLine: 'Price every year of your bridge in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Health Care and Social Security · lesson 2', title: ['BRIDGING THE GAP ', 'TO MEDICARE'], size: 150,
      sub: 'Every year before 65 <span style="color:var(--gold)">needs a plan</span>',
      beats: ['Every year before sixty-five needs a health plan.', 'Price the whole bridge, before you pick your retirement date.'] },

    { id: 'options', chap: 'Your options', type: 'cards', head: 'YOUR OPTIONS <span style="color:var(--gold)">BEFORE 65</span>', perRow: 4, height: 420,
      cards: [{ icon: 'user', h: 'A spouse\'s plan', p: 'Often the cheapest bridge.', col: UP, at: [0, .3] },
        { icon: 'building', h: 'COBRA', p: 'Up to 18 months, at up to 102% of full cost.', col: GOLD, at: [0, 2.6] },
        { icon: 'shield', h: 'The marketplace', p: 'Capped as a share of income, under the line.', col: INFO, at: [1, .3] },
        { icon: 'x', h: 'Sharing ministries', p: 'Not insurance. Payment isn\'t guaranteed.', col: DN, at: [1, 4] }],
      beats: ['A spouse\'s workplace plan is often the cheapest bridge. COBRA keeps your old employer plan for up to eighteen months, at up to one hundred two percent of its full cost.', 'On the marketplace, under the four hundred percent line, the price is capped as a share of income, so age matters less. And health care sharing ministries are not insurance.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Maya retires at 60 · single, $50,000 of income · COBRA at $800 a month · cost to 65', max: 40000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'COBRA first', sub: '18 months, then marketplace', v: 31830, col: DN, at: [1, 3] }, { label: 'Marketplace from day one', sub: '60 months at $415', v: 24900, col: UP, at: [2, .3] }],
      notes: [{ html: 'About <b style="color:var(--up)">$6,900 less</b>. COBRA makes sense mid-treatment, or to keep doctors.', at: [2, 3.4], top: 250 }],
      beats: ['COBRA for the full eighteen months costs fourteen thousand four hundred.', 'At fifty thousand of income, the benchmark plan costs her nine point nine six percent: four fifteen a month, whatever her age. COBRA first, then the marketplace, totals about thirty-one eight hundred.', 'The marketplace from day one: twenty-four thousand nine hundred, about sixty-nine hundred less.'] },

    { id: 'hsa', chap: 'HSA and Medicare', type: 'cards', head: 'THE HSA, AND <span style="color:var(--gold)">MEDICARE AT 65</span>',
      cards: [{ icon: 'heart', h: 'HSA money', p: 'Pays COBRA and Medicare premiums, not marketplace.', col: UP, at: [0, .3] },
        { icon: 'cal', h: 'The 7-month window', p: 'Late Part B: +10% a year, for life.', col: DN, at: [1, .3] },
        { icon: 'eye', h: 'The 2-year lookback', p: 'Income at 63 sets premiums at 65.', col: GOLD, at: [1, 3.4] }],
      beats: ['HSA money cannot pay regular marketplace premiums, but it can pay COBRA, and Medicare premiums from sixty-five.', 'Sign up in the seven-month window around your sixty-fifth birthday. And Medicare premiums at sixty-five depend on your tax return from sixty-three, so a big conversion then raises them.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'building', h: 'COBRA by default', p: 'Price the marketplace first.', col: DN, at: 1 },
        { icon: 'clock', h: 'Dropping COBRA midyear', p: 'Usually wait for enrollment.', col: DN, at: 2 },
        { icon: 'x', h: 'A sharing ministry', p: 'As your only coverage.', col: DN, at: 3 },
        { icon: 'up', h: 'A big move at 63', p: 'Higher Medicare at 65.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing COBRA by default, without pricing the marketplace at your new, lower income.', 'Dropping COBRA midyear and expecting to switch. Ending it early on purpose usually means waiting for open enrollment.', 'Relying on a sharing ministry as your only coverage.', 'And doing a large Roth conversion or sale at sixty-three, and paying higher Medicare premiums at sixty-five.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PRICE <span style="color:var(--gold)">THE BRIDGE</span>',
      items: [{ icon: 'cal', h: 'Every year to 65: a plan and a price', col: GOLD },
        { icon: 'shield', h: 'Under the line, age matters less', col: INFO },
        { icon: 'building', h: 'COBRA: 18 months, up to 102%; HSA can pay it', col: UP },
        { icon: 'eye', h: 'Income at 63 sets Medicare at 65', col: DN }],
      beats: ['So, remember. List every year from your retirement date to sixty-five, and give each one a health plan and a price.', 'Under the four hundred percent line, the marketplace caps the benchmark premium as a share of income.', 'COBRA lasts up to eighteen months at up to one hundred two percent, and HSA money can pay it.', 'And Medicare premiums at sixty-five depend on your income at sixty-three.'] },
  ],
});
