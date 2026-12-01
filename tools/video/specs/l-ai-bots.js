// Benefits and risks of trading bots (Trading with AI · lesson 5). Restates the lesson. Example: $10,000 account, 0.5% risk an
// order, 6 orders a day, 2% daily loss stop. Checked: 0.5% × 10,000 = 50; doubled 100; 2 × −100 = −200 = 2%; 4 × −100 = −400.
VIDEO({
  id: 'l-ai-bots', label: 'Trading with AI · Lesson 5', url: 'firedbunny.com/lessons/benefits-and-risks-of-trading-bots',
  endLine: 'Set up your own guardrails in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 5', title: ['BENEFITS AND RISKS ', 'OF TRADING BOTS'], size: 135,
      sub: 'A bot follows its rules perfectly,<br><span style="color:var(--gold)">including broken ones</span>',
      beats: ['A bot follows its rules perfectly, including broken ones.', 'So guardrails matter more than the strategy.'] },

    { id: 'good', chap: 'What bots do well', type: 'cards', head: 'WHAT BOTS <span style="color:var(--up)">DO WELL</span>', perRow: 4, height: 400,
      cards: [{ icon: 'check', h: 'Discipline', p: 'The same rules, size and stop every time.', col: UP, at: [0, .3] },
        { icon: 'heart', h: 'No emotions', p: 'No fear, no revenge, no hesitation.', col: UP, at: [0, 3] },
        { icon: 'bolt', h: 'Speed and reach', p: 'Many tickers at once, in a second.', col: UP, at: [1, .3] },
        { icon: 'book', h: 'A record', p: 'Every decision logged. Rules can be backtested.', col: UP, at: [1, 2.6] }],
      beats: ['What bots do well: discipline, because every signal gets the same rules, the same size and the same stop. And no emotions: no fear after a loss, no revenge trade, no hesitation.', 'Speed and reach: a bot can watch many tickers at once, and act in a second. And a record: every decision is logged, and rules written as code can be backtested.'] },

    { id: 'break1', chap: 'How bots break', type: 'cards', head: 'HOW BOTS <span style="color:var(--down)">BREAK</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: 'Bugs', p: 'A retry that sends an order twice.', col: DN, at: [0, .3] },
        { icon: 'plug', h: 'Outages', p: 'Internet, broker or AI service drops.', col: DN, at: [0, 3.4] },
        { icon: 'down', h: 'Slippage', p: 'Real fills are worse, most at the open.', col: DN, at: [1, .3] },
        { icon: 'layers', h: 'Regime change', p: 'Calm-trend rules in a choppy market.', col: DN, at: [1, 2.6] }],
      beats: ['How bots break. Bugs: a retry that sends an order twice doubles your risk, without warning. Outages: your internet, the broker or the AI service can drop while you hold a position.', 'Slippage: real fills are worse than the backtest, most of all at the open. And regime change: a strategy that worked in a calm trend can stop working in a choppy market, and the bot keeps trading it.'] },

    { id: 'break2', chap: 'How bots break', type: 'cards', head: 'AND <span style="color:var(--down)">FOUR MORE</span>', perRow: 4, height: 400,
      cards: [{ icon: 'flag', h: 'Over-trading', p: 'Dozens of small losses and fees.', col: DN, at: [0, .3] },
        { icon: 'robot', h: 'Different answers', p: 'Keep entries and exits as fixed rules.', col: DN, at: [0, 2.6] },
        { icon: 'cash', h: 'Limits and costs', p: 'Data and AI usage come out of your edge.', col: DN, at: [1, .3] },
        { icon: 'receipt', h: 'Taxes', p: 'Bots create wash sales constantly.', col: DN, at: [1, 3.4] }],
      beats: ['Over-trading: cheap signals turn into dozens of small losses and fees. And different answers: an AI model can respond differently to the same request, so keep entries and exits as fixed rules, and use the AI for research and checks.', 'APIs throttle heavy use, and data feeds and AI usage cost money that comes out of your edge. And buying back the same ticker within thirty days of a loss creates wash sales. Bots do this constantly.'] },

    { id: 'guard', chap: 'Guardrails', type: 'timeline', kick: 'Guardrails that keep a failure small',
      steps: [{ n: '01', h: 'Small account', p: 'A separate, hard budget.', col: GOLD, at: [0, 0.3] },
        { n: '02', h: 'Max orders', p: 'And max open positions.', col: GOLD, at: [0, 2.6] },
        { n: '03', h: 'Max daily loss', p: 'Then it stops until tomorrow.', col: DN, at: [0, 4.4] },
        { n: '04', h: 'Tickers, hours', p: 'Only the ones you allow.', col: INFO, at: [1, 0.3] },
        { n: '05', h: 'Stops at the broker', p: 'They work if the bot is offline.', col: UP, at: [1, 2.4] },
        { n: '06', h: 'Kill switch', p: 'On your phone. Plus a heartbeat.', col: VIOLET, at: [1, 5] }],
      beats: ['Guardrails keep a failure small. A separate, small account as the hard budget. Max orders per day, and max open positions. A max daily loss, after which the bot stops until tomorrow.', 'Allowed tickers and allowed hours. Stop orders resting at the broker, so protection works even if your bot is offline.', 'And a heartbeat check, a kill switch you can reach from your phone, and logs you actually read. Run every bot on paper first, then at tiny size.'] },

    { id: 'bug', chap: 'Example', type: 'bars', kick: 'Example · $10,000 account · 0.5% risk an order · 6 orders a day · 2% daily loss stop', max: 600, fmt: (v) => '$' + Math.round(v),
      items: [{ label: 'Risk per signal', sub: 'normally: 0.5%', v: 50, col: INFO, at: [0, .4] }, { label: 'With the bug', sub: 'every order sent twice', v: 100, col: FLAME, at: [1, .3] }, { label: 'Lost, then halted', sub: '2 doubled losses = 2%', v: 200, col: DN, at: [2, .3], fmt: (v) => '−$' + Math.round(v) }, { label: 'Without guardrails', sub: '4 doubled losses', v: 400, col: '#a8505a', at: [3, .3], fmt: (v) => '−$' + Math.round(v) }],
      beats: ['Here is a duplicate-order bug, caught. Normally, each signal risks half a percent of ten thousand dollars: fifty dollars.', 'On Tuesday, a retry bug sends every order twice, so each signal now risks a hundred.', 'The first two doubled trades both lose: minus two hundred, two percent of the account. The daily loss stop halts the bot, and your log shows two fills for every signal, so you fix the retry logic before Wednesday.', 'Without guardrails, four doubled losing trades would have cost four hundred, and the bug might have run for days.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'No limits, no kill switch', p: 'No daily loss limit or order cap.', col: DN, at: 1 },
        { icon: 'search', h: 'A clean backtest', p: 'That ignored slippage, fees, outages.', col: DN, at: 2 },
        { icon: 'robot', h: 'AI picking entries', p: 'Instead of fixed, testable rules.', col: DN, at: 3 },
        { icon: 'book', h: 'Unread logs', p: 'Until something goes badly wrong.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Running a bot with no daily loss limit, no order cap, and no kill switch.', 'Trusting a backtest that ignored slippage, fees and outages.', 'Letting an AI model decide entries freely, instead of following fixed, testable rules.', 'And never reading the logs, until something has already gone badly wrong.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'GUARDRAILS <span style="color:var(--gold)">FIRST</span>',
      items: [{ icon: 'heart', h: 'Bots remove emotion, not risk', col: GOLD },
        { icon: 'warn', h: 'Plan for bugs, outages, slippage and regime change', col: DN },
        { icon: 'shield', h: 'Small account, max orders, max daily loss, stops, kill switch', col: UP },
        { icon: 'robot', h: 'AI for research and checks. Fixed rules for execution.', col: INFO }],
      beats: ['So, remember. Bots remove emotion, not risk.', 'Plan for bugs, outages, slippage and regime change, before they happen.', 'Guardrails: a small account, max orders, a max daily loss, stops at the broker, and a kill switch.', 'And use AI for research and checks. Use fixed rules for execution.'] },
  ],
});
