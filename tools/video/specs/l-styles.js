// Day, swing, wheel, value (Trading Styles · lesson 1). Example from the lesson: full-time job, $12,000, 30 minutes each
// evening; day trading needs 9:30–11:00 ET, so it is out; swing fits (scan after the close, orders); the wheel fits (one
// cash-secured put on a $40 stock ties up $4,000, so one or two at a time); value fits ($300 a month into an index fund plus
// a studied company well below its value estimate). Taxes: a year or less is taxed like salary; longer usually lower.
VIDEO({
  id: 'l-styles', label: 'Trading Styles · Lesson 1', url: 'firedbunny.com/lessons/day-swing-wheel-value',
  endLine: 'Find the style that fits your week in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading Styles · lesson 1', title: ['DAY, SWING, ', 'WHEEL, VALUE'], size: 160,
      sub: 'Four ways to use the market,<br>from <span style="color:var(--gold)">minutes</span> to <span style="color:var(--gold)">years</span>',
      beats: ['There are four common ways to use the market.', 'Each one trades a different amount of your time, for a different kind of return.'] },

    { id: 'four', chap: 'Four styles', type: 'timeline', kick: 'From minutes to years',
      steps: [{ n: 'DAY', h: 'Day trading', p: 'Opens and closes the same day. Minutes to hours, hours of screen time.', col: FLAME, at: [0, 0.3] },
        { n: 'SWING', h: 'Swing trading', p: 'Holds days to weeks for a bigger move. Fits around a job.', col: GOLD, at: [0, 3.4] },
        { n: 'WHEEL', h: 'The wheel', p: 'Sells options on stocks you would own, for steady income.', col: INFO, at: [0, 6.4] },
        { n: 'VALUE', h: 'Value investing', p: 'Buys good businesses below their worth. Holds for years.', col: UP, at: [1, 2.5] }],
      beats: ['Day trading opens and closes trades the same day. Swing trading holds for days to weeks, to catch a bigger move.', 'The wheel sells options on stocks you would happily own, to collect income. And value investing buys good businesses below what they are worth, and holds for years.'] },

    { id: 'fit', chap: 'What fits you', type: 'cards', head: 'NO STYLE IS <span style="color:var(--gold)">BEST FOR EVERYONE</span>',
      cards: [{ icon: 'clock', h: 'Your schedule', p: 'When can you actually be at a screen?', col: GOLD, at: [0, 2.6] },
        { icon: 'heart', h: 'Your temperament', p: 'Fast decisions, or patient holding?', col: GOLD, at: [0, 3.6] },
        { icon: 'cash', h: 'Your account', p: 'Some styles tie up more cash than others.', col: GOLD, at: [0, 4.6] }],
      beats: ['No style is best for everyone. The right one fits your schedule, your temperament, and your account.', 'And most people do better with less screen time, not more.'] },

    { id: 'example', chap: 'Example', type: 'cards', head: 'A 9-TO-5 WEEK · <span style="color:var(--gold)">$12,000</span> · 30 MIN AN EVENING', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Day trading: out', p: 'It needs 9:30 to about 11:00 ET. You are at work.', col: DN, at: [0, .3] },
        { icon: 'check', h: 'Swing: fits', p: 'Scan after the close. Entries and stops go in as orders.', col: UP, at: [1, .3] },
        { icon: 'check', h: 'The wheel: fits', p: 'One put on a $40 stock ties up $4,000. Run one or two.', col: UP, at: [2, .3] },
        { icon: 'check', h: 'Value: fits', p: '$300 a month into an index fund, plus a company you studied.', col: UP, at: [3, .3] }],
      beats: ['Here is an example. You have a full-time job, twelve thousand dollars, and about thirty minutes each evening. Day trading needs you at the screen from nine thirty to about eleven, Eastern time. You are at work then, so it is out.', 'Swing trading fits. You scan after the close, place limit entries and stops as orders, and check once each evening.', 'The wheel fits. One cash-secured put on a forty dollar stock ties up four thousand dollars, so you can run one or two at a time.', 'Value investing fits too: three hundred dollars a month into an index fund, plus a company you studied, when it trades well below your value estimate. Day trading does not fit your week, and that is fine.'] },

    { id: 'taxes', chap: 'Taxes', type: 'versus', kick: 'US taxes differ by how long you hold',
      left: { h: 'A year or less', icon: 'clock', col: DN, at: 0, items: ['Taxed like your salary', 'Day trades, most swing trades'] },
      right: { h: 'More than a year', icon: 'cal', col: UP, at: [0, 3.4], items: ['Usually a lower long-term rate', 'Value holdings kept for years'] },
      beats: ['Taxes differ too. Gains on anything held a year or less are taxed like your salary. Holding longer than a year usually gets a lower rate.', 'So frequent short-term gains can cut returns a lot.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'rocket', h: 'Choosing for excitement', p: 'Not because your schedule allows it.', col: DN, at: 1 },
        { icon: 'sliders', h: 'Switching every week', p: 'You never learn any one style.', col: DN, at: 2 },
        { icon: 'hourglass', h: 'Renaming a loser', p: 'A failed day trade becomes a "swing trade".', col: DN, at: 3 },
        { icon: 'receipt', h: 'Ignoring taxes', p: 'Short-term gains are taxed at your income rate.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing day trading because it looks exciting, not because your schedule allows it.', 'Switching styles after every losing week, so you never get enough trades to learn any one style.', 'Holding a failed day trade overnight and calling it a swing trade, or a failed swing trade and calling it an investment.', 'And ignoring taxes. Frequent short-term gains are taxed at your income rate.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TIME FOR <span style="color:var(--gold)">RETURN</span>',
      items: [{ icon: 'bolt', h: 'Day trading: minutes to hours, hours of screen time', col: FLAME },
        { icon: 'clock', h: 'Swing trading: days to weeks, fits around a job', col: GOLD },
        { icon: 'coin', h: 'The wheel: steady option income on stocks you want to own', col: INFO },
        { icon: 'cal', h: 'Value investing: years, little screen time, lower taxes', col: UP }],
      beats: ['So, remember. Day trading takes minutes to hours, and hours of screen time.', 'Swing trading takes days to weeks, and fits around a job.', 'The wheel is steady option income, on stocks you want to own.', 'And value investing takes years, with little screen time, and lower taxes.'] },
  ],
});
