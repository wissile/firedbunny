// Stocks, bonds and your age (Investing for Decades · lesson 3). Restates the lesson (2022 and 2023 fund returns as the lesson
// cites them). Example: $100,000 at 60/40 from 2022. Checked: 0.6 × 18.0 + 0.4 × 13.2 = 16.1%; 60,000 × 0.82 = 49,200;
// 40,000 × 0.868 = 34,720; 83,920; 49,200 ÷ 83,920 = 58.6%; 60% × 83,920 = 50,352 (+1,152); 50,352 × 1.219 = 61,379;
// 33,568 × 1.057 = 35,481; 96,860.
VIDEO({
  id: 'l-allocation', label: 'Investing for Decades · Lesson 3', url: 'firedbunny.com/lessons/stocks-bonds-and-your-age',
  endLine: 'Try your own mix in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Investing for Decades · lesson 3', title: ['STOCKS, BONDS ', 'AND YOUR AGE'], size: 170,
      sub: 'Match the mix to <span style="color:var(--gold)">when you need the money</span>',
      beats: ['Your mix of stocks, bonds and cash decides most of your risk and return.', 'Match it to when you need the money.'] },

    { id: 'three', chap: 'Three ingredients', type: 'cards', head: 'THREE <span style="color:var(--gold)">INGREDIENTS</span>',
      cards: [{ icon: 'up', h: 'Stocks', p: 'The growth engine. A world fund lost 18.0% in 2022.', col: UP, at: [0, .3] },
        { icon: 'bond', h: 'Bonds', p: 'Steadier, but a total bond fund lost 13.2% in 2022.', col: INFO, at: [0, 3] },
        { icon: 'cash', h: 'Cash', p: 'Steady. About 3.8% to 4.3% in October 2026.', col: GOLD, at: [1, .3] }],
      beats: ['Stocks are the growth engine, with big swings: a world stock fund lost eighteen percent in 2022. Bonds are loans to governments and companies: steadier, but a total US bond fund lost thirteen percent that year, as rates jumped.', 'And cash: savings, money market funds and T-bills, steady, and paying close to inflation.'] },

    { id: 'rules', chap: 'Rules of thumb', type: 'cards', head: 'RULES <span style="color:var(--gold)">OF THUMB</span>',
      cards: [{ icon: 'scale', h: '110 − your age', p: 'In stocks: about 80% at 30, 50% at 60.', col: GOLD, at: [0, .3] },
        { icon: 'cal', h: 'Target-date funds', p: 'The 2060 fund: ≈ 90% stocks, gliding toward bonds later.', col: INFO, at: [0, 3] },
        { icon: 'user', h: 'Your situation', p: 'Pension, Social Security, job security, nerves.', col: VIOLET, at: [1, .3] }],
      beats: ['A common starting point is a hundred ten minus your age in stocks: about eighty percent at thirty, fifty at sixty. Target-date funds do it for you, shifting toward bonds each year as the date gets closer.', 'But rules of thumb ignore your pension, Social Security, job security and nerves. And time horizon beats age: a thirty-year-old saving for a house in three years should not hold that money in stocks.'] },

    { id: 'rebalance', chap: 'Rebalancing', type: 'formula', kick: 'When stocks race ahead, your risk rises without you deciding it', label: 'Rebalancing',
      formula: 'ONCE A YEAR, OR 5 POINTS OFF', fsize: 110,
      lines: [{ html: 'Sell some of what grew, buy what lagged', at: [0, 4] }, { html: 'Inside retirement accounts, or with new money, to avoid tax', at: [1, .3] }],
      beats: ['When stocks race ahead, they become a bigger slice than you chose. Once a year, or when a slice is five points off, sell some of what grew and buy what lagged.', 'Do it inside retirement accounts, or with new money, to avoid taxes. A target-date fund rebalances itself. And the best mix is the one you will not abandon in a crash.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · $100,000 at 60/40 on January 1, 2022 · world stock fund + total bond fund',
      steps: [{ n: 'END 2022', h: '$83,920, −16.1%', p: 'Stocks $49,200, bonds $34,720.', col: DN, at: [0, .3] },
        { n: 'THE MIX', h: '58.6 / 41.4', p: 'Target stocks: 60% × $83,920 = $50,352.', col: GOLD, at: [1, .3] },
        { n: 'REBALANCE', h: 'Bonds → stocks', p: '$1,152 moved. No tax inside an IRA.', col: INFO, at: [1, 3.6] },
        { n: 'END 2023', h: '$96,860', p: 'Stocks +21.9%, bonds +5.7%.', col: UP, at: [2, .3] }],
      beats: ['Stocks fall eighteen percent and bonds thirteen, so the account ends 2022 at eighty-three thousand nine hundred twenty: down sixteen percent.', 'Your mix is now about fifty-nine percent stocks. To get back to sixty-forty, you sell eleven hundred fifty-two dollars of bonds and buy stocks. Inside an IRA, this costs no tax.', 'In 2023, stocks gain almost twenty-two percent and bonds almost six: ninety-six thousand eight hundred sixty. Rebalancing made you buy stocks when they were cheaper, without guessing.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'rocket', h: 'Aggressive in a boom', p: 'Then selling in the crash.', col: DN, at: 1 },
        { icon: 'clock', h: 'Mismatched money', p: '30-year money in cash, next year\'s in stocks.', col: DN, at: 2 },
        { icon: 'sliders', h: 'Never rebalancing', p: 'Stocks drift to 80%+.', col: DN, at: 3 },
        { icon: 'layers', h: 'Target-date plus others', p: 'It undoes the mix.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing an aggressive mix during a boom, then selling stocks in the next crash.', 'Keeping thirty-year money in cash, or next year\'s money in stocks.', 'Never rebalancing, so stocks drift to eighty percent or more without you choosing it.', 'And holding a target-date fund next to other funds, which undoes its careful mix.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE MIX <span style="color:var(--gold)">YOU CAN HOLD</span>',
      items: [{ icon: 'pie', h: 'Your stock, bond and cash mix drives most of your risk', col: GOLD },
        { icon: 'up', h: 'More stocks: a higher middle, deeper bad years', col: UP },
        { icon: 'cal', h: 'Match each pot of money to when you need it', col: INFO },
        { icon: 'sliders', h: 'Rebalance yearly. Pick the mix you\'ll hold in a crash.', col: VIOLET }],
      beats: ['So, remember. Your stock, bond and cash mix drives most of your risk and return.', 'More stocks means a higher middle outcome, and deeper bad years.', 'Match each pot of money to when you need it.', 'Rebalance once a year, ideally inside tax-sheltered accounts. And pick the mix you will hold in a crash.'] },
  ],
});
