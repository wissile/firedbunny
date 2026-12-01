// Order types (Execution & Habits · lesson 1). Restates the lesson. Example: DEMO bid $25.00, ask $25.05; 200 shares;
// limit buy $25.02; stop $24.60; fills at $24.55. Checked: 25.05 − 25.00 = 0.05; (25.02 − 24.60) × 200 = 84;
// (25.02 − 24.55) × 200 = 94; 94 − 84 = 10.
VIDEO({
  id: 'l-orders', label: 'Execution & Habits · Lesson 1', url: 'firedbunny.com/lessons/order-types',
  endLine: 'Practice each order type in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Execution & Habits · lesson 1', title: ['ORDER ', 'TYPES'], size: 220,
      sub: 'Market buys speed. Limit controls price.<br>Stop gets you <span style="color:var(--gold)">out</span>.',
      beats: ['A market order buys speed, and a limit order controls price.', 'And a stop order gets you out when price turns against you.'] },

    { id: 'spread', lsize: 33, chap: 'Bid, ask and spread', type: 'formula', kick: 'Every stock has two prices at once', label: 'DEMO, a made-up stock',
      formula: 'ASK $25.05 − BID $25.00 = 5¢', fsize: 104,
      lines: [{ html: '<b>Bid</b>: the highest price buyers offer · <b>Ask</b>: the lowest price sellers accept', at: [0, .3] }, { html: 'The <b style="color:var(--gold)">spread</b> is a small cost you pay on every trade', at: [1, .3] }],
      beats: ['Every stock has two prices at once. The bid is the highest price buyers offer. The ask is the lowest price sellers accept.', 'The gap between them is the spread: a small cost you pay on every trade.'] },

    { id: 'types', chap: 'Three orders', type: 'cards', head: 'THREE <span style="color:var(--gold)">ORDERS</span>',
      cards: [{ icon: 'bolt', h: 'Market', p: 'Fills right away. You buy at the ask and sell at the bid.', col: INFO, at: [0, .3] },
        { icon: 'target', h: 'Limit', p: 'Fills only at your price or better. It may never fill.', col: GOLD, at: [0, 4.4] },
        { icon: 'shield', h: 'Stop', p: 'At your stop, it becomes a market order. It can fill below.', col: DN, at: [1, .3] }],
      beats: ['A market order fills right away at the best available price: you buy at the ask, and sell at the bid. A limit order fills only at your price or better, so it may never fill.', 'A stop order waits until price reaches your stop, then becomes a market order. It protects you from a bigger loss, but in a fast move it can fill below your stop. That difference is called slippage.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · 200 shares of DEMO · bid $25.00, ask $25.05',
      steps: [{ n: 'ENTRY', h: 'Limit buy $25.02', p: 'Not $25.05 at market. A seller fills it.', col: GOLD, at: [0, .3] },
        { n: 'STOP', h: 'Stop at $24.60', p: '($25.02 − $24.60) × 200 = $84 planned risk.', col: INFO, at: [1, .3] },
        { n: 'NEWS', h: 'DEMO drops fast', p: 'It touches $24.60. The stop becomes a market order.', col: DN, at: [2, .3] },
        { n: 'FILL', h: 'Best bid: $24.55', p: '($25.02 − $24.55) × 200 = $94 loss.', col: DN, at: [3, .3] }],
      beats: ['Here is an example. DEMO shows a bid of twenty-five dollars and an ask of twenty-five oh five. A market buy would fill at the ask, so you place a limit buy at twenty-five oh two instead, and a seller fills it.', 'Right after the fill, you set a stop at twenty-four sixty. Your planned risk is forty-two cents times two hundred: eighty-four dollars.', 'Bad news hits, and DEMO drops fast. Price touches twenty-four sixty, and your stop becomes a market order.', 'By then the best bid is twenty-four fifty-five, so that is where you fill. Your actual loss is ninety-four dollars.'] },

    { id: 'slip', chap: 'Slippage', type: 'bars', kick: 'Planned loss vs actual loss', max: 150, fmt: (v) => '$' + Math.round(v),
      items: [{ label: 'Planned', sub: 'stop at $24.60', v: 84, col: INFO, at: [0, .4] }, { label: 'Actual', sub: 'filled at $24.55', v: 94, col: DN, at: [0, 2] }],
      notes: [{ html: 'The extra <b style="color:var(--down)">$10</b> is slippage', at: [0, 3.6], top: 250 }],
      beats: ['The extra ten dollars is slippage. Expect a little on every stop, and more on thin or fast-moving stocks.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bolt', h: 'Market orders on thin stocks', p: 'A wide spread can cost more than your planned risk.', col: DN, at: 1 },
        { icon: 'target', h: 'Stops at round numbers', p: 'Many stops sit at $25.00.', col: DN, at: 2 },
        { icon: 'shield', h: '"A stop guarantees my price"', p: 'Gaps and fast moves can fill well below it.', col: DN, at: 3 },
        { icon: 'flag', h: 'No stop after the fill', p: 'Place it right away, with a clear head.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using market orders on thinly traded stocks. A wide spread can cost more than the risk you planned.', 'Placing stops at obvious round numbers like twenty-five dollars, where many other stops sit. Price often dips there, and then reverses.', 'Assuming a stop guarantees your price. Overnight gaps and fast moves can fill you well below it.', 'And entering without placing the stop. Put it in right after the fill, while your head is clear.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'KNOW <span style="color:var(--gold)">YOUR ORDERS</span>',
      items: [{ icon: 'bolt', h: 'Market: fast fill, price not guaranteed', col: INFO },
        { icon: 'target', h: 'Limit: price guaranteed, fill not guaranteed', col: GOLD },
        { icon: 'shield', h: 'Stop: triggers at your price, then fills at market', col: DN },
        { icon: 'flag', h: 'Place your stop as soon as you enter a trade', col: UP }],
      beats: ['So, remember. Market: a fast fill, but the price is not guaranteed.', 'Limit: the price is guaranteed, but the fill is not.', 'Stop: it triggers at your price, then fills at market.', 'And place your stop as soon as you enter a trade.'] },
  ],
});
