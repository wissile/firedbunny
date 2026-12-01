// What moves crypto prices (Crypto & Blockchain · lesson 4). Restates the lesson (figures as of October 2026, as the lesson
// cites them). Made-up cascade: $100,000, isolated margin, 0.5% maintenance. Checked: 20×: 100,000 × 0.95 ÷ 0.995 = 95,477
// (−4.5%); 95,000 × 0.92 = 87,400; 10×: 100,000 × 0.9 ÷ 0.995 = 90,452 (−9.5%); 3×: (2/3) ÷ 0.995 = 0.67 (−33%);
// 87,400 ÷ 100,000 = −12.6% (≈ −13%).
VIDEO({
  id: 'l-crypto-drivers', label: 'Crypto & Blockchain · Lesson 4', url: 'firedbunny.com/lessons/what-moves-crypto-prices',
  endLine: 'See every driver in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Crypto & Blockchain · lesson 4', title: ['WHAT MOVES ', 'CRYPTO PRICES'], size: 170,
      sub: 'No earnings to anchor it:<br><span style="color:var(--gold)">flows, leverage and mood</span>',
      beats: ['Crypto has no earnings to anchor it, so prices swing on money flows, leverage and mood.', 'Learn the forces, then size for the swings.'] },

    { id: 'flows', chap: 'Flows rule', type: 'cards', head: 'NO EARNINGS, <span style="color:var(--gold)">SO FLOWS RULE</span>', perRow: 4, height: 420,
      cards: [{ icon: 'bank', h: 'Liquidity and the Fed', p: 'Easy money has lifted it. 2022: −77% as rates rose.', col: INFO, at: [0, 3.6] },
        { icon: 'candle', h: 'ETF flows', p: 'US spot bitcoin ETFs: about $100B by October 2026.', col: GOLD, at: [1, .3] },
        { icon: 'building', h: 'Big holders', p: 'Strategy, ETFs, the US government: ≈ 12% of supply.', col: VIOLET, at: [1, 3.6] },
        { icon: 'up', h: 'The stock market', p: 'Often trades like risky tech. The link comes and goes.', col: UP, at: [2, .3] }],
      beats: ['Bitcoin has no profits, dividends or cash flows. Its price is simply where buyers and sellers meet. Easy money has tended to lift speculative assets: in 2022, as the Fed raised rates quickly, bitcoin fell about seventy-seven percent.', 'By October 2026, US spot bitcoin ETFs held about a hundred billion dollars, and their daily flows are closely watched, because the funds must buy or sell real coins. A few big holders own roughly twelve percent of the supply.', 'And bitcoin has often traded like a high-risk tech stock. The link comes and goes, and it tends to jump during sell-offs, exactly when you would want it low.'] },

    { id: 'leverage', lsize: 35, chap: 'Leverage', type: 'formula', kick: 'Leverage, funding and liquidation cascades', label: 'October 10 to 11, 2025',
      formula: '≈ $19B LIQUIDATED', fsize: 140,
      lines: [{ html: 'The largest wipeout on record · about 1.6 million traders, mostly longs', at: [1, .3] }],
      beats: ['Many crypto traders borrow to bet, mostly through perpetual futures. When most of them lean the same way, the funding rate they pay climbs. Then a small drop forces the most borrowed traders out, and their forced selling forces out the next group.', 'On October tenth and eleventh, 2025, after a tariff announcement, about nineteen billion dollars of leveraged positions were liquidated: the largest wipeout on record.'] },

    { id: 'supply', chap: 'Supply and shocks', type: 'cards', head: 'SUPPLY, <span style="color:var(--gold)">RULES AND HACKS</span>',
      cards: [{ icon: 'cal', h: 'The halving', p: 'Past peaks came 12 to 18 months after. A story, not a schedule.', col: GOLD, at: [0, 0.3] },
        { icon: 'cash', h: 'Stablecoins', p: 'About $301B of dollars waiting on crypto rails.', col: UP, at: [1, 0.3] },
        { icon: 'warn', h: 'Hacks and failures', p: 'Bybit: about $1.5B stolen in February 2025.', col: DN, at: [2, 0.3] }],
      beats: ['Every four years or so, the new bitcoin paid to miners is cut in half.', 'Past peaks came twelve to eighteen months after halvings, but that is a story built on a handful of examples, not a schedule. A growing stablecoin supply has tended to mean more money ready to buy.', 'Approvals have lifted prices, crackdowns have hit them. And when a big platform fails or is hacked, traders sell whatever they can, so everything drops together.'] },

    { id: 'swings', chap: 'How big the swings are', type: 'bars', kick: 'Yearly volatility · October 2026', max: 80, fmt: (v) => Math.round(v) + '%',
      items: [{ label: 'S&P 500', sub: 'long run', v: 15, col: INFO, at: [0, .4] }, { label: 'Bitcoin', sub: 'past year', v: 43, col: GOLD, at: [0, 2] }, { label: 'Bitcoin', sub: '10-year average', v: 64, col: DN, at: [0, 4] }],
      notes: [{ html: 'Record ≈ $126,000 (Oct 2025) → ≈ $58,000 (Jul 2026): <b style="color:var(--down)">−54%</b>', at: [1, .3], top: 250 }],
      beats: ['Bitcoin\'s volatility over the past year was about forty-three percent a year, roughly three times the S and P 500\'s long-run fifteen, and its ten-year average is about sixty-four.', 'It has fallen more than seventy-five percent from a peak several times. From its October 2025 record of about one hundred twenty-six thousand, it fell to about fifty-eight thousand by July 2026.'] },

    { id: 'cascade', chap: 'Example', type: 'timeline', kick: 'Example · a weekend liquidation cascade · made-up numbers · isolated margin',
      steps: [{ n: 'SATURDAY', h: '$100,000 → $95,000', p: 'A headline. High funding. Stocks closed.', col: GOLD, at: [0, .3] },
        { n: '20× LONGS', h: 'Gone at ≈ $95,500', p: 'About 4.5% below entry.', col: DN, at: [1, .3] },
        { n: '10× LONGS', h: 'Gone at ≈ $90,450', p: 'Forced selling: down to ≈ $87,400.', col: DN, at: [2, .3] },
        { n: 'NO LOAN', h: 'Down ≈ 13%', p: 'Still owns the coins. A 3× long survives too.', col: UP, at: [3, .3] }],
      beats: ['A coin trades at a hundred thousand dollars, and funding has been high for two weeks. Late Saturday, a headline hits, and the price drops five percent in ten minutes. Stock markets are closed, so there are fewer buyers.', 'A trader long at twenty times had a liquidation price about four and a half percent below entry. The exchange closes the position and sells, pushing price lower.', 'Each wave of forced selling triggers the next. The price falls to about eighty-seven thousand four hundred, and the ten-times longs are wiped out too.', 'A holder of the actual coins with no loan is down about thirteen percent on paper, but still owns them. By Monday, the price recovers half the drop. The leveraged traders are not there to see it.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'One force as the story', p: '"ETF money in, so only up."', col: DN, at: 1 },
        { icon: 'cal', h: 'The halving calendar', p: 'Four halvings, all different.', col: DN, at: 2 },
        { icon: 'bolt', h: 'Ignoring leverage', p: 'Crowded longs come before drops.', col: DN, at: 3 },
        { icon: 'clock', h: 'Forgetting weekends', p: 'Fewer buyers, no stock market.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating one force as the whole story, such as: ETF money is flowing in, so it can only go up.', 'Trading the halving calendar as if it were a schedule. There have been only four halvings, and each cycle looked different.', 'Ignoring leverage. Record funding rates and crowded longs have often come right before sharp drops.', 'And forgetting crypto trades all weekend and overnight, when stock markets are closed and fewer buyers are around.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SIZE FOR <span style="color:var(--gold)">THE SWINGS</span>',
      items: [{ icon: 'cash', h: 'No earnings: flows, leverage and mood move it', col: GOLD },
        { icon: 'bank', h: 'Easy money and rising stocks have helped. Tight money hurts.', col: INFO },
        { icon: 'bolt', h: 'Heavy leverage turns a small dip into a crash', col: DN },
        { icon: 'sliders', h: 'Size every position for a big move either way', col: UP }],
      beats: ['So, remember. Crypto has no earnings, so money flows, leverage and mood move it more than they move stocks.', 'Easy money and a rising stock market have often been tailwinds. Tight money and risk-off moods have been headwinds.', 'Heavy leverage makes the market fragile: forced selling can turn a small dip into a crash in minutes.', 'And forces explain moves better after the fact than before. Size every position for a big move, either way.'] },
  ],
});
