// Blending styles (Trading Styles · lesson 4). Example from the lesson: $30,000 split: core 60% $18,000 index funds; swing and
// wheel 25% $7,500 (one cash-secured put on a $30 stock ties up $3,000); day trading 5% $1,500 (1% = $15 a trade); cash 10%
// $3,000. A rough month takes the day bucket down 20% to $1,200: it pauses for review; the core is untouched; cost $300.
// Body: 1% of a $2,500 bucket = $25.
VIDEO({
  id: 'l-blend', label: 'Trading Styles · Lesson 4', url: 'firedbunny.com/lessons/blending-styles',
  endLine: 'Plan your own buckets in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading Styles · lesson 4', title: ['BLENDING ', 'STYLES'], size: 200,
      sub: 'Split one account into <span style="color:var(--gold)">buckets</span>,<br>each with its own rules',
      beats: ['You can mix styles.', 'As long as each one gets its own bucket of money, and its own rules.'] },

    { id: 'buckets', chap: 'Buckets', type: 'donut', kick: 'Example · splitting a $30,000 account · one example blend', center: '$30,000',
      parts: [{ label: 'Core · index funds', v: 60, show: '60% · $18,000', col: UP, at: [0, .3], p: 'Add to it. Do not trade it.' },
        { label: 'Swing and the wheel', v: 25, show: '25% · $7,500', col: GOLD, at: [1, .3], p: 'One put on a $30 stock ties up $3,000.' },
        { label: 'Day trading', v: 5, show: '5% · $1,500', col: FLAME, at: [2, .3], p: '1% of this bucket = $15 a trade.' },
        { label: 'Cash', v: 10, show: '10% · $3,000', col: INFO, at: [3, .3], p: 'Ready for a sale in the market.' }],
      beats: ['Here is one example blend, for a thirty thousand dollar account. The core, sixty percent, is eighteen thousand in index funds, that you add to and do not trade.', 'Swing trades and the wheel get twenty-five percent: seventy-five hundred. One cash-secured put on a thirty dollar stock ties up three thousand of it.', 'Day trading gets five percent: fifteen hundred. Risking one percent of this bucket means fifteen dollars per day trade.', 'And ten percent, three thousand, stays in cash, ready for a sale in the market. Your own split depends on your goals and your time.'] },

    { id: 'rules', chap: 'Separate rules', type: 'cards', head: 'KEEP THE BUCKETS <span style="color:var(--gold)">SEPARATE</span>',
      cards: [{ icon: 'lock', h: 'Never sell the core', p: 'Not to cover a losing trade.', col: UP, at: [0, 2.6] },
        { icon: 'flag', h: 'A loss limit per bucket', p: 'When it is hit, pause and review before adding money.', col: DN, at: [0, 4.4] },
        { icon: 'sliders', h: 'Size from the bucket', p: '1% of a $2,500 bucket is $25 a trade. Plenty while you learn.', col: GOLD, at: [1, .3] }],
      beats: ['Keep the buckets separate. Never sell the core to cover a losing trade. If a bucket hits its loss limit, pause it, and review before adding money.', 'Size day trades from the day-trading bucket, not the whole account. One percent of a twenty-five hundred dollar bucket is twenty-five dollars per trade, which is plenty while you learn.'] },

    { id: 'month', chap: 'A rough month', type: 'bars', kick: 'A rough month for the day-trading bucket', max: 20000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Day bucket', sub: '−20%: hits its limit, pauses', v: 1200, col: FLAME, at: [0, .4] }, { label: 'Core', sub: 'untouched', v: 18000, col: UP, at: [0, 3] }],
      notes: [{ html: 'A bad month of day trading costs <b style="color:var(--down)">$300</b>, not the whole account', at: [1, .3], top: 250 }],
      beats: ['Now a rough month takes the day bucket down twenty percent, to twelve hundred. It hits its loss limit, and pauses for review. The core is untouched.', 'A bad month of day trading cost three hundred dollars, not the whole account.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: 'Refilling from the core', p: 'To top up a losing trading bucket.', col: DN, at: 1 },
        { icon: 'sliders', h: 'Sizing from the whole account', p: 'Size day trades from their bucket.', col: DN, at: 2 },
        { icon: 'cash', h: 'No cash', p: 'Then you cannot act when prices drop.', col: DN, at: 3 },
        { icon: 'up', h: 'Trading buckets outgrow the core', p: 'Quietly, over time.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Moving money from the core to refill a losing trading bucket.', 'Sizing day trades from the whole account, instead of the day-trading bucket.', 'Keeping no cash, so you cannot act when prices drop.', 'And letting the trading buckets quietly grow bigger than the core.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BUCKETS <span style="color:var(--gold)">& RULES</span>',
      items: [{ icon: 'layers', h: 'Give each style its own bucket and its own rules', col: GOLD },
        { icon: 'lock', h: 'Keep the long-term core the biggest bucket', col: UP },
        { icon: 'sliders', h: 'Size trades from their bucket, not the whole account', col: INFO },
        { icon: 'flag', h: 'A bucket that hits its loss limit pauses until you review it', col: DN }],
      beats: ['So, remember. Give each style its own bucket, and its own rules.', 'Keep the long-term core the biggest bucket.', 'Size trades from their bucket, not the whole account.', 'And a bucket that hits its loss limit pauses, until you review it.'] },
  ],
});
