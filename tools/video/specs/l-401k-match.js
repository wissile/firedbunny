// The 401(k) match is free money (Company Benefits · lesson 1). Restates the lesson (2026 limits). Example: Maya, $80,000,
// 50% of the first 6%. Checked: 3% = 2,400 → match 1,200; 6% = 4,800 → match 2,400; missed 1,200; 30 years at 7%:
// (1.07^30 − 1) ÷ 0.07 = 94.46 → 1,200 × 94.46 ≈ 113,000.
VIDEO({
  id: 'l-401k-match', label: 'Company Benefits · Lesson 1', url: 'firedbunny.com/lessons/401k-match-is-free-money',
  endLine: 'Find your own match formula in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 1', title: ['THE 401(K) MATCH ', 'IS FREE MONEY'], size: 153,
      sub: 'Not saving enough to get all of it<br>is <span style="color:var(--gold)">turning down part of your pay</span>',
      beats: ['Your employer adds money when you save.', 'Not saving enough to get all of it is turning down part of your pay.'] },

    { id: 'formulas', chap: 'Match formulas', type: 'cards', head: 'COMMON <span style="color:var(--gold)">MATCH FORMULAS</span>',
      cards: [{ icon: 'percent', h: '100% up to 4%', p: 'Put in 4%, the company adds 4%.', col: UP, at: [0, 3] },
        { icon: 'scale', h: '50% of 6%', p: 'Put in 6%, it adds 3%. At 3%, only 1.5%.', col: GOLD, at: [0, 5] },
        { icon: 'shield', h: 'Safe harbor', p: '100% of 3% + 50% of the next 2%: put in 5%, get 4%.', col: INFO, at: [2, 0.3] }],
      beats: ['Most companies with a four oh one K add money when you contribute: the employer match. The only way to collect it is to contribute yourself.', 'A hundred percent up to four percent: put in four, and the company adds four. Fifty percent of six: put in six, and it adds three.', 'A common safe harbor formula: put in five percent, and the company adds four. Find the contribution rate that captures all of it. That rate is your floor.'] },

    { id: 'ontop', chap: 'On top of your limit', type: 'formula', kick: 'The match does not count against your own limit', label: '2026',
      formula: 'YOU: $24,500 · ALL SOURCES: $72,000', fsize: 100,
      lines: [{ html: 'The match counts only toward the bigger total limit', at: [0, 4] }],
      beats: ['In 2026 you can defer up to twenty-four thousand five hundred dollars of your own pay. The match does not count against that number. It counts only toward a bigger total limit of seventy-two thousand dollars a year.'] },

    { id: 'rules', chap: 'Vesting and timing', type: 'cards', head: 'VESTING AND <span style="color:var(--gold)">TIMING</span>',
      cards: [{ icon: 'lock', h: 'Vesting', p: 'At most a 3-year cliff, or 6-year graded. Your own money: always yours.', col: GOLD, at: [0, .3] },
        { icon: 'cal', h: 'The front-loading trap', p: 'Max out by September, and later paychecks get no match.', col: DN, at: [1, .3] },
        { icon: 'building', h: 'When you leave', p: 'Roll it over. Don\'t cash out.', col: INFO, at: [2, .3] }],
      beats: ['Your own contributions are always yours, but the employer money can vest over time: at most a three-year cliff, or a six-year graded schedule. If you are thinking about leaving, check how close you are to the next vesting date.', 'Many plans match each paycheck. If you hit the yearly limit in September, later paychecks get no match, unless the plan pays a true-up. If not, spread your contributions across all twenty-six paychecks.', 'When you leave, do not cash out: that triggers income tax, and usually a ten percent penalty. Roll it into your new plan or an IRA, or leave it where it is.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Maya earns $80,000 · her plan matches 50% of the first 6%', max: 6000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'She puts in 3%', sub: '$2,400', v: 2400, col: INFO, at: [0, .4] }, { label: 'Match at 3%', sub: '50% of that', v: 1200, col: GOLD, at: [0, 2.6] }, { label: 'She puts in 6%', sub: '$4,800', v: 4800, col: INFO, at: [1, .3] }, { label: 'Match at 6%', sub: 'an instant 50% return', v: 2400, col: UP, at: [1, 2.6] }],
      notes: [{ html: 'The missing $1,200 a year, 30 years at 7%: about <b style="color:var(--up)">$113,000</b>', at: [2, .3], top: 250 }],
      beats: ['Maya contributes three percent of pay: twenty-four hundred dollars a year. The match is half of that: twelve hundred.', 'At six percent, forty-eight hundred, the match would be twenty-four hundred. So at three percent, she leaves twelve hundred dollars of free money behind every year: an instant fifty percent return she is skipping.', 'Invested for thirty years at seven percent, twelve hundred a year grows to about a hundred thirteen thousand dollars.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Under the formula', p: 'A missed match never comes back.', col: DN, at: 1 },
        { icon: 'cal', h: 'Maxing out early', p: 'With no true-up.', col: DN, at: 2 },
        { icon: 'lock', h: 'Quitting before vesting', p: 'Weeks too early.', col: DN, at: 3 },
        { icon: 'cash', h: 'Cashing out', p: 'Tax and penalties.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Contributing less than the match formula needs, even for a year or two. A missed match can never be made up later.', 'Maxing out early in a plan that matches per paycheck, with no true-up.', 'Quitting a few weeks before a vesting date, and forfeiting thousands of dollars.', 'And cashing out an old four oh one K when you change jobs, losing a big slice to tax and penalties.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TAKE THE <span style="color:var(--gold)">WHOLE MATCH</span>',
      items: [{ icon: 'percent', h: 'Always get the full match: a 25% to 100% instant return', col: UP },
        { icon: 'layers', h: 'The match comes on top of your own limit', col: GOLD },
        { icon: 'lock', h: 'Check vesting before you change jobs', col: INFO },
        { icon: 'cal', h: 'Maxing out? Ask about a true-up, or spread it out', col: VIOLET }],
      beats: ['So, remember. Always contribute at least enough to get the full match. It is an instant twenty-five to a hundred percent return.', 'The match comes on top of your own deferral limit.', 'Check vesting before you change jobs.', 'And if you plan to max out, ask HR whether the plan has a true-up, or spread your contributions across all paychecks.'] },
  ],
});
