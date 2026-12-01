// What if? Stress-test the plan (Stress-Test Your Plan · lesson 5). Restates the lesson (2026 Trustees Report, USDA as the lesson
// cites them). Checked: 1.5M − 60,000 = 1,440,000 × 0.70 = 1,008,000; 60,000 ÷ 1,008,000 = 5.95%; 54,000 → 5.36%; 40,000 →
// 3.97%; 34,000 → 3.37%.
VIDEO({
  id: 'l-fire-whatif', label: 'Stress-Test Your Plan · Lesson 5', url: 'firedbunny.com/lessons/what-if-stress-test-the-plan',
  endLine: 'Break your own plan in the what-if tool',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Stress-Test Your Plan · lesson 5', title: ['WHAT IF? STRESS-TEST ', 'THE PLAN'], size: 120,
      sub: 'Break it on purpose,<br>then find <span style="color:var(--gold)">the cheapest fix</span>',
      beats: ['A plan that only works if nothing goes wrong is a hope.', 'Break it on purpose, then find the cheapest fix.'] },

    { id: 'stresses', chap: 'The stresses', type: 'cards', head: 'CHANGE ONE GUESS <span style="color:var(--down)">AT A TIME</span>', perRow: 5, height: 360,
      cards: [{ icon: 'down', h: 'A crash, year one', p: 'Selling low to live.', col: DN, at: [0, .3] },
        { icon: 'up', h: 'Inflation decade', p: 'Real returns shrink.', col: DN, at: [0, 2.6] },
        { icon: 'heart', h: 'A big bill', p: 'Surgery, a roof, a car.', col: DN, at: [0, 4.4] },
        { icon: 'user', h: 'A child', p: '≈ $285,000 to 17.', col: GOLD, at: [1, .3] },
        { icon: 'shield', h: 'An SS cut', p: 'About 78% from 2033.', col: INFO, at: [1, 2.4] }],
      beats: ['Stress-testing means changing one guess at a time to its bad version. A crash in year one, a high-inflation decade, a big one-off bill.', 'A child. And a Social Security cut: the retirement trust fund is projected to run out in late 2032, then pay about seventy-eight percent. A cut is a risk to plan for, not a certainty.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $1.5M at 50, spending $60,000 · stocks fall 30% in year one · withdrawal rate after', max: 8, fmt: (v) => v.toFixed(2) + '%',
      items: [{ label: 'Keep spending', sub: '$60,000', v: 5.95, col: DN, at: [1, .3] }, { label: 'Spend 10% less', sub: '$54,000', v: 5.36, col: GOLD, at: [2, .3] }, { label: '$20,000 part-time', sub: 'portfolio pays $40,000', v: 3.97, col: INFO, at: [3, .3] }, { label: 'Both', sub: 'portfolio pays $34,000', v: 3.37, col: UP, at: [4, .3] }],
      beats: ['They take sixty thousand at the start of the year, and the crash cuts the rest by thirty percent: about one million eight thousand left.', 'Keeping the same sixty thousand is now five point nine five percent of the portfolio, well above a safe rate.', 'Fix one: spend ten percent less for a few years. Five point three six percent: better, but still high.', 'Fix two: earn twenty thousand a year part-time. The portfolio only pays forty thousand: under four percent.', 'Fix three, both: three point three seven percent. A little income does more than a ten percent cut.'] },

    { id: 'fixes', chap: 'The cheapest fixes', type: 'cards', head: 'THE CHEAPEST <span style="color:var(--up)">FIXES</span>', perRow: 4, height: 420,
      cards: [{ icon: 'sliders', h: 'Flexible spending', p: 'Trim extras after a bad year.', col: UP, at: [0, .3] },
        { icon: 'user', h: 'A little income', p: 'In the first ten years.', col: UP, at: [0, 2.6] },
        { icon: 'cash', h: 'A cash buffer', p: 'A year or two in cash or bonds.', col: INFO, at: [1, .3] },
        { icon: 'clock', h: 'One more year', p: 'Works, but the most expensive.', col: GOLD, at: [1, 3] }],
      beats: ['Flexible spending does more than you would think. A little part-time income in the first ten years covers spending exactly when sequence risk is highest.', 'A cash buffer lets you avoid selling stocks in a crash. And one more year works, but it is the most expensive fix: you pay with a year of your life.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: 'Only the average case', p: 'Then quitting with no slack.', col: DN, at: 1 },
        { icon: 'clock', h: '"One more year" is free', p: 'Set a finish line.', col: DN, at: 2 },
        { icon: 'shield', h: 'SS at 100% or 0%', p: 'The gap is about a fifth.', col: DN, at: 3 },
        { icon: 'cash', h: 'No cash buffer', p: 'Selling near the bottom.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Testing only the average case, then quitting on a plan with no slack.', 'Treating one more year as free. Set a finish line before you start.', 'Assuming Social Security pays a hundred percent forever, or nothing at all.', 'And keeping no cash buffer, so a crash forces you to sell near the bottom.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A PLAN, <span style="color:var(--gold)">NOT A HOPE</span>',
      items: [{ icon: 'clock', h: 'Stress the first ten years hardest', col: DN },
        { icon: 'sliders', h: 'Flexible spending and a little income: the cheapest fixes', col: UP },
        { icon: 'shield', h: 'A Social Security cut of a fifth: a stress case', col: INFO },
        { icon: 'book', h: 'Write the fix down in advance', col: GOLD }],
      beats: ['So, remember. Stress-test the first ten years of retirement hardest: that is where crashes and inflation do the most damage.', 'Flexible spending and a little income are usually the cheapest fixes.', 'Plan for a Social Security cut of about a fifth as a stress case, not the base case.', 'And write down the fix in advance, so a bad year triggers a plan, instead of panic.'] },
  ],
});
