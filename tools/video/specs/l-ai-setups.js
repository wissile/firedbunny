// Setups worth automating (Trading with AI · lesson 6). Restates the lesson. Example: DEMO opening range $40.10–$40.90,
// $50 risk. Checked: midpoint 40.50; 41.02 − 40.50 = 0.52; 50 ÷ 0.52 = 96.2 → 96; 41.02 + 2 × 0.52 = 42.06;
// 96 × 1.04 = 99.84; 96 × 0.52 = 49.92.
VIDEO({
  id: 'l-ai-setups', label: 'Trading with AI · Lesson 6', url: 'firedbunny.com/lessons/setups-worth-automating',
  endLine: 'Write your own rules in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 6', title: ['SETUPS WORTH ', 'AUTOMATING'], size: 180,
      sub: '"Looks strong" has to become <span style="color:var(--gold)">a number</span>',
      beats: ['A bot can only follow rules a computer can check.', 'So "looks strong" has to become a number.'] },

    { id: 'exact', chap: 'Exact rules', type: 'versus', kick: 'Why rules must be exact',
      left: { h: 'For you', icon: 'user', col: DN, at: 0, items: ['"Buy when it breaks out strongly"', 'Means nothing to a computer'] },
      right: { h: 'For a bot', icon: 'robot', col: UP, at: 1, items: ['A 5-minute close above $40.90', 'Volume above 1.5× its 20-bar average', 'Before 11:00 ET'] },
      beats: ['"Buy when it breaks out strongly" means something to you, and nothing to a computer.', '"Buy when a five-minute candle closes above forty ninety, on volume above one and a half times its twenty-bar average, before eleven Eastern" can be checked on every bar, tested on past data, and followed the same way every time.'] },

    { id: 'four', chap: 'Four parts', type: 'cards', head: 'EVERY RULE <span style="color:var(--gold)">NEEDS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'globe', h: 'A market', p: 'What it trades.', col: INFO, at: [0, .3] },
        { icon: 'target', h: 'An entry', p: 'A condition a computer can check.', col: GOLD, at: [0, 1.6] },
        { icon: 'flag', h: 'An exit', p: 'Stop, target and time.', col: DN, at: [0, 2.8] },
        { icon: 'sliders', h: 'A size', p: 'Plus filters, like above VWAP.', col: UP, at: [0, 4.4] }],
      beats: ['Every rule needs four things: a market, an entry condition, an exit with a stop, target and time, and a size. Filters, such as trading only above VWAP, or only above the two hundred EMA, cut down the bad signals.'] },

    { id: 'six', chap: 'The six setups', type: 'timeline', kick: 'Six setups from earlier lessons', head: 'SIX SETUPS <span style="color:var(--gold)">TO AUTOMATE</span>',
      steps: [{ n: '01', h: 'PMH retest', p: 'With a VWAP filter.', col: GOLD, at: [0, .3] },
        { n: '02', h: 'Opening range', p: 'Trade the close above the 15-minute box.', col: GOLD, at: [0, 2.8] },
        { n: '03', h: 'EMA pullback', p: 'In an uptrend.', col: INFO, at: [0, 6] },
        { n: '04', h: 'RSI(2) dip', p: 'Index ETF above its 200-day.', col: INFO, at: [1, .3] },
        { n: '05', h: 'The wheel', p: 'On a stock you want to own.', col: UP, at: [1, 3.4] },
        { n: '06', h: 'Monthly DCA', p: 'Into an index fund.', col: UP, at: [1, 5.4] }],
      beats: ['Six setups from earlier lessons. A PMH break and retest, with a VWAP filter. An opening range breakout: the first fifteen minutes set a box, and you trade the close above it. And an EMA pullback in an uptrend.', 'An RSI two dip on a broad index ETF above its two hundred-day average. The wheel, on a stock you want to own. And monthly dollar-cost averaging into an index fund. Slow, end-of-day setups are the easiest to automate and to check.'] },

    { id: 'chain', chap: 'From alert to order', type: 'timeline', kick: 'From alert to order · each link can fail, so log every step',
      steps: [{ n: 'ALERT', h: 'TradingView', p: 'Fires when your conditions are met.', col: INFO, at: [0, .3] },
        { n: 'WEBHOOK', h: 'A short message', p: 'To a service you control.', col: INFO, at: [0, 3] },
        { n: 'YOUR CODE', h: 'Checks and sizes', p: 'The rules, again.', col: GOLD, at: [0, 5.4] },
        { n: 'ORDER', h: 'Broker API', p: 'Or an agent that waits for your approval.', col: UP, at: [1, .3] }],
      beats: ['A common pattern: a TradingView alert fires when your conditions are met, and sends a webhook, a short message, to a service you control. Your code checks the rules again, and sizes the trade.', 'Then it places the order through a broker API, or an AI agent prepares the order and waits for your approval. Each link in that chain can fail, so log every step.'] },

    { id: 'orb', chap: 'Example', type: 'timeline', kick: 'Example · opening range breakout, written for a bot · DEMO is made up · $50 risk',
      steps: [{ n: '9:30–9:45', h: '$40.10 to $40.90', p: 'The opening range.', col: INFO, at: [0, .3] },
        { n: '9:55', h: 'Close $41.02', p: 'On 2.1× normal volume. Entry.', col: UP, at: [1, .3] },
        { n: 'STOP', h: '$40.50', p: 'The range midpoint: 52¢ a share.', col: DN, at: [1, 3.4] },
        { n: 'SIZE', h: '$50 ÷ 52¢ = 96', p: '96.2, rounded down.', col: GOLD, at: [2, .3] }],
      beats: ['From nine thirty to nine forty-five, DEMO trades between forty ten and forty ninety. That is the opening range. The rule: buy when a five-minute candle closes above forty ninety, on high volume, before eleven.', 'At nine fifty-five, a candle closes at forty-one oh two, on two point one times normal volume. Entry forty-one oh two, stop at the range midpoint, forty fifty: fifty-two cents a share.', 'Size: fifty dollars divided by fifty-two cents is ninety-six point two, rounded down to ninety-six shares.'] },

    { id: 'target', chap: 'Example', type: 'formula', kick: 'Target 2R · anything still open is closed at 15:55 ET', label: 'Target',
      formula: '$41.02 + 2 × 52¢ = $42.06', fsize: 110,
      lines: [{ html: 'Target fills: 96 × $1.04 = <b style="color:var(--up)">+$99.84</b>, about 2R', at: [0, 3.4] }, { html: 'Stop fills: 96 × 52¢ = <b style="color:var(--down)">−$49.92</b>', at: [0, 6] }],
      beats: ['Target two R: forty-one oh two, plus two times fifty-two cents, is forty-two oh six. If the target fills, that is ninety-nine eighty-four, about two R. If the stop fills, minus forty-nine ninety-two. Anything still open is closed at three fifty-five.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'Words a computer can\'t check', p: '"Strong", "clean", "looks ready".', col: DN, at: 1 },
        { icon: 'robot', h: 'Untested setups', p: 'Never traded by hand or backtested.', col: DN, at: 2 },
        { icon: 'flag', h: 'Missing exits', p: 'Time stop, end of day, gaps.', col: DN, at: 3 },
        { icon: 'clock', h: 'Ignoring slippage', p: 'Fast setups at the open.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using words a computer cannot check, like strong, clean, or looks ready.', 'Automating a setup you have never traded by hand, or backtested.', 'Forgetting exit rules: the time stop, the end-of-day close, and what happens on a gap.', 'And running fast intraday setups without counting slippage at the open.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'RULES <span style="color:var(--gold)">A COMPUTER CAN CHECK</span>',
      items: [{ icon: 'target', h: 'Every rule needs a number: price, volume, time and size', col: GOLD },
        { icon: 'cal', h: 'End-of-day setups like RSI(2) and DCA are easiest', col: UP },
        { icon: 'bolt', h: 'Fast setups need clean data and slippage in the backtest', col: DN },
        { icon: 'search', h: 'Backtest and paper trade before real money', col: INFO }],
      beats: ['So, remember. Every rule needs a number: price, volume, time and size.', 'Daily, end-of-day setups such as RSI two and dollar-cost averaging are the easiest to automate.', 'Fast intraday setups need clean data, low delays, and slippage in the backtest.', 'And backtest and paper trade every setup before real money.'] },
  ],
});
