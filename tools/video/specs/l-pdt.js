// Day trading rules in 2026 (Execution & Habits · lesson 2). Restates the lesson (FINRA's change as the lesson states it).
// Example: $3,000 settled cash; buy 100 DEMO at $30, sell at $30.50. Checked: 100 × 30 = 3,000; 100 × 30.50 = 3,050;
// 3,000 > 2,000 margin minimum.
VIDEO({
  id: 'l-pdt', label: 'Execution & Habits · Lesson 2', url: 'firedbunny.com/lessons/day-trading-rules',
  endLine: 'Check how your account type works in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Execution & Habits · lesson 2', title: ['DAY TRADING ', 'RULES IN 2026'], size: 160,
      sub: 'The $25,000 rule is gone.<br>Now it is about <span style="color:var(--gold)">settled cash</span>, or $2,000 of equity.',
      beats: ['The twenty-five thousand dollar pattern day trader rule is gone.', 'Now it is about settled cash in a cash account, or two thousand dollars of equity in a margin account.'] },

    { id: 'change', chap: 'What changed', type: 'timeline', kick: 'FINRA\'s pattern day trader rule',
      steps: [{ n: 'UNTIL 2026', h: '$25,000 needed', p: 'For more than 3 day trades in 5 business days, in margin.', col: MUT, at: [0, .3] },
        { n: 'APRIL 2026', h: 'The SEC approves', p: 'FINRA\'s change that replaces it.', col: INFO, at: [1, .3] },
        { n: 'JUNE 4, 2026', h: 'The new rule starts', p: 'In effect.', col: UP, at: [1, 3] },
        { n: 'OCTOBER 2027', h: 'Brokers finish', p: 'Yours may still be switching over.', col: GOLD, at: [1, 5] }],
      beats: ['Until 2026, FINRA\'s pattern day trader rule required twenty-five thousand dollars in a margin account, to make more than three day trades in five business days.', 'In April 2026, the SEC approved FINRA\'s change that replaces it. The new rule took effect on June fourth, 2026, and brokers have until October 2027 to finish switching over, so yours may still be moving.'] },

    { id: 'accounts', chap: 'Two accounts', type: 'versus', kick: 'Brokers can still set stricter rules of their own',
      left: { h: 'Margin account', icon: 'bank', col: INFO, at: 0, items: ['At least $2,000 in equity', 'Buying power checked in real time', 'Go over it: a margin call to cover'] },
      right: { h: 'Cash account', icon: 'cash', col: UP, at: 1, items: ['Day trade without margin', 'Only with settled cash', 'Sales settle one business day later (T+1)'] },
      beats: ['In a margin account, you now need at least two thousand dollars in equity, and your buying power is checked in real time during the day. Go over it, and you get a margin call that you must cover.', 'In a cash account, you can day trade without margin, but only with settled cash. Stock trades settle one business day later, T plus one, so money from today\'s sale is ready to use again tomorrow.', 'Brokers can still set stricter rules of their own, so read your broker\'s policy before you start.'] },

    { id: 'monday', chap: 'Example', type: 'timeline', kick: 'Example · a Monday in a $3,000 cash account · DEMO is made up',
      steps: [{ n: 'MON 9:45', h: 'Buy 100 at $30', p: 'With the $3,000. Sell at $30.50 by 10:30.', col: UP, at: [0, .3] },
        { n: 'MON 11:00', h: 'Another setup', p: 'The $3,050 has not settled. Using it is a good faith violation.', col: DN, at: [1, .3] },
        { n: 'TUESDAY', h: 'Settled again', p: 'All $3,050 is ready to trade.', col: GOLD, at: [2, .3] }],
      beats: ['Here is an example. You have three thousand dollars of settled cash in a cash account. On Monday at nine forty-five, you buy a hundred DEMO at thirty dollars, and sell at thirty fifty by ten thirty. You now hold three thousand fifty dollars that settles Tuesday.', 'At eleven, another setup appears. Buying it with the unsettled cash, and selling it today, would be a good faith violation.', 'So you let it go. On Tuesday, the money is settled, and you can trade with all of it again.'] },

    { id: 'result', chap: 'Example', type: 'cards', head: 'CASH VS <span style="color:var(--gold)">MARGIN</span>',
      cards: [{ icon: 'cash', h: 'About one round trip a day', p: 'A full-size one, in a cash account.', col: UP, at: [0, .3] },
        { icon: 'warn', h: 'Several violations', p: 'In 12 months: many brokers restrict you to settled cash for 90 days.', col: DN, at: [0, 3] },
        { icon: 'bank', h: 'The same $3,000 in margin', p: 'Above the $2,000 minimum: several trades on Monday.', col: INFO, at: [1, .3] }],
      beats: ['So a cash account gives you about one full-size round trip a day. Rack up several violations in twelve months, and many brokers restrict you to settled cash for ninety days.', 'The same three thousand in a margin account is above the two thousand dollar minimum, so you could trade several times on Monday. More flexible, but borrowed money makes losses grow faster.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'clock', h: 'Trading unsettled cash', p: 'Repeated good faith violations can get you restricted.', col: DN, at: 1 },
        { icon: 'bank', h: 'Margin as your own money', p: 'Borrowed size makes every loss bigger.', col: DN, at: 2 },
        { icon: 'book', h: 'Not reading your broker\'s rules', p: 'Some keep stricter limits.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Trading with unsettled cash in a cash account. Repeated good faith violations can get the account restricted.', 'Treating margin buying power as your own money. Borrowed size makes every loss bigger.', 'And not reading your broker\'s rules. Some brokers keep stricter day trading limits than the FINRA minimum.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">2026</span> RULES',
      items: [{ icon: 'x', h: 'The $25,000 PDT rule was removed in 2026', col: GOLD },
        { icon: 'bank', h: 'Margin accounts need at least $2,000 in equity', col: INFO },
        { icon: 'cash', h: 'Cash accounts trade with settled cash. Sales settle T+1.', col: UP },
        { icon: 'book', h: 'Your broker may still have its own limits', col: DN }],
      beats: ['So, remember. The twenty-five thousand dollar PDT rule was removed in 2026.', 'Margin accounts need at least two thousand dollars in equity.', 'Cash accounts trade with settled cash, and sales settle T plus one.', 'And your broker may still have its own limits.'] },
  ],
});
