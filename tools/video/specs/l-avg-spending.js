// Find your real spending (Your FIRE Number · lesson 2). Restates the lesson (made-up family). Checked: 2,400 + 1,100 + 500 + 350
// + 400 + 250 = 5,000 → 60,000; 2,200 + 4,000 + 1,500 + 1,400 + 3,500 = 12,600; 28,000 ÷ 10 + 5,000 ÷ 5 = 3,800; 76,400; 16,400 ÷
// 76,400 = 21%, ÷ 60,000 = 27%; 16,400 × 25 = 410,000.
VIDEO({
  id: 'l-avg-spending', label: 'Your FIRE Number · Lesson 2', url: 'firedbunny.com/lessons/find-your-real-spending',
  endLine: 'Count your own year in the spending calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Your FIRE Number · lesson 2', title: ['FIND YOUR ', 'REAL SPENDING'], size: 180,
      sub: 'A full year, including the bills<br>that come <span style="color:var(--gold)">once a decade</span>',
      beats: ['Your FIRE number is built on spending.', 'So use a full year of real numbers, including bills that come once a year, or once a decade.'] },

    { id: 'lies', chap: 'Why a month lies', type: 'cards', head: 'THREE WAYS TO <span style="color:var(--gold)">FIND IT</span>',
      cards: [{ icon: 'search', h: 'Look back 12 months', p: 'A year of bank and card transactions. The most honest.', col: UP, at: [1, .3] },
        { icon: 'book', h: 'Track forward', p: 'Three months, plus the yearly costs you know.', col: INFO, at: [1, 3.6] },
        { icon: 'layers', h: 'Build it up', p: 'Monthly costs plus every irregular cost.', col: GOLD, at: [1, 6] }],
      beats: ['Most months look calm. Then the car needs tires, the insurance renews, December arrives and the water heater dies. A typical month can miss ten to twenty-five percent of what you really spend.', 'Download a year of transactions and add them up: the most honest number. Or track for three months and add the yearly costs. Or build it up, cost by cost.'] },

    { id: 'lumpy', lsize: 38, chap: 'Annualize the lumpy costs', type: 'formula', kick: 'Divide each irregular cost by how many years it lasts', label: 'A car every 10 years',
      formula: '$28,000 ÷ 10 = $2,800 A YEAR', fsize: 104,
      lines: [{ html: 'Appliances and electronics: $5,000 every 5 years = $1,000 a year', at: [0, 3.4] }, { html: 'Save it monthly in a <b style="color:var(--gold)">sinking fund</b>', at: [1, .3] }],
      beats: ['Divide each irregular cost by how many years it lasts. A twenty-eight thousand dollar car every ten years is twenty-eight hundred a year. Five thousand of appliances every five years is a thousand a year.', 'Move that money aside monthly, into a sinking fund, so the bill never becomes a crisis.'] },

    { id: 'example', chap: 'Example', type: 'stack', kick: 'Example · the family that thought it spent $5,000 a month', unit: 0.0055,
      cols: [{ x: 420, w: 380, label: 'The budget', at: [0, .3], parts: [{ v: 60000, col: INFO, label: 'Typical month × 12: $60,000', at: [0, .6] }] },
        { x: 1120, w: 380, label: 'The real year', at: [1, .3], parts: [{ v: 60000, col: INFO, label: 'Monthly: $60,000', at: [1, .6] }, { v: 12600, col: GOLD, label: 'Yearly bills: $12,600', at: [1, 2] }, { v: 3800, col: DN, label: 'Long-cycle: $3,800', at: [2, .3] }] }],
      extra: (t, c) => tag(960, 300, 'missed $16,400 a year = $410,000 of FIRE number', GOLD, { fs: 24, al: 'c', op: pr(t, at(c, 3) + .3, .5) }),
      beats: ['A family adds up a typical month: five thousand dollars, or sixty thousand a year.', 'Then the yearly bills: insurance, travel, holidays and gifts, car and home repairs. Twelve thousand six hundred more.', 'Then the long-cycle costs: a car every ten years, appliances every five. Thirty-eight hundred more.', 'True spending is seventy-six thousand four hundred. At twenty-five times, the sixteen thousand four hundred they missed is four hundred ten thousand dollars of FIRE number.'] },

    { id: 'adjust', chap: 'Adjust for retirement', type: 'cards', head: 'ADJUST FOR <span style="color:var(--gold)">RETIREMENT</span>',
      cards: [{ icon: 'down', h: 'Goes away', p: 'Contributions, commuting, a paid-off mortgage.', col: UP, at: [0, .3] },
        { icon: 'house', h: 'Stays', p: 'Property tax, home insurance, repairs.', col: GOLD, at: [0, 3.4] },
        { icon: 'up', h: 'Goes up', p: 'Health insurance, travel, taxes on withdrawals.', col: DN, at: [1, .3] }],
      beats: ['Retirement contributions, commuting and work clothes go away, and the mortgage payment if it will be paid off. But property tax, home insurance and repairs stay.', 'Health insurance goes up, often the biggest new cost before Medicare. Then add a cushion, often about ten percent.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: 'A calm month', p: 'Missing yearly and decade bills.', col: DN, at: 1 },
        { icon: 'house', h: 'No mortgage, no costs', p: 'Tax, insurance, repairs stay.', col: DN, at: 2 },
        { icon: 'heart', h: 'Leaving out health', p: 'Your employer pays it today.', col: DN, at: 3 },
        { icon: 'coin', h: 'Counting contributions', p: 'They stop when work stops.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using a calm month as your budget, and forgetting yearly and once-a-decade bills.', 'Dropping the mortgage, but also forgetting the property tax, insurance and repairs that stay.', 'Leaving out health insurance, because an employer pays most of it today.', 'And counting retirement contributions as spending. They stop when you stop working.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'COUNT <span style="color:var(--gold)">THE WHOLE YEAR</span>',
      items: [{ icon: 'search', h: '12 months of real transactions', col: UP },
        { icon: 'layers', h: 'Annualize lumpy costs; save for them monthly', col: GOLD },
        { icon: 'heart', h: 'Some costs end; health insurance and taxes begin', col: INFO },
        { icon: 'target', h: 'Each $1,000 a year ≈ $25,000 of FIRE number', col: VIOLET }],
      beats: ['So, remember. Use twelve months of real transactions when you can.', 'Annualize lumpy costs: divide each by how many years it lasts, and save for it monthly.', 'Adjust for retirement: some costs end, health insurance and taxes begin.', 'And every thousand dollars a year of spending adds about twenty-five thousand to your FIRE number.'] },
  ],
});
