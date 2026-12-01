// Backtest before you trust (Trading with AI · lesson 7). Restates the lesson. Example: made-up DEMO, 13/48 EMA cross, daily
// bars 2019–2024. Checked: +118% = ×2.18; 0.9995^92 = 0.955; 2.18 × 0.955 = 2.08 → +108%; 46 trades = 92 fills.
VIDEO({
  id: 'l-backtest', label: 'Trading with AI · Lesson 7', url: 'firedbunny.com/lessons/backtest-before-you-trust',
  endLine: 'Copy the honest-test prompt from the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 7', title: ['BACKTEST BEFORE ', 'YOU TRUST'], size: 170,
      sub: 'A backtest can show a strategy does not work.<br>It can never <span style="color:var(--gold)">prove</span> one does.',
      beats: ['A backtest can show a strategy does not work. It can never prove one does.', 'So test honestly, and keep some data aside.'] },

    { id: 'where', chap: 'Where to run one', type: 'cards', head: 'WHERE TO <span style="color:var(--gold)">RUN ONE</span>', perRow: 4, height: 400,
      cards: [{ icon: 'candle', h: 'TradingView', p: 'The Strategy Tester, with a Pine strategy script.', col: INFO, at: [0, .3] },
        { icon: 'book', h: 'Python', p: 'backtesting.py, vectorbt, backtrader.', col: GOLD, at: [1, .3] },
        { icon: 'globe', h: 'QuantConnect', p: 'Cloud, years of data, many markets.', col: VIOLET, at: [1, 2.6] },
        { icon: 'robot', h: 'AI', p: 'Writes the code. Read it line by line.', col: UP, at: [1, 4.6] }],
      beats: ['A backtest runs your exact rules over past prices, and records every trade they would have made. AI is very good at writing backtest code. It is just as good at writing one that quietly cheats.', 'You can run one in TradingView\'s Strategy Tester, in Python libraries such as backtesting.py, or on QuantConnect. Or ask AI for the code in any of these. Then read it line by line, before you believe a single number.'] },

    { id: 'traps', chap: 'The six traps', type: 'cards', head: 'THE SIX <span style="color:var(--down)">TRAPS</span> · PART 1',
      cards: [{ icon: 'eye', h: 'Look-ahead bias', p: 'Decide on the close, fill at the next open.', col: DN, at: [0, .3] },
        { icon: 'building', h: 'Survivorship bias', p: 'Use the stock list as it was at the time.', col: DN, at: [1, .3] },
        { icon: 'sliders', h: 'Overfitting', p: 'Every setting you tune flatters the past.', col: DN, at: [2, .3] }],
      beats: ['Look-ahead bias: the rules use something not known yet, such as buying at the same close that created the signal. Decide on the close, and fill at the next open.', 'Survivorship bias: testing on today\'s index members leaves out the companies that went bust.', 'Overfitting: every extra setting you tune makes the past look better, and the future worse.'] },

    { id: 'traps2', chap: 'The six traps', type: 'cards', head: 'THE SIX <span style="color:var(--down)">TRAPS</span> · PART 2',
      cards: [{ icon: 'percent', h: 'Too few trades', p: 'Aim for 100 or more before trusting a win rate.', col: DN, at: [0, .3] },
        { icon: 'receipt', h: 'Ignoring costs', p: 'Spreads, fees and slippage add up.', col: DN, at: [1, .3] },
        { icon: 'layers', h: 'Regime change', p: 'Test calm, falling and rising years.', col: DN, at: [2, .3] }],
      beats: ['Too few trades: fifteen trades says almost nothing. Aim for a hundred or more before you trust a win rate.', 'Ignoring costs: spreads, fees and slippage matter most for strategies that trade often.', 'And regime change: a trend system from a rising market can bleed in a sideways one.'] },

    { id: 'split', chap: 'Out-of-sample', type: 'timeline', kick: 'In-sample, out-of-sample, walk-forward',
      steps: [{ n: 'IN-SAMPLE', h: 'Tune here only', p: 'The first part of your data.', col: GOLD, at: [0, .3] },
        { n: 'OUT-OF-SAMPLE', h: 'Run once', p: 'The part you never looked at. Collapse = noise.', col: UP, at: [0, 3.4] },
        { n: 'WALK-FORWARD', h: 'Repeat and roll', p: 'Tune on one window, test the next. Add up the tests.', col: INFO, at: [1, .3] }],
      beats: ['Split your data. Tune only on the first part, the in-sample data. Then run the finished rules once on the out-of-sample part you never looked at. If the results collapse, the edge was fitted to noise.', 'A walk-forward test repeats this: tune on one window, test on the next, roll forward, and add up only the test windows.'] },

    { id: 'stats', chap: 'The numbers that matter', type: 'cards', head: 'THE NUMBERS <span style="color:var(--gold)">THAT MATTER</span>', perRow: 4, height: 400,
      cards: [{ icon: 'layers', h: 'Trade count', p: 'Enough to mean something.', col: INFO, at: [0, .3] },
        { icon: 'scale', h: 'Profit factor', p: 'Gross profit ÷ gross loss. 1.3 to 2 after costs is healthy.', col: GOLD, at: [0, 3] },
        { icon: 'down', h: 'Max drawdown', p: 'The worst drop you would have sat through.', col: DN, at: [1, .3] },
        { icon: 'percent', h: 'Expectancy', p: 'The average result per trade.', col: UP, at: [1, 2.6] }],
      beats: ['The numbers that matter: the number of trades. Profit factor: gross profit divided by gross loss. Above one made money, one point three to two after costs is healthy, and far above that usually means something is wrong.', 'Max drawdown, the worst drop you would have had to sit through. And expectancy, which ties it all together. A seventy percent win rate means nothing if the losers are four times the winners.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a 13/48 EMA cross on made-up DEMO · daily bars', max: 200, fmt: (v) => '+' + Math.round(v) + '%',
      items: [{ label: 'As first coded', sub: '2019–2022 · PF 2.1', v: 160, col: '#56627e', at: [0, .4] }, { label: 'Next-open fills', sub: 'no look-ahead', v: 118, col: INFO, at: [1, .3] }, { label: 'With costs', sub: '0.05% a side · 92 fills', v: 108, col: GOLD, at: [2, .3] }, { label: 'Out-of-sample', sub: '2023–2024 · PF 1.05', v: 6, col: DN, at: [3, .3] }],
      notes: [{ html: 'Buying and holding in 2023–2024: <b style="color:var(--up)">+21%</b>', at: [3, 4], top: 250 }],
      beats: ['You test a thirteen and forty-eight EMA cross on DEMO, from 2019 to 2022, and get plus one hundred sixty percent, with a profit factor of two point one.', 'Reading the code, you see it buys at the same close that triggered the signal. Switching fills to the next day\'s open drops the result to plus one hundred eighteen.', 'Adding costs and slippage over forty-six trades, ninety-two fills, trims it to about plus one hundred eight percent.', 'Then you run the exact same settings once on 2023 and 2024, data you never touched: plus six percent, with a profit factor of one point oh five, while buying and holding made plus twenty-one. The edge was mostly fitted to the first period, so it stays on paper.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'Same-bar fills', p: 'Look-ahead bias.', col: DN, at: 1 },
        { icon: 'building', h: 'Only today\'s stocks', p: 'The failures are missing.', col: DN, at: 2 },
        { icon: 'sliders', h: 'A perfect curve', p: 'Tweaked, then called an edge.', col: DN, at: 3 },
        { icon: 'receipt', h: 'No costs', p: 'On a strategy that trades often.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Filling trades at the close of the same bar that created the signal. That is look-ahead bias.', 'Testing only on stocks that exist today, so every company that failed is missing from the results.', 'Tweaking settings until the equity curve looks perfect, then calling it an edge.', 'And ignoring costs and slippage on a strategy that trades many times a week.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TEST <span style="color:var(--gold)">HONESTLY</span>',
      items: [{ icon: 'search', h: 'A backtest can reveal there is no edge. It cannot prove one.', col: GOLD },
        { icon: 'lock', h: 'Keep out-of-sample data untouched until the very end', col: UP },
        { icon: 'scale', h: 'Trade count, profit factor, drawdown and expectancy', col: INFO },
        { icon: 'book', h: 'Paper trade a strategy before it gets real money', col: VIOLET }],
      beats: ['So, remember. A backtest can reveal there is no edge. It cannot prove there is one.', 'Keep out-of-sample data untouched, until the very end.', 'Judge by trade count, profit factor, drawdown and expectancy, not win rate alone.', 'And paper trade a strategy before it gets real money.'] },
  ],
});
