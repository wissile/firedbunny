// The mega backdoor Roth (Company Benefits · lesson 3). Restates the lesson (2026 limits). Example: Priya, $20,000 a year
// after tax, converted each paycheck. Checked: 20,000 ÷ 26 = 769; (1.07^20 − 1) ÷ 0.07 = 40.995 → 819,900; − 400,000 =
// 419,900 growth; × 24% ≈ 100,800.
VIDEO({
  id: 'l-mega-backdoor', label: 'Company Benefits · Lesson 3', url: 'firedbunny.com/lessons/mega-backdoor-roth',
  endLine: 'Check your plan\'s rules with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 3', title: ['THE MEGA ', 'BACKDOOR ROTH'], size: 190,
      sub: 'Room <span style="color:var(--gold)">far bigger</span> than an IRA',
      beats: ['After-tax four oh one K money, converted to Roth, grows tax-free.', 'And the room for it can be far bigger than an IRA.'] },

    { id: 'needs', chap: 'What your plan needs', type: 'versus', kick: 'A Roth IRA allows $7,500 in 2026, and high earners can\'t contribute directly',
      left: { h: 'Your plan needs', icon: 'check', col: UP, at: 0, items: ['After-tax contributions (a third type)', 'In-plan Roth conversion', 'Or in-service withdrawals'] },
      right: { h: 'Where to look', icon: 'search', col: INFO, at: 2, items: ['"After-tax" in the plan documents', '"In-plan conversion"', 'Or ask HR'] },
      beats: ['A Roth IRA allows only seventy-five hundred dollars a year in 2026, and high earners cannot contribute directly. The mega backdoor uses your four oh one K instead.', 'Your plan needs after-tax contributions, a third type separate from pre-tax and Roth, and a way to move that money to Roth.', 'Search your plan documents for after-tax and in-plan conversion, or ask HR. Many large employers offer it. Many smaller plans do not.'] },

    { id: 'steps', chap: 'Step by step', type: 'timeline', kick: 'Step by step', head: 'FILL THE <span style="color:var(--gold)">ROOM</span>',
      steps: [{ n: '01', h: 'Max the normal', p: '$24,500, plus the full match.', col: GOLD, at: [0, .3] },
        { n: '02', h: 'Find the room', p: '$72,000 − deferrals − employer money.', col: INFO, at: [0, 2.6] },
        { n: '03', h: 'Set after-tax %', p: 'To fill it by year end.', col: UP, at: [0, 4.6] },
        { n: '04', h: 'Convert fast', p: 'Every paycheck if you can.', col: DN, at: [1, .3] }],
      beats: ['Max your normal deferral and get the full match. Work out your room: seventy-two thousand, minus your deferrals, minus all employer money. Then set an after-tax percentage that fills it by year end.', 'And convert fast. After-tax money left in the plan grows, and that growth is taxable when it comes out. Converting every paycheck keeps the taxable part close to zero.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Priya adds $20,000 a year after tax (≈ $769 a paycheck), converted the same day · 20 years at 7%', max: 1000000, fmt: (v) => '$' + Math.round(v / 1000) + 'K',
      items: [{ label: 'She puts in', sub: '20 × $20,000', v: 400000, col: INFO, at: [0, 3] }, { label: 'Tax-free growth', sub: 'all of it Roth', v: 419900, col: UP, at: [1, .3] }, { label: 'Total', sub: '$20,000 × 40.995', v: 819900, col: GOLD, at: [1, 3] }],
      notes: [{ html: 'Left unconverted, the growth taxed at 24%: about <b style="color:var(--down)">$100,800</b>', at: [2, .3], top: 250 }],
      beats: ['Priya maxes her deferral and match, leaving thirty-five thousand of room. She sets an after-tax contribution of twenty thousand a year, and the plan converts it to Roth each paycheck, so there are no taxable earnings.', 'After twenty years at seven percent, it grows to about eight hundred twenty thousand dollars. She put in four hundred thousand, so about four hundred twenty thousand is growth, all tax-free in retirement.', 'Left unconverted, that growth would be taxed as income: at twenty-four percent, about a hundred thousand dollars. Converting turns that into zero.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'No conversion option', p: 'Earnings pile up taxable.', col: DN, at: 1 },
        { icon: 'cal', h: 'Converting yearly', p: 'Tax on months of earnings.', col: DN, at: 2 },
        { icon: 'layers', h: 'After-tax = Roth deferral', p: 'Roth counts toward $24,500.', col: DN, at: 3 },
        { icon: 'warn', h: 'Forgetting the tests', p: 'High earners may get refunds.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Contributing after-tax money to a plan with no conversion or in-service withdrawal, so earnings pile up taxable.', 'Converting once a year or less, and paying tax on months of earnings.', 'Confusing after-tax contributions with Roth four oh one K deferrals. Roth deferrals count toward the twenty-four five limit. After-tax money does not.', 'And forgetting the plan may refund after-tax money to highly paid employees, if it fails nondiscrimination testing.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CONVERT <span style="color:var(--gold)">OFTEN</span>',
      items: [{ icon: 'layers', h: 'It fills the room up to the $72,000 total', col: GOLD },
        { icon: 'check', h: 'Needs after-tax money and a way to convert', col: UP },
        { icon: 'clock', h: 'Convert as often as you can', col: INFO },
        { icon: 'up', h: 'Several times more Roth money than an IRA allows', col: VIOLET }],
      beats: ['So, remember. The mega backdoor fills the room between your deferrals plus employer money, and the seventy-two thousand dollar total.', 'Your plan must allow after-tax contributions, and in-plan conversion or in-service withdrawals.', 'Convert as often as you can, so almost nothing is taxable.', 'And it can move several times more money into Roth each year than a Roth IRA allows.'] },
  ],
});
