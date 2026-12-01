// Your retirement plan on one page (Early or Late Retirement · lesson 2). Restates the lesson (the planner's "Mid-career couple"
// preset). Checked: 320,000 + 70,000 + 90,000 + 25,000 = 505,000; 180,000 × 5% = 9,000; + 30,000 = 39,000; 100,000 ÷ 0.95 =
// 105,263 = 5.9% of 1.78M (5.6% before tax); 4,200 × 12 = 50,400; 72 ÷ 2.5 = 28.8 years.
VIDEO({
  id: 'l-retire-plan', label: 'Early or Late Retirement · Lesson 2', url: 'firedbunny.com/lessons/your-retirement-plan-on-one-page',
  endLine: 'Fill in your five numbers in the retirement planner',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Early or Late Retirement · lesson 2', title: ['YOUR RETIREMENT PLAN ', 'ON ONE PAGE'], size: 120,
      sub: 'Five numbers, <span style="color:var(--gold)">once a year</span>',
      beats: ['Five numbers decide almost every retirement plan.', 'Put them on one page, and update them once a year.'] },

    { id: 'five', chap: 'Five numbers', type: 'cards', head: 'THE FIVE <span style="color:var(--gold)">NUMBERS</span>', perRow: 5, height: 360,
      cards: [{ icon: 'bank', h: 'What you have', p: 'By account type.', col: INFO, at: [0, .3] },
        { icon: 'coin', h: 'What you add', p: 'Including the match.', col: UP, at: [0, 2.4] },
        { icon: 'percent', h: 'Real return', p: 'After inflation.', col: GOLD, at: [0, 4] },
        { icon: 'basket', h: 'What you\'ll spend', p: 'In today\'s dollars.', col: DN, at: [1, .3] },
        { icon: 'shield', h: 'Guaranteed income', p: 'Social Security, pension.', col: VIOLET, at: [1, 3] }],
      beats: ['What you have, split by account type. What you add each year, including any match. And your return after inflation.', 'What you will spend in retirement, in today\'s dollars. And guaranteed income: Social Security, a pension, rent. Get your Social Security estimate at s s a dot gov.'] },

    { id: 'dollars', chap: 'Today\'s dollars', type: 'versus', kick: 'Two things that make a balance look bigger than it is',
      left: { h: 'Future dollars', icon: 'clock', col: GOLD, at: 0, items: ['At 2.5% inflation, prices double in ≈ 29 years', 'A future $2M may buy what $1M buys now', 'Plan in today\'s dollars'] },
      right: { h: 'Pre-tax dollars', icon: 'receipt', col: DN, at: 1, items: ['$1M pre-tax is not $1M to spend', 'Roth and HSA: tax-free', 'Taxable: gains only, no age rules'] },
      beats: ['At two and a half percent inflation, prices double in about twenty-nine years. A future two million dollars may buy what one million buys now, so plan in today\'s dollars.', 'And pre-tax money is taxed as income when it comes out: a million dollars pre-tax is not a million to spend. Roth money comes out tax-free, and taxable money has no age rules.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · the planner\'s mid-career couple · 6.5% return, 2.5% inflation',
      steps: [{ n: 'AGE 40', h: '$505,000', p: 'Pre-tax, Roth, taxable and HSA.', col: INFO, at: [0, .3] },
        { n: 'SAVE', h: '$39,000 a year', p: '$30,000 + a $9,000 match.', col: UP, at: [1, .3] },
        { n: 'AGE 56', h: '≈ $1.78M', p: 'In today\'s dollars.', col: GOLD, at: [2, .3] },
        { n: '56–66', h: '≈ 5.9% a year', p: '$100,000 of spending, plus tax.', col: DN, at: [3, .3] },
        { n: 'AGE 67', h: '$50,400 a year', p: 'Social Security: half their spending.', col: UP, at: [4, .3] }],
      beats: ['Both forty, they have five hundred five thousand dollars across four kinds of accounts.', 'They save thirty thousand a year, and get a nine thousand dollar match.', 'Retiring at fifty-six, they have about one point seven eight million, in today\'s dollars.', 'From fifty-six to sixty-six, they spend a hundred thousand a year with no Social Security: about five point nine percent of savings, including tax.', 'At sixty-seven, Social Security pays half their spending. The plan lasts past ninety-five, with about five hundred forty thousand to spare.'] },

    { id: 'rate', chap: 'The withdrawal rate', type: 'formula', kick: 'Read the withdrawal rate', label: 'First-year withdrawal ÷ savings',
      formula: '≈ 4% HELD UP HISTORICALLY', fsize: 104,
      lines: [{ html: 'Higher bridge years can work if Social Security follows', at: [0, 4] }, { html: 'One steady return: test lower returns, and a crash early', at: [1, .3] }],
      beats: ['Your first-year withdrawal divided by your savings is your withdrawal rate. In U S history, about four percent, raised with inflation, lasted thirty years through almost every period.', 'The planner uses one steady return. Real markets swing, and a crash in your first years hurts most. Use it to find the direction, then stress-test it.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Pre-tax as all yours', p: 'Tax comes out of every dollar.', col: DN, at: 1 },
        { icon: 'clock', h: 'Mixing dollars', p: 'Today\'s vs future.', col: DN, at: 2 },
        { icon: 'up', h: 'A high return as a promise', p: 'Test lower returns.', col: DN, at: 3 },
        { icon: 'cal', h: 'Plan once, never update', p: 'Re-run it every year.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating a pre-tax balance as all yours. Income tax comes out of every dollar you withdraw.', 'Mixing today\'s and future dollars, so a big future number looks safer than it is.', 'Using a high steady return as if it were a promise. Test lower returns too.', 'And building the plan once, and never updating it.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ONE PAGE, <span style="color:var(--gold)">ONCE A YEAR</span>',
      items: [{ icon: 'layers', h: 'Savings, saving rate, real return, spending, guaranteed income', col: GOLD },
        { icon: 'clock', h: 'Plan in today\'s dollars', col: INFO },
        { icon: 'receipt', h: 'Pre-tax, Roth, HSA and taxable are not equal', col: DN },
        { icon: 'percent', h: 'Near 4% has held up; re-run it every year', col: UP }],
      beats: ['So, remember. Five numbers decide most plans: savings, saving rate, return after inflation, spending, and guaranteed income.', 'Plan in today\'s dollars.', 'Pre-tax, Roth, HSA and taxable money are not equal once taxes are counted.', 'A first-year withdrawal near four percent has held up historically. And re-run the plan every year.'] },
  ],
});
