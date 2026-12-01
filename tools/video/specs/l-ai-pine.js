// Build a TradingView indicator with AI (Trading with AI · lesson 8). Restates the lesson. Example: a PDH breakout alert;
// 10 sessions, 6 signals, all 6 match. No arithmetic beyond the counts.
VIDEO({
  id: 'l-ai-pine', label: 'Trading with AI · Lesson 8', url: 'firedbunny.com/lessons/build-a-tradingview-indicator-with-ai',
  endLine: 'Copy the working prompt from the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 8', title: ['BUILD A TRADINGVIEW ', 'INDICATOR WITH AI'], size: 124,
      sub: 'A first draft in minutes.<br><span style="color:var(--gold)">Checks</span> make it trustworthy.',
      beats: ['AI writes the first draft of your indicator in minutes.', 'Exact rules, pasted errors and a careful visual check make it trustworthy.'] },

    { id: 'loop', chap: 'The loop', type: 'timeline', kick: 'TradingView indicators are written in Pine Script', head: 'THE <span style="color:var(--gold)">LOOP</span>',
      steps: [{ n: '01', h: 'Exact rules', p: 'Timeframe, level, what "strong volume" means.', col: GOLD, at: [0, 2.6] },
        { n: '02', h: 'Ask for v6', p: '"//@version=6" on the first line.', col: INFO, at: [1, .3] },
        { n: '03', h: 'Pine Editor', p: 'Save, then Add to chart.', col: INFO, at: [1, 2.6] },
        { n: '04', h: 'Paste errors', p: 'Word for word. Keep the rules.', col: DN, at: [2, .3] },
        { n: '05', h: 'Check by eye', p: 'Bar by bar, several sessions.', col: UP, at: [2, 3] },
        { n: '06', h: 'Alerts', p: 'Once per bar close.', col: VIOLET, at: [3, .3] }],
      beats: ['You do not need to learn Pine Script to build your own indicator. First, write the rule in plain words, with real numbers: which timeframe, which level, what counts as strong volume.', 'Ask for Pine Script version six, and say the first line must set version six. Paste the code into TradingView\'s Pine Editor, press Save, then Add to chart.', 'If it fails, copy the error message word for word and paste it back, and ask for a fix that keeps the rules unchanged. Then check it visually, bar by bar, over several sessions.', 'Add alerts set to fire once per bar close, and turn it into a strategy script to backtest it.'] },

    { id: 'errors', chap: 'Errors AI makes', type: 'cards', head: 'THE ERRORS <span style="color:var(--down)">AI MAKES MOST</span>', perRow: 4, height: 420,
      cards: [{ icon: 'clock', h: 'Old syntax', p: 'v4 or v5: study(), security() without request.', col: DN, at: [0, .3] },
        { icon: 'eye', h: 'Repainting', p: 'For yesterday\'s levels, use high[1] and low[1].', col: DN, at: [0, 3.4] },
        { icon: 'cal', h: 'Wrong sessions', p: 'Premarket levels need extended hours on.', col: DN, at: [1, .3] },
        { icon: 'sliders', h: 'Changed rules', p: 'Your 2× volume quietly becomes 1.5×.', col: DN, at: [1, 3] }],
      beats: ['The errors AI makes most. Old syntax: many models still write version four or five code. Repainting: reading the current day with lookahead on shows values that were not known yet. For previous-day levels, use the high and low of one bar back.', 'Wrong sessions: premarket levels only exist when the chart has extended hours turned on. And changed rules: while fixing an error, the AI quietly swaps your two times volume for one and a half. Re-read the rules each round.'] },

    { id: 'check', chap: 'Check it yourself', type: 'cards', head: 'COMPILING ≠ <span style="color:var(--gold)">CORRECT</span>',
      cards: [{ icon: 'target', h: 'Mark levels by hand', p: 'Then compare. Scroll at least five sessions.', col: GOLD, at: [0, 2] },
        { icon: 'clock', h: 'Bar Replay', p: 'Watch signals appear, and confirm they do not change.', col: INFO, at: [1, .3] },
        { icon: 'search', h: 'Data Window', p: 'Exact values on any bar.', col: UP, at: [1, 3.4] }],
      beats: ['Compiling only means the code is valid, not that it is right. Mark a few levels by hand, then compare, and scroll through at least five sessions.', 'Use Bar Replay to watch signals appear in real time, and confirm they do not change afterwards. And open the Data Window to read exact values on any bar.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a PDH breakout alert: a 5-minute close above yesterday\'s high, on 2× volume',
      steps: [{ n: 'DRAFT 1', h: '"security" undeclared', p: 'The AI used v4 syntax.', col: DN, at: [0, .3] },
        { n: 'FIX 1', h: 'request.security', p: 'Error pasted back. It compiles.', col: GOLD, at: [1, .3] },
        { n: 'CHART', h: 'The PDH line climbs', p: 'It reads today\'s high. Fix: one bar back.', col: DN, at: [2, .3] },
        { n: 'CHECK', h: '6 of 6 match', p: '10 sessions, then the alert, once per bar close.', col: UP, at: [3, .3] }],
      beats: ['You ask for an alert when a five-minute candle closes above yesterday\'s high, with volume at least twice the twenty-bar average. The first draft fails with an error that "security" is undeclared. The AI used version four syntax.', 'You paste the error back, word for word. It switches to request dot security, and the script compiles.', 'But on the chart, the PDH line climbs during the day, so it is reading today\'s high. You ask for one bar back, and the line now stays flat all session.', 'You scroll ten sessions and find six signals. All six match candles you would have flagged by hand, so you create the alert, set to once per bar close.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'book', h: 'No version named', p: 'Then v4 code that won\'t compile.', col: DN, at: 1 },
        { icon: 'check', h: '"It compiles, so it works"', p: 'Check it against bars you marked.', col: DN, at: 2 },
        { icon: 'eye', h: 'Lookahead on today', p: 'Past signals show unknown prices.', col: DN, at: 3 },
        { icon: 'sliders', h: 'Numbers that drift', p: 'The AI changes them while fixing.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Not naming the Pine version, then getting version four code that will not compile.', 'Trusting a line because it compiles, without checking it against bars you marked by hand.', 'Using lookahead on the current period, so past signals show prices that were not known yet.', 'And letting the AI change your numbers while it fixes errors.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'DRAFT, FIX, <span style="color:var(--gold)">CHECK</span>',
      items: [{ icon: 'target', h: 'Exact rules with numbers. Ask for Pine Script v6.', col: GOLD },
        { icon: 'warn', h: 'Paste errors back word for word, and keep the rules fixed', col: DN },
        { icon: 'eye', h: 'Check visually over several sessions before trusting alerts', col: INFO },
        { icon: 'search', h: 'Convert to a strategy and backtest before trading it', col: UP }],
      beats: ['So, remember. Give exact rules with numbers, and ask for Pine Script version six.', 'Paste errors back word for word, and keep the rules fixed.', 'Check visually over several sessions, before you rely on alerts.', 'And convert to a strategy and backtest, before trading the signal.'] },
  ],
});
