// Keep a journal (Execution & Habits · lesson 5). Restates the lesson. Example: 10 trades, $100 risk each.
// Checked: 4 × 2.1 = 8.4R; 6 × −1 = −6R; 8.4 − 6 = 2.4R = $240; 4 ÷ 10 = 40%; 2.4 ÷ 10 = 0.24R; 5 of 6 losers after 11:00;
// without them: 2.4 + 5 = 7.4R (= 8.4 − 1); 5R × $100 = $500.
VIDEO({
  id: 'l-journal', label: 'Execution & Habits · Lesson 5', url: 'firedbunny.com/lessons/keep-a-journal',
  endLine: 'Start your own journal in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Execution & Habits · lesson 5', title: ['KEEP A ', 'JOURNAL'], size: 220,
      sub: 'Write down every trade in <span style="color:var(--gold)">R</span>.<br>After 30 trades, the numbers show your edge.',
      beats: ['Write down every trade, in R multiples.', 'After thirty trades, the numbers show you whether you have a real edge.'] },

    { id: 'r', chap: 'R multiples', type: 'formula', kick: 'Measure a trade by the risk you took', label: 'An R multiple',
      formula: 'R = (EXIT − ENTRY) ÷ (ENTRY − STOP)', fsize: 96,
      lines: [{ html: 'Risk $1 a share and make $2: <b style="color:var(--up)">+2R</b> · hit your stop: <b style="color:var(--down)">−1R</b>', at: [0, 3.4] }, { html: 'R lets you compare trades of any size', at: [1, .3] }],
      beats: ['An R multiple measures a trade by the risk you took. If you risked a dollar per share and made two dollars, that is plus two R. If you hit your stop, that is minus one R.', 'R lets you compare trades of any size.'] },

    { id: 'log', chap: 'What to log', type: 'cards', head: 'WIN RATE, EXPECTANCY <span style="color:var(--gold)">AND THE LOG</span>',
      cards: [{ icon: 'percent', h: 'Win rate', p: 'The share of trades that made money.', col: INFO, at: [0, .3] },
        { icon: 'scale', h: 'Expectancy', p: 'The average R per trade. Above zero, the method makes money over time.', col: GOLD, at: [0, 2.4] },
        { icon: 'book', h: 'Every trade, every week', p: 'Setup, entry, stop, exit, size, a screenshot and one lesson.', col: UP, at: [1, .3] }],
      beats: ['Your win rate is the share of trades that made money. Expectancy is the average R per trade: above zero means your method makes money over time, below zero means it loses.', 'Log the setup, entry, stop, exit and size of every trade, plus a screenshot and one lesson. Review every week. Patterns show up fast.'] },

    { id: 'ten', chap: 'Example', type: 'formula', kick: 'Example · your last 10 trades · each risked $100', label: '4 winners at +2.1R, 6 losers at −1R',
      formula: '+8.4R − 6R = +2.4R', fsize: 130,
      lines: [{ html: '+2.4R = <b style="color:var(--up)">$240</b>', at: [0, 4] }, { html: 'Win rate 4 ÷ 10 = <b>40%</b> · expectancy 2.4R ÷ 10 = <b style="color:var(--gold)">+0.24R</b> a trade', at: [1, .3] }],
      beats: ['You log your last ten trades in R. Each one risked a hundred dollars. Four winners average plus two point one R, for plus eight point four. Six losers at minus one R each add up to minus six. In total: plus two point four R, or two hundred forty dollars.', 'Your win rate is forty percent, and your expectancy is plus point two four R per trade.'] },

    { id: 'leak', lsize: 38, chap: 'Example', type: 'formula', kick: 'You tag each trade with its time: 5 of the 6 losers came after 11:00', label: 'Without those 5 trades',
      formula: '+2.4R + 5R = +7.4R', fsize: 130,
      lines: [{ html: 'The leak: 5R × $100 = <b style="color:var(--down)">$500</b>, that you could not feel while trading', at: [0, 4] }, { html: 'A rule to test: no new trades after 11:00, for the next 20 trades', at: [1, .3] }],
      beats: ['Then you tag each trade with its time of entry. Five of the six losers came after eleven o\'clock. Without those five trades, the other five total plus seven point four R. The journal found a five hundred dollar leak, that you could not feel while trading.', 'So the new rule to test: no new trades after eleven, for the next twenty trades. Then review again.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'check', h: 'Only the good trades', p: 'A nice story that teaches nothing.', col: DN, at: 1 },
        { icon: 'cash', h: 'Measuring in dollars', p: 'Different sizes only compare in R.', col: DN, at: 2 },
        { icon: 'sliders', h: 'Changing everything', p: 'One change at a time, then 20 to 30 trades.', col: DN, at: 3 },
        { icon: 'book', h: 'Skipping the notes', p: 'Your mood and reasons explain patterns.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Logging only the good trades. A journal without the losers tells a nice story, and teaches you nothing.', 'Measuring in dollars. Trades of different sizes only compare fairly in R.', 'Changing everything after a handful of trades. Test one change at a time, and review after twenty to thirty more trades.', 'And skipping the notes. Your mood and the reason for each trade explain patterns the numbers cannot.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'JOURNAL <span style="color:var(--gold)">IN R</span>',
      items: [{ icon: 'scale', h: 'R = (exit − entry) ÷ (entry − stop)', col: GOLD },
        { icon: 'up', h: 'Expectancy above 0R per trade means a working method', col: UP },
        { icon: 'percent', h: 'A 40% win rate can still make money if winners average 2R', col: INFO },
        { icon: 'cal', h: 'Review your journal weekly, and cut what loses', col: VIOLET }],
      beats: ['So, remember. R equals exit minus entry, divided by entry minus stop.', 'An expectancy above zero R per trade means a working method.', 'A forty percent win rate can still make money, if winners average two R.', 'And review your journal weekly, and cut what loses.'] },
  ],
});
