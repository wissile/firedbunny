// Sequence of returns risk (Stress-Test Your Plan · lesson 2). Restates the lesson (Schwab figures as the lesson cites them).
// Checked by simulation: withdraw 50,000 at the start of each year, +2% a year; +6% except two −15% years. Alex (years 1–2):
// 807,500, 643,025; 23,985 after 18 years; runs out in year 19. Blair (years 10–11): 1,007,000; 652,386 after year 11;
// 396,187 after 18; lasts to year 25.
VIDEO({
  id: 'l-sequence', label: 'Stress-Test Your Plan · Lesson 2', url: 'firedbunny.com/lessons/sequence-of-returns-risk',
  endLine: 'Swap the order yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Stress-Test Your Plan · lesson 2', title: ['SEQUENCE OF ', 'RETURNS RISK'], size: 180,
      sub: 'Same returns, different order,<br><span style="color:var(--gold)">different ending</span>',
      beats: ['Once you are withdrawing, the same returns in a different order', 'can mean money for life, or running out.'] },

    { id: 'order', chap: 'Order only matters when money moves', type: 'versus', kick: 'Order only matters when money moves',
      left: { h: 'No withdrawals', icon: 'scale', col: INFO, at: 0, items: ['−20% then +25%', '= +25% then −20%', 'Same ending'] },
      right: { h: 'Withdrawing', icon: 'down', col: DN, at: 1, items: ['Selling shares in a crash', 'More shares sold at low prices', 'A permanent hole'] },
      beats: ['Without withdrawals, the order of returns does not matter: a twenty percent loss then a twenty-five percent gain ends in the same place as the gain, then the loss.', 'But when you sell shares to pay for groceries during a crash, you sell more of them at low prices. Those shares are not there when the market recovers.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · two retirees, $1M each, $50,000 a year rising 2% · +6% a year except two −15% years',
      steps: [{ n: 'ALEX', h: 'Bad years first', p: '$1M → $643,025 in two years.', col: DN, at: [0, .3] },
        { n: 'BLAIR', h: 'Bad years 10–11', p: '≈ $1.03M by year 9, $652,386 after.', col: UP, at: [1, .3] },
        { n: 'YEAR 18', h: '$24,000 vs $396,000', p: 'Alex runs out in year 19.', col: GOLD, at: [2, .3] }],
      beats: ['Alex gets the two bad years first. After the first withdrawal and a fifteen percent drop, eight hundred seven thousand five hundred. After the second: about six hundred forty-three thousand. A third of the money gone in two years.', 'Blair earns six percent in those years, and has about one point oh three million by year nine. The same two bad years arrive in years ten and eleven.', 'After eighteen years, Alex has about twenty-four thousand left, and runs out in year nineteen. Blair still has about three hundred ninety-six thousand, and lasts until year twenty-five. Only the order changed.'] },

    { id: 'zone', lsize: 37, chap: 'The danger zone', type: 'formula', kick: 'The first five to ten years matter most · Schwab\'s example', label: 'Years to recover from early losses',
      formula: '2% OUT: 11.5 · 4% OUT: 28', fsize: 110,
      lines: [{ html: 'The portfolio is at its biggest, with the longest time left to fund', at: [0, 3] }, { html: 'Paying out more makes the hole <b style="color:var(--down)">much deeper</b>', at: [1, 4] }],
      beats: ['The first five to ten years of retirement matter most, because the portfolio is at its biggest, with the longest time left to fund.', 'In Schwab\'s example, after early losses, a portfolio paying out two percent a year needed about eleven and a half years to recover. One paying out four percent needed about twenty-eight.'] },

    { id: 'defend', chap: 'Defenses', type: 'cards', head: 'HOW TO <span style="color:var(--gold)">DEFEND YOURSELF</span>', perRow: 4, height: 420,
      cards: [{ icon: 'cash', h: 'A buffer', p: '1 year in cash, 2 to 4 in short-term bonds.', col: UP, at: [0, .3] },
        { icon: 'sliders', h: 'Flexible spending', p: 'Cut the extras after a bad year.', col: GOLD, at: [0, 3.4] },
        { icon: 'user', h: 'Part-time income', p: 'Smaller withdrawals when they hurt most.', col: INFO, at: [1, .3] },
        { icon: 'eye', h: 'Watch your rate', p: 'Spending ÷ today\'s balance.', col: VIOLET, at: [1, 3] }],
      beats: ['Keep about a year of spending in cash, plus two to four years in short-term, high-quality bonds, so you do not have to sell stocks in a downturn. And cut the extras after a bad year.', 'Part-time income early on means smaller withdrawals. And track your current withdrawal rate: if it climbs well above where you started, act, years before the money is in danger.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: 'Only the average', p: 'Order matters.', col: DN, at: 1 },
        { icon: 'cash', h: 'No buffer', p: 'A crash forces you to sell.', col: DN, at: 2 },
        { icon: 'lock', h: 'Fixed spending', p: 'Through a deep early drop.', col: DN, at: 3 },
        { icon: 'warn', h: 'Panic after one year', p: 'Check your rate instead.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Judging a retirement plan only by its average return.', 'Having no cash or short-term bond buffer, so a crash forces you to sell stocks low.', 'Keeping spending fixed through a deep drop in the first years.', 'And panicking after one bad year, instead of checking your current withdrawal rate against your plan.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE ORDER <span style="color:var(--gold)">MATTERS</span>',
      items: [{ icon: 'scale', h: 'No withdrawals: order doesn\'t matter. Withdrawing: it does.', col: INFO },
        { icon: 'clock', h: 'The first 5 to 10 years carry the most risk', col: DN },
        { icon: 'cash', h: 'A buffer, flexible spending, early income', col: UP },
        { icon: 'eye', h: 'Watch spending ÷ today\'s balance', col: GOLD }],
      beats: ['So, remember. With no withdrawals, the order of returns does not matter. With withdrawals, it matters a lot.', 'The first five to ten years of retirement carry the most risk.', 'A cash and bond buffer, flexible spending and early part-time income are the main defenses.', 'And track this year\'s spending as a share of today\'s balance, to spot trouble early.'] },
  ],
});
