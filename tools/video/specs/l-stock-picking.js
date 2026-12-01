// Which stocks to trade (Risk & Sizing · lesson 5). Example from the lesson: premarket scan 40 → ≥1M shares/day 14 → spread
// ≤ $0.03 9 → news + RVOL ≥ 2× 5 → clean PDH/PMH levels 3 (DEMO-A, DEMO-B, DEMO-C). Body: $0.10 spread × 100 shares = $10.
// Mistakes: a $0.20 spread on a $0.50 stop = 40% of the risk.
VIDEO({
  id: 'l-stock-picking', label: 'Risk & Sizing · Lesson 5', url: 'firedbunny.com/lessons/which-stocks-to-trade',
  endLine: 'Try the filters yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Risk & Sizing · lesson 5', title: ['WHICH STOCKS ', 'TO TRADE'], size: 170,
      sub: 'Filter thousands of stocks down to<br>a <span style="color:var(--gold)">short watchlist</span> worth your time',
      beats: ['Trade stocks that are liquid, moving for a reason, and cheap to get in and out of.'] },

    { id: 'liquid', chap: 'Liquidity', type: 'versus', kick: 'Liquidity: how many shares trade every day',
      left: { h: 'Liquid', icon: 'check', col: UP, at: 0, items: ['About 1 million or more shares a day', 'Your order fills fast', 'Near the price you see'] },
      right: { h: 'Thin', icon: 'warn', col: DN, at: 1, items: ['Few shares trade', 'Fills wander from the price', 'You can get stuck'] },
      beats: ['Liquidity means lots of shares trade every day. In a liquid stock, your order fills fast, near the price you see.', 'In a thin stock, you can get stuck.'] },

    { id: 'spread', chap: 'The spread', type: 'formula', kick: 'The bid-ask spread: the gap between the best price to sell and to buy', label: 'A cost the moment you enter',
      formula: 'SPREAD × SHARES', fsize: 130,
      lines: [{ html: '$0.10 spread × 100 shares = <b style="color:var(--down)">$10</b> gone on entry', at: [0, 4] }, { html: 'Day traders want a spread of <b style="color:var(--gold)">a penny or two</b>', at: [1, .3] }],
      beats: ['The bid-ask spread is the gap between the best price to sell, and the best price to buy. A ten cent spread costs you ten dollars per hundred shares, the moment you enter.', 'Day traders want a spread of a penny or two.'] },

    { id: 'inplay', chap: 'In play', type: 'cards', head: 'MOVING <span style="color:var(--gold)">FOR A REASON</span>',
      cards: [{ icon: 'bolt', h: 'Relative volume 2× or more', p: 'Today\'s volume against normal. It usually means news.', col: GOLD, at: [0, .3] },
        { icon: 'globe', h: 'News brings the moves', p: 'Stocks with no reason to move tend to drift and chop.', col: UP, at: [0, 3.6] },
        { icon: 'x', h: 'Skip very cheap stocks', p: 'They move a lot, but are easy to push around.', col: DN, at: [1, .3] }],
      beats: ['Relative volume, or RVOL, compares today\'s volume to normal. An RVOL of two or more usually means news, and news brings the moves.', 'Very cheap stocks move a lot, but are easy to push around, so most traders skip them.'] },

    { id: 'funnel', chap: 'Example', type: 'bars', kick: 'Example · building a morning watchlist · made-up tickers', max: 44, fmt: (v) => Math.round(v) + ' stocks',
      items: [{ label: 'Scanner', sub: 'up or down 3%+', v: 40, col: '#3a4766', at: [0, .3] }, { label: '1M+ shares', sub: 'a day on average', v: 14, col: INFO, at: [1, .3] }, { label: 'Spread', sub: '$0.03 or less', v: 9, col: VIOLET, at: [2, .3] }, { label: 'In play', sub: 'news + RVOL 2×', v: 5, col: GOLD, at: [3, .3] }, { label: 'Clean levels', sub: 'DEMO-A, B and C', v: 3, col: UP, at: [4, .3] }],
      beats: ['Here is an example. Your premarket scanner lists forty stocks, up or down more than three percent.', 'Drop anything that trades under one million shares a day on average. Fourteen are left.', 'Drop anything with a spread wider than three cents. Nine are left.', 'Keep only those with news, and relative volume of two times or more. Five are left.', 'Mark the levels on each. Three have clean PDH and PMH lines. That is your watchlist: three stocks, each with a reason to move, tight spreads, and levels you can plan around.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'rocket', h: 'Thin, cheap movers', p: 'Spreads and slippage eat the profits.', col: DN, at: 1 },
        { icon: 'eye', h: '15 tickers at once', p: 'And missing the setup on all of them.', col: DN, at: 2 },
        { icon: 'sliders', h: 'No reason to move', p: 'They tend to drift and chop.', col: DN, at: 3 },
        { icon: 'receipt', h: 'Ignoring the spread', p: '$0.20 on a $0.50 stop is 40% of your risk.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Trading thin, low-priced stocks because they move a lot. Wide spreads and slippage eat the profits.', 'Watching fifteen tickers at once, and missing the setup on all of them.', 'Picking stocks with no news, or reason to move. They tend to drift and chop.', 'And ignoring the spread when you size. A twenty cent spread on a fifty cent stop is forty percent of your risk, gone on entry and exit.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A SHORT, <span style="color:var(--gold)">SHARP LIST</span>',
      items: [{ icon: 'check', h: 'Liquid: about 1 million or more shares a day', p: 'Tight spread: a few cents or less.', col: GOLD },
        { icon: 'bolt', h: 'In play: news and relative volume of 2× or more', col: UP },
        { icon: 'eye', h: 'Keep the watchlist to 2 to 4 stocks you know well', col: INFO }],
      beats: ['So, remember. Trade liquid stocks, about a million or more shares a day, with a spread of a few cents or less.', 'Look for stocks in play: news, and relative volume of two times or more.', 'And keep the watchlist to two to four stocks you know well.'] },
  ],
});
