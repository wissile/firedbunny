// Coast FIRE and Barista FIRE (Your FIRE Number · lesson 5). Restates the lesson (5% real, 4% withdrawal). Checked: 50,000 × 25 =
// 1.25M; ÷ 1.05^25 (3.386) = 369,128; 380,000 × 3.386 = 1,286,815; 380,000 × 4% = 15,200; 50,000 − 15,200 = 34,800; at 7%:
// 230,311, 38% smaller; 25,000 × 25 = 625,000.
VIDEO({
  id: 'l-coast-fire', label: 'Your FIRE Number · Lesson 5', url: 'firedbunny.com/lessons/coast-fire-and-barista-fire',
  endLine: 'Find your coast number in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Your FIRE Number · lesson 5', title: ['COAST FIRE AND ', 'BARISTA FIRE'], size: 150,
      sub: 'Earn only <span style="color:var(--gold)">what you spend today</span>',
      beats: ['Once your investments can grow into your number on their own,', 'you only need to earn what you spend today.'] },

    { id: 'coast', chap: 'Coast FIRE', type: 'formula', kick: 'Money you already have, growing into your number by your retirement age', label: 'Coast number',
      formula: 'FIRE NUMBER ÷ (1 + r)^YEARS', fsize: 104,
      lines: [{ html: 'At 5% after inflation, money roughly doubles every 14 years', at: [0, 4] }, { html: 'Then: a lower-stress job, fewer hours, a career change', at: [1, .3] }],
      beats: ['You reach Coast FIRE when the money you already have will grow into your FIRE number by your chosen retirement age, with no more saving. At five percent after inflation, money roughly doubles every fourteen years.', 'From then on, you only need to earn enough to pay your bills. That can mean a lower-stress job, fewer hours, or a career change.'] },

    { id: 'barista', chap: 'Barista FIRE', type: 'cards', head: 'BARISTA FIRE: <span style="color:var(--gold)">PART-TIME PAYS PART</span>',
      cards: [{ icon: 'cash', h: 'Part-time income', p: 'Every $1,000 a year cuts $25,000 from the target.', col: UP, at: [0, .3] },
        { icon: 'heart', h: 'Health insurance', p: 'A part-time job with benefits is gold before 65.', col: GOLD, at: [0, 4] },
        { icon: 'warn', h: 'Risks', p: 'Growth isn\'t guaranteed. Recheck every year.', col: DN, at: [1, .3] }],
      beats: ['Barista FIRE means leaving full-time work while part-time income covers part of your spending. Every thousand dollars a year cuts twenty-five thousand from the target. A part-time job with health insurance is gold before sixty-five.', 'But growth is not guaranteed, and spending creeps. Recheck every year, and keep a margin.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Sam is 35, spends $50,000, wants to fully retire at 60 · 5% after inflation',
      steps: [{ n: 'NUMBER', h: '$1.25M', p: '$50,000 × 25.', col: GOLD, at: [0, .3] },
        { n: 'COAST', h: '≈ $369,000', p: '$1.25M ÷ 1.05^25.', col: INFO, at: [1, .3] },
        { n: 'HAS', h: '$380,000', p: 'Grows to ≈ $1.29M by 60.', col: UP, at: [2, .3] },
        { n: 'WORK', h: '30 hours', p: '$60,000 pay: ≈ $50,400 after tax.', col: UP, at: [3, .3] }],
      beats: ['Sam\'s FIRE number is one point two five million.', 'Twenty-five years from sixty, the coast number is one point two five million divided by three point three nine: about three hundred sixty-nine thousand.', 'Sam has three hundred eighty thousand, a little above it. With no new saving, it should grow to about one point two nine million by sixty.', 'So Sam moves to a thirty-hour job paying sixty thousand: about fifty thousand four hundred after tax, enough for today\'s spending. Barista FIRE instead would need thirty-four eight hundred a year of part-time pay, for as long as it lasts.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'An optimistic return', p: 'At 7%, coast looks 38% smaller.', col: DN, at: 1 },
        { icon: 'scale', h: 'Mixing real and nominal', p: 'Today\'s dollars: real returns.', col: DN, at: 2 },
        { icon: 'x', h: 'No margin', p: 'Stopping all saving at the line.', col: DN, at: 3 },
        { icon: 'heart', h: 'No health plan', p: 'Before cutting to part-time.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using an optimistic return. At seven percent instead of five, the coast number looks about thirty-eight percent smaller.', 'Mixing nominal and real numbers. If your FIRE number is in today\'s dollars, use a return after inflation.', 'Stopping all saving the day you cross the line, with no margin for a bad decade.', 'And cutting back to part-time work, without a plan for health insurance.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'LET IT <span style="color:var(--gold)">COAST</span>',
      items: [{ icon: 'clock', h: 'Coast = FIRE number ÷ (1 + real return)^years', col: GOLD },
        { icon: 'cash', h: 'After Coast FIRE, work covers today\'s spending', col: UP },
        { icon: 'heart', h: 'Barista FIRE: part-time pays part of the bills', col: INFO },
        { icon: 'warn', h: 'Recheck every year, keep a margin', col: DN }],
      beats: ['So, remember. The coast number is your FIRE number divided by one plus your real return, to the power of the years to retirement.', 'After Coast FIRE, work only has to cover today\'s spending, after tax.', 'Barista FIRE lets part-time income pay part of the bills, shrinking the number.', 'And recheck every year, and keep a margin: growth is not guaranteed.'] },
  ],
});
