// Social Security: when to claim (Retirement Accounts · lesson 4). Restates the lesson (2026 figures, 2026 Trustees Report).
// Example: Maria, born 1962, $2,000 at 67. Checked: 70% = 1,400 (16,800/yr); 124% = 2,480 (29,760/yr); age 80: 18 × 16,800 =
// 302,400 vs 10 × 29,760 = 297,600; 1,400 (a − 62) = 2,480 (a − 70) → a = 80.4; age 90: 470,400 vs 595,200 (+124,800);
// survivor floor 82.5% × 2,000 = 1,650.
VIDEO({
  id: 'l-social-security', label: 'Retirement Accounts · Lesson 4', url: 'firedbunny.com/lessons/social-security-when-to-claim',
  endLine: 'Find your own break-even in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retirement Accounts · lesson 4', title: ['SOCIAL SECURITY: ', 'WHEN TO CLAIM'], size: 153,
      sub: 'The best age depends mostly on<br><span style="color:var(--gold)">how long you live</span>',
      beats: ['You can claim from sixty-two to seventy. Every year you wait raises the check for life.', 'So the best age depends mostly on how long you live.'] },

    { id: 'window', chap: 'The window', type: 'bars', kick: 'Your check as a share of the full benefit · full retirement age 67 (born 1960 or later)', max: 140, fmt: (v) => Math.round(v) + '%',
      items: [{ label: 'Claim at 62', sub: 'cut 30%, for life', v: 70, col: DN, at: [1, .3] }, { label: 'Claim at 67', sub: 'the full benefit', v: 100, col: GOLD, at: [1, 2.6] }, { label: 'Claim at 70', sub: '+8% a year after 67', v: 124, col: UP, at: [1, 4.4] }],
      beats: ['Social Security averages your thirty-five highest-earning years, adjusted for wage growth. Missing years count as zeros. The result is your monthly check at full retirement age: sixty-seven, for anyone born in 1960 or later.', 'Claim at sixty-two, and the check is cut thirty percent, for life. Wait past sixty-seven, and it grows eight percent a year, to a hundred twenty-four percent at seventy. Nothing is gained by waiting past seventy.'] },

    { id: 'couples', chap: 'Married couples', type: 'cards', head: 'SPOUSES <span style="color:var(--gold)">AND SURVIVORS</span>',
      cards: [{ icon: 'heart', h: 'Spousal check', p: 'Up to 50% of the worker\'s full benefit.', col: INFO, at: [0, .3] },
        { icon: 'user', h: 'Survivor check', p: 'The survivor keeps the larger of the two.', col: GOLD, at: [0, 3] },
        { icon: 'clock', h: 'Higher earner waits', p: 'Their age sets the survivor\'s check for decades.', col: UP, at: [1, .3] }],
      beats: ['A spouse can get up to fifty percent of the worker\'s full benefit. And when one spouse dies, the survivor keeps the larger of the two checks.', 'So the higher earner\'s claiming age decides the check the survivor may live on for decades. That is one of the strongest reasons for the higher earner to wait.'] },

    { id: 'rules', chap: 'Work and taxes', type: 'cards', head: 'WORKING, TAXES <span style="color:var(--gold)">AND THE FUTURE</span>',
      cards: [{ icon: 'building', h: 'The earnings test', p: 'Before 67: $1 held back per $2 above $24,480 (2026).', col: GOLD, at: [0, .3] },
        { icon: 'receipt', h: 'Up to 85% taxable', p: 'Above $34,000 single, $44,000 joint, combined income.', col: DN, at: [1, .3] },
        { icon: 'warn', h: 'The trust fund', p: 'Projected dry late 2032; taxes then pay ≈ 78%.', col: INFO, at: [2, .3] }],
      beats: ['Before full retirement age, the earnings test holds back a dollar for every two you earn above about twenty-four thousand, though held-back money comes back later.', 'Up to eighty-five percent of benefits can be taxable, once your combined income passes thirty-four thousand single, or forty-four thousand joint.', 'And the 2026 Trustees Report projects the retirement trust fund runs dry in late 2032. After that, payroll taxes would still pay about seventy-eight percent, unless Congress acts.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Maria, born 1962, $2,000 a month at 67 · total collected', max: 700000, fmt: (v) => '$' + Math.round(v / 1000) + 'K',
      items: [{ label: 'From 62, by 80', sub: '18 × $16,800', v: 302400, col: GOLD, at: [1, .3] }, { label: 'From 70, by 80', sub: '10 × $29,760', v: 297600, col: INFO, at: [1, 2] }, { label: 'From 62, by 90', sub: '28 × $16,800', v: 470400, col: GOLD, at: [2, .3] }, { label: 'From 70, by 90', sub: '20 × $29,760', v: 595200, col: UP, at: [2, 2] }],
      notes: [{ html: 'Break-even: about <b style="color:var(--gold)">80 years and 4 months</b> · her husband\'s survivor check: $2,480, not $1,650', at: [3, .3], top: 250 }],
      beats: ['At sixty-two, Maria would get fourteen hundred a month. At seventy, twenty-four eighty.', 'By age eighty, claiming at sixty-two has paid about three hundred two thousand, and claiming at seventy about two hundred ninety-eight thousand. Early is still slightly ahead.', 'But by age ninety, waiting wins by about a hundred twenty-five thousand dollars. The break-even is about eighty years and four months.', 'And if Maria dies first, her husband switches to her check: twenty-four eighty if she waited, instead of sixteen fifty.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: '"It\'ll go broke"', p: 'An early claim locks in −30% for life.', col: DN, at: 1 },
        { icon: 'heart', h: 'Forgetting the survivor', p: 'A smaller check for 20 years.', col: DN, at: 2 },
        { icon: 'building', h: 'Claiming while working', p: 'The earnings test holds it back.', col: DN, at: 3 },
        { icon: 'clock', h: 'Waiting past 70', p: 'It stops growing.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Claiming at sixty-two because Social Security will go broke. Payroll taxes keep paying most benefits, while an early claim locks in a thirty percent cut for life.', 'A married higher earner claiming early, without thinking about the survivor, who may live on that smaller check for twenty years.', 'Claiming before sixty-seven while still working full time, then being surprised when checks are held back.', 'And waiting past seventy. The check stops growing at seventy.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'WAIT, <span style="color:var(--gold)">IF YOU CAN</span>',
      items: [{ icon: 'cal', h: '62 = 70% · 67 = 100% · 70 = 124%', col: GOLD },
        { icon: 'heart', h: 'Waiting to 70 wins if you live past about 80', col: UP },
        { icon: 'user', h: 'The higher earner\'s check becomes the survivor\'s', col: INFO },
        { icon: 'search', h: 'Check your earnings record at ssa.gov every year', col: VIOLET }],
      beats: ['So, remember. Claim any time from sixty-two, at seventy percent of the full benefit, to seventy, at a hundred twenty-four percent.', 'Waiting to seventy beats claiming at sixty-two if you live past about eighty. Health and family history matter most.', 'For couples, the higher earner\'s check becomes the survivor\'s check, so delaying protects the spouse who lives longer.', 'And check your earnings record at ssa dot gov every year: mistakes there lower your benefit.'] },
  ],
});
