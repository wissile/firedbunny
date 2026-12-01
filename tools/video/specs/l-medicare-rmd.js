// Medicare, RMDs and IRMAA (Retirement Accounts · lesson 5). Restates the lesson (2026 Medicare figures, IRS Uniform Lifetime
// Table). Example: Ken, single, born 1961, $70,000 of other MAGI. Checked: 1,200,000 ÷ 24.6 = 48,780; 70,000 + 48,780 = 118,780
// (> 109,000); (284.10 − 202.90 + 14.50) × 12 = 1,148.40; 850,000 ÷ 24.6 = 34,553; 70,000 + 34,553 = 104,553.
VIDEO({
  id: 'l-medicare-rmd', label: 'Retirement Accounts · Lesson 5', url: 'firedbunny.com/lessons/medicare-rmds-and-irmaa',
  endLine: 'Plan your own conversions in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retirement Accounts · lesson 5', title: ['MEDICARE, RMDS ', 'AND IRMAA'], size: 180,
      sub: 'Both depend on your income,<br>so <span style="color:var(--gold)">plan them together</span>',
      beats: ['Medicare starts at sixty-five, and forced withdrawals start at seventy-three or seventy-five.', 'Both depend on your income, so plan them together.'] },

    { id: 'parts', chap: 'Medicare at 65', type: 'cards', head: 'MEDICARE <span style="color:var(--gold)">AT 65</span> · 2026', perRow: 4, height: 400,
      cards: [{ icon: 'building', h: 'Part A', p: 'Hospital. Premium-free after 40 quarters.', col: INFO, at: [0, .3] },
        { icon: 'user', h: 'Part B', p: 'Doctors. $202.90 a month.', col: GOLD, at: [0, 2.6] },
        { icon: 'heart', h: 'Part D', p: 'Drugs, from a private plan.', col: UP, at: [0, 4.4] },
        { icon: 'cal', h: 'Sign up on time', p: '7 months around 65, or Part B costs more for life.', col: DN, at: [1, .3] }],
      beats: ['Part A covers hospital stays, premium-free if you or your spouse paid Medicare tax for forty quarters. Part B covers doctors: two hundred two ninety a month in 2026. And Part D covers drugs, from a private plan.', 'Your enrollment window lasts seven months around your sixty-fifth birthday. Miss it, and Part B costs ten percent more for each year you could have had it, for life. COBRA and retiree plans do not count as job coverage for this rule.'] },

    { id: 'irmaa', chap: 'IRMAA', type: 'formula', kick: 'Higher earners pay more for Parts B and D · based on income from two years earlier', label: 'The first IRMAA line (2026 premiums use 2024 income)',
      formula: '$109,000 SINGLE · $218,000 JOINT', fsize: 104,
      lines: [{ html: 'Each tier is a cliff: $1 over costs the whole surcharge', at: [0, 4] }, { html: 'A big conversion or home sale at 63 can raise premiums at 65', at: [1, .3] }],
      beats: ['Higher earners pay a surcharge, called IRMAA, on Parts B and D, set by your income from two years earlier. The first line is a hundred nine thousand single, or two hundred eighteen thousand joint, and each tier is a cliff: one dollar over costs the whole surcharge for the year.', 'So a big Roth conversion or home sale at sixty-three can raise your premiums at sixty-five.'] },

    { id: 'rmd', lsize: 38, chap: 'RMDs', type: 'formula', kick: 'Required minimum distributions · from 73 if born 1951–58, from 75 if born 1960 or later', label: 'Each year\'s RMD',
      formula: 'LAST DEC 31 BALANCE ÷ IRS DIVISOR', fsize: 100,
      lines: [{ html: 'Divisor: 26.5 at 73 · 24.6 at 75 · 16.0 at 85', at: [0, 4] }, { html: 'Roth IRAs and Roth 401(k)s: none while you live · a miss costs 25%', at: [1, .3] }],
      beats: ['Required minimum distributions start at seventy-three if you were born from 1951 to 1958, and at seventy-five if born in 1960 or later. Each year\'s RMD is last December thirty-first\'s balance, divided by the IRS table number for your age: twenty-four point six at seventy-five.', 'They apply to traditional IRAs and four oh one Ks. Roth accounts have none while you live. Miss one, and the penalty is twenty-five percent of the shortfall.'] },

    { id: 'convert', chap: 'Roth conversions first', type: 'cards', head: 'WHY ROTH CONVERSIONS <span style="color:var(--gold)">BEFORE RMDS</span>',
      cards: [{ icon: 'down', h: 'Low-income years', p: 'Between retiring and RMDs. Fill the 12% or 22% bracket.', col: UP, at: [0, 0.3] },
        { icon: 'layers', h: 'Smaller RMDs', p: 'And staying under IRMAA lines.', col: GOLD, at: [0, 3.4] },
        { icon: 'warn', h: 'Trade-offs', p: 'Health subsidies before 65, IRMAA two years later.', col: DN, at: [2, 0.3] }],
      beats: ['The years between retiring and RMDs are often your lowest-income years.', 'Converting some pre-tax money to Roth then, in slices that fill the twelve or twenty-two percent bracket, means paying a low rate now. It shrinks future RMDs, and helps keep you under IRMAA lines.', 'But conversions raise your income for health subsidies before sixty-five, and for IRMAA two years later. So size them carefully.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Ken, single, born 1961 · $70,000 of other income · MAGI in his first RMD year (today\'s dollars)', max: 140000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'No conversions', sub: '$1.2M ÷ 24.6 = $48,780 RMD', v: 118780, col: DN, at: [0, 0.4] }, { label: '$30K a year from 65 to 74', sub: '$850K ÷ 24.6 = $34,553 RMD', v: 104553, col: UP, at: [2, 0.3] }],
      notes: [{ html: 'Over the $109,000 line: about <b style="color:var(--down)">$1,148</b> a year more for Parts B and D', at: [1, 0.3], until: [2, 0], top: 250 }, { html: 'Under the line every year, with smaller forced withdrawals for life', at: [2, 4], top: 250 }],
      beats: ['Ken\'s RMDs start at seventy-five. With one point two million in his IRA, his first RMD is about forty-eight thousand eight hundred, pushing his income to about a hundred eighteen thousand, above the first IRMAA line.', 'Two years later, he would pay about eleven hundred fifty dollars a year more for Medicare.', 'Instead, from sixty-five to seventy-four, he converts thirty thousand a year to Roth, staying under the line.', 'At seventy-five, his IRA holds about eight hundred fifty thousand, his first RMD is about thirty-four and a half thousand, and his income stays under the line.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: 'Missing Part B', p: 'COBRA doesn\'t count. The penalty lasts for life.', col: DN, at: 1 },
        { icon: 'clock', h: 'The 2-year lookback', p: 'Income at 63 sets premiums at 65.', col: DN, at: 2 },
        { icon: 'layers', h: 'Two RMDs in a year', p: 'From delaying the first.', col: DN, at: 3 },
        { icon: 'up', h: 'One giant conversion', p: 'Use measured slices.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Missing the Part B window because you have COBRA or a retiree plan. Neither counts, and the late penalty lasts for life.', 'Forgetting the two-year lookback: a big conversion or home sale at sixty-three raises Medicare premiums at sixty-five.', 'Delaying the first RMD to April, then taking a second one by December. Two in one year can push you over an IRMAA line.', 'And converting so much in one year that you jump into a high bracket. Convert in measured slices.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PLAN THEM <span style="color:var(--gold)">TOGETHER</span>',
      items: [{ icon: 'cal', h: 'Enroll in the 7 months around 65, unless on job coverage', col: GOLD },
        { icon: 'warn', h: 'IRMAA uses income from 2 years earlier. Tiers are cliffs.', col: DN },
        { icon: 'receipt', h: 'RMDs at 73 or 75: last balance ÷ the IRS divisor', col: INFO },
        { icon: 'layers', h: 'Low-income years: measured Roth conversions', col: UP }],
      beats: ['So, remember. Enroll in Medicare in the seven months around your sixty-fifth birthday, unless you have current job coverage.', 'IRMAA uses income from two years earlier, and each tier is a cliff, so plan big income events.', 'RMDs start at seventy-three or seventy-five: last year-end balance, divided by the IRS divisor. Roth accounts have none.', 'And low-income years before RMDs are the time for measured Roth conversions.'] },
  ],
});
