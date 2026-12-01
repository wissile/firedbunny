// The ten-year countdown (Early or Late Retirement · lesson 4). Restates the lesson (2026 limits). Checked: 24,500 + 8,000 = 32,500;
// 24,500 + 11,250 = 35,750; 7,500 + 1,100 = 8,600; 8,000 × 8 + 11,250 × 2 + 1,100 × 10 = 64,000 + 22,500 + 11,000 = 97,500.
VIDEO({
  id: 'l-retire-countdown', label: 'Early or Late Retirement · Lesson 4', url: 'firedbunny.com/lessons/ten-year-countdown',
  endLine: 'Work through the whole countdown in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Early or Late Retirement · lesson 4', title: ['THE TEN-YEAR ', 'COUNTDOWN'], size: 180,
      sub: 'Your biggest saving years,<br>and your <span style="color:var(--gold)">best chance to fix gaps</span>',
      beats: ['The last ten years before retirement are your biggest saving years.', 'And your best chance to fix gaps, while mistakes are still cheap.'] },

    { id: 'count', chap: 'The countdown', type: 'timeline', kick: 'Use the decade on purpose', head: 'THE <span style="color:var(--gold)">COUNTDOWN</span>',
      steps: [{ n: '10 YEARS', h: 'Catch-ups', p: 'Clear card debt. Check your Social Security record.', col: UP, at: [0, .3] },
        { n: '5 YEARS', h: 'The glide path', p: 'Shift gradually toward bonds and cash.', col: INFO, at: [1, .3] },
        { n: '2–3 YEARS', h: 'Test-drive', p: 'Live on the budget. Plan health cover.', col: GOLD, at: [2, .3] },
        { n: 'THE YEAR', h: 'Your paycheck', p: 'Think before rolling over a 401(k).', col: VIOLET, at: [3, .3] }],
      beats: ['Ten years out: from the year you turn fifty, add catch-up contributions. Clear high-interest debt while a paycheck still arrives, and check your Social Security record.', 'Five years out: start the glide path. A crash just before or after you retire does the most damage, so shift gradually.', 'Two to three years out: live on your planned retirement spending for a year, plan health insurance until sixty-five, and pick your Social Security age.', 'The year you retire: set up your paycheck. And think before rolling over a four oh one K: between fifty-five and fifty-nine and a half, the employer plan can be reached without the penalty.'] },

    { id: 'medicare', lsize: 34, lsize: 38, chap: 'Medicare', type: 'formula', kick: 'Don\'t miss this window', label: 'Medicare\'s initial enrollment period',
      formula: '3 MONTHS · 65 · 3 MONTHS', fsize: 120,
      lines: [{ html: 'Late without other coverage: <b style="color:var(--down)">+10%</b> on Part B for each full year, for life', at: [0, 4] }, { html: 'And the years before RMDs: a low-tax window for Roth conversions', at: [1, .3] }],
      beats: ['Medicare\'s initial enrollment period runs seven months: the three months before the month you turn sixty-five, that month, and the three after. Missing it can add ten percent to your Part B premium for each full year, for life.', 'And the years between your last paycheck and Social Security or RMDs are often your cheapest years to convert to Roth.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Maria is 52 and plans to retire at 62 · 2026 limits',
      steps: [{ n: 'AT 52', h: '$32,500 a year', p: '401(k) $24,500 + $8,000 catch-up. IRA $8,600.', col: UP, at: [0, .3] },
        { n: '60–61', h: '$35,750 a year', p: 'The bigger 60–63 catch-up: $11,250.', col: UP, at: [1, .3] },
        { n: 'AT 57', h: '90% → 60% stocks', p: 'And a year of spending in cash.', col: INFO, at: [2, .3] },
        { n: 'AT 59', h: '$5,000 a month', p: 'The budget holds, $400 to spare.', col: GOLD, at: [3, .3] },
        { n: 'AT 61', h: 'Health and SS', p: 'Prices a plan; claims at 67.', col: VIOLET, at: [4, .3] }],
      beats: ['At fifty-two, Maria raises her four oh one K to the limit plus the catch-up: thirty-two thousand five hundred a year. Her IRA takes eighty-six hundred.', 'At sixty and sixty-one, the bigger catch-up for ages sixty to sixty-three lets her put in thirty-five seven fifty.', 'At fifty-seven, she starts shifting from ninety percent stocks toward sixty, and fills a cash bucket.', 'At fifty-nine, she lives on her planned five thousand a month for a year. The budget holds.', 'At sixty-one, she prices a health plan and updates every beneficiary. The catch-ups alone add about ninety-seven thousand five hundred dollars, before growth.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'The final year', p: 'Too late for the big levers.', col: DN, at: 1 },
        { icon: 'heart', h: 'Missing Medicare', p: 'A late penalty for life.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Old beneficiary forms', p: 'They override your will.', col: DN, at: 3 },
        { icon: 'scale', h: 'All cash, or all stocks', p: 'Shift gradually instead.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Leaving everything for the final year, when the big levers have little time left to work.', 'Missing the Medicare enrollment window around your sixty-fifth birthday.', 'Forgetting beneficiary forms. They override your will.', 'And going to all cash out of fear, or staying a hundred percent in stocks right up to the last day.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">LAST DECADE</span>',
      items: [{ icon: 'coin', h: 'Your strongest saving decade: use catch-ups', col: UP },
        { icon: 'card', h: 'Clear debt and decide on the mortgage', col: DN },
        { icon: 'scale', h: 'Shift gradually; keep 1–2 years in cash', col: INFO },
        { icon: 'percent', h: 'Early retirement: a low-tax window for conversions', col: GOLD }],
      beats: ['So, remember. The last decade is usually your strongest saving decade: use catch-up contributions.', 'Clear high-interest debt and decide on the mortgage while you still have a paycheck.', 'Shift gradually toward safer assets, and keep one to two years of spending in cash. Test-drive the budget, and plan health cover to sixty-five.', 'And the early retirement years are a low-tax window for Roth conversions.'] },
  ],
});
