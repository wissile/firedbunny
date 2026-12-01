// Savings rate is the lever (Your FIRE Number · lesson 4). Restates the lesson (5% real, 4% withdrawal, from zero; the lesson's
// table). Checked: Jo 16,000 ÷ 80,000 = 20%; 64,000 × 25 = 1.6M; 36,000 ÷ 100,000 = 36%; 16,000 ÷ 100,000 = 16%; 84,000 × 25 =
// 2.1M; years by simulation: 20% → 37, 36% → 24, 16% → 42 (lesson: about 41), 50% → 17, 75% → 8 (lesson: about 7).
VIDEO({
  id: 'l-savings-rate', label: 'Your FIRE Number · Lesson 4', url: 'firedbunny.com/lessons/savings-rate-is-the-lever',
  endLine: 'Try your own savings rate in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Your FIRE Number · lesson 4', title: ['SAVINGS RATE ', 'IS THE LEVER'], size: 170,
      sub: 'It works <span style="color:var(--gold)">twice</span>',
      beats: ['A higher savings rate works twice.', 'More money invested each year, and a smaller target, because you live on less.'] },

    { id: 'twice', chap: 'Why it works twice', type: 'versus', kick: 'The share of take-home pay you save',
      left: { h: '10% saved', icon: 'down', col: DN, at: 0, items: ['$1 saved for every $9 spent', '25 years of spending to pile up', 'Most of a career'] },
      right: { h: '50% saved', icon: 'up', col: UP, at: 1, items: ['$1 saved for every $1 spent', 'Each working year funds a year off', 'Before any growth'] },
      beats: ['Starting from zero, the years until financial independence depend almost entirely on your savings rate. At ten percent, you save one dollar for every nine you spend, so piling up twenty-five years of spending takes most of a career.', 'At fifty percent, you save a dollar for every dollar you spend, so each working year funds a year of freedom, before any growth.'] },

    { id: 'table', chap: 'The table', type: 'bars', kick: 'Years to financial independence, starting from zero · 5% after inflation, 4% withdrawal', max: 60, fmt: (v) => Math.round(v) + ' yrs',
      items: [{ label: '10% saved', sub: '', v: 51, col: DN, at: [0, .3] }, { label: '25% saved', sub: '', v: 32, col: GOLD, at: [0, 2] }, { label: '50% saved', sub: 'roughly 16 to 17', v: 17, col: INFO, at: [0, 3.6] }, { label: '75% saved', sub: '', v: 7, col: UP, at: [0, 5.4] }],
      beats: ['Ten percent takes about fifty-one years. Twenty-five percent, about thirty-two. Fifty percent, roughly sixteen to seventeen. And seventy-five percent, about seven. Income barely matters: a high earner who spends it all is no closer than anyone else.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · two ways to use a raise · Jo takes home $80,000',
      steps: [{ n: 'NOW', h: '20% · ≈ 37 years', p: 'Saves $16,000. Target $1.6M.', col: INFO, at: [0, .3] },
        { n: 'SAVE IT', h: '36% · ≈ 24 years', p: 'A $20,000 raise, all saved.', col: UP, at: [1, .3] },
        { n: 'SPEND IT', h: '16% · ≈ 41 years', p: 'Target rises to $2.1M.', col: DN, at: [2, .3] }],
      beats: ['Jo takes home eighty thousand and saves sixteen thousand: a twenty percent rate. Her target is twenty-five times her sixty-four thousand of spending, one point six million: about thirty-seven years.', 'She gets a twenty thousand dollar raise, and saves all of it. Her rate is now thirty-six percent, with spending flat: about twenty-four years. Thirteen years of work cut.', 'Had she spent the raise, her rate would fall to sixteen percent, her target would rise to two point one million, and the road would stretch to about forty-one years. Same raise: a seventeen-year difference.'] },

    { id: 'raise', chap: 'How to raise it', type: 'cards', head: 'HOW TO <span style="color:var(--gold)">RAISE IT</span>', perRow: 4, height: 420,
      cards: [{ icon: 'house', h: 'The big three', p: 'Housing, transport and food.', col: GOLD, at: [0, .3] },
        { icon: 'up', h: 'Save your raises', p: 'Before they become lifestyle.', col: UP, at: [0, 3] },
        { icon: 'bolt', h: 'Automate', p: 'Pay yourself first, on payday.', col: INFO, at: [1, .3] },
        { icon: 'percent', h: 'Use tax breaks', p: 'A 401(k) match and an HSA.', col: VIOLET, at: [1, 2.4] }],
      beats: ['Housing, transport and food are most of most budgets: one change there beats a hundred small cuts. Send most of every raise to savings, before it turns into lifestyle creep.', 'Automate it on payday. And use the tax breaks: a four oh one K match and an HSA make each dollar go further.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'A higher salary only', p: 'While spending rises with it.', col: DN, at: 1 },
        { icon: 'coin', h: 'Tiny cuts', p: 'Ignoring housing and cars.', col: DN, at: 2 },
        { icon: 'sliders', h: 'Measuring differently', p: 'Pick one method.', col: DN, at: 3 },
        { icon: 'scale', h: 'The table as exact', p: 'Returns vary.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Chasing a higher salary while spending rises with it, so the savings rate never moves.', 'Cutting tiny costs, while ignoring housing and cars.', 'Measuring the savings rate a different way each month, so you cannot see progress.', 'And treating the table as exact. Returns vary, and the order of good and bad years matters.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">LEVER</span>',
      items: [{ icon: 'sliders', h: 'Years to FI depend mostly on your savings rate', col: GOLD },
        { icon: 'layers', h: 'Saving more adds money and shrinks the target', col: UP },
        { icon: 'clock', h: 'From zero: ≈ 17 years at 50%, ≈ 51 at 10%', col: INFO },
        { icon: 'up', h: 'Saved raises: the fastest lever most people have', col: VIOLET }],
      beats: ['So, remember. Years to financial independence depend mostly on your savings rate.', 'Saving more both adds money, and shrinks the target.', 'From zero, about seventeen years at a fifty percent rate, and about fifty-one at ten.', 'And raises that are saved, not spent, are the fastest lever most people have.'] },
  ],
});
