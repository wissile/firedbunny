// Track your spending (Money Foundations · lesson 2). Restates the lesson. Example: $1,790 flexible budget. Checked:
// 1,790 ÷ 2 = 895; 2,017 − 1,777 = 240; 1,790 + 227 = 2,017; 1,790 − 13 = 1,777; 35 × 12 = 420; gifts 1,200 ÷ 12 = 100.
VIDEO({
  id: 'l-track-spending', label: 'Money Foundations · Lesson 2', url: 'firedbunny.com/lessons/track-your-spending',
  endLine: 'Try the weekly review tool in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Money Foundations · lesson 2', title: ['TRACK YOUR ', 'SPENDING'], size: 200,
      sub: 'Not about guilt. A short weekly look<br>catches it <span style="color:var(--gold)">while there is time</span>.',
      beats: ['Tracking is not about guilt.', 'A short weekly look catches overspending, while there is still time to fix the month.'] },

    { id: 'ways', chap: 'Three ways to track', type: 'cards', head: 'THREE WAYS <span style="color:var(--gold)">TO TRACK</span>',
      cards: [{ icon: 'bank', h: 'Bank categories', p: 'Free and automatic. Fix the wrong ones.', col: INFO, at: [0, .3] },
        { icon: 'phone', h: 'A budgeting app', p: 'Links every account. Check what it does with your data.', col: GOLD, at: [0, 3] },
        { icon: 'layers', h: 'A spreadsheet', p: 'The most control, and the most typing.', col: UP, at: [1, .3] }],
      beats: ['Your bank and card categories are free and automatic, but fix the wrong ones. A budgeting app links all your accounts, but check what it does with your data.', 'A spreadsheet gives the most control, and the most typing. One or two cards for everyday spending makes tracking much easier, if you pay them in full every month.'] },

    { id: 'review', chap: 'The weekly review', type: 'timeline', kick: 'The weekly 10-minute review', head: 'TEN MINUTES, <span style="color:var(--gold)">EVERY WEEK</span>',
      steps: [{ n: '01', h: 'Same day', p: 'For example, Sunday morning.', col: INFO, at: [0, .3] },
        { n: '02', h: 'Pace check', p: 'End of week 2: about half the budget.', col: GOLD, at: [0, 2.4] },
        { n: '03', h: 'Scan charges', p: 'Anything you don\'t recognize or use.', col: DN, at: [1, .3] },
        { n: '04', h: 'One change', p: 'Like cooking twice more.', col: UP, at: [1, 2.6] }],
      beats: ['Pick the same day every week, for example Sunday morning. Look at each category against where it should be by now: by the end of week two, about half the monthly budget is normal.', 'Scan for charges you do not recognize or did not use. Then pick one small change for the rest of the month, like cooking twice more.'] },

    { id: 'sinking', chap: 'Sinking funds', type: 'formula', kick: 'Car repairs, gifts and yearly bills are bills on a schedule', label: 'A sinking fund',
      formula: '$1,200 OF GIFTS ÷ 12 = $100 A MONTH', fsize: 96,
      lines: [{ html: 'Then December stops wrecking the budget', at: [0, 4] }, { html: 'Unused subscriptions: cancel anything idle for <b style="color:var(--gold)">30 days</b>', at: [1, .3] }],
      beats: ['Car repairs, holiday gifts, yearly insurance bills and vacations are not emergencies. They are bills on a schedule. Divide each one by twelve, and save that much every month in its own bucket.', 'And hunt the leaks: streaming, apps, memberships. Cancel anything you did not use in the last thirty days. Decide in advance what happens to raises, for example save half, and enjoy half.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a $1,790 flexible budget, six categories', max: 2600, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Even pace, week 2', sub: 'half of $1,790', v: 895, col: '#56627e', at: [0, .4] }, { label: 'Spent, week 2', sub: 'dining +$55, shopping +$75', v: 1069, col: FLAME, at: [0, 2.4] }, { label: 'Month, no change', sub: '$227 over', v: 2017, col: DN, at: [2, .3] }, { label: 'Month, after review', sub: '$13 under', v: 1777, col: UP, at: [2, 3] }],
      notes: [{ html: 'Plus a forgotten $35 gym: <b style="color:var(--up)">$420 a year</b>', at: [1, .3], top: 250 }],
      beats: ['After two weeks, they have spent ten sixty-nine, against eight ninety-five at an even pace. Dining is fifty-five over plan, and shopping seventy-five over.', 'The review also finds a thirty-five dollar a month gym membership nobody used: four hundred twenty dollars a year of pure waste.', 'For weeks three and four, they skip a few lunches, drinks and an online order: two hundred forty dollars in total. The month ends thirteen under budget, instead of two hundred twenty-seven over.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'heart', h: 'Tracking hard, then quitting', p: 'A 10-minute habit, not a judgment.', col: DN, at: 1 },
        { icon: 'cal', h: 'Only at month-end', p: 'When nothing can change.', col: DN, at: 2 },
        { icon: 'warn', h: 'Forgetting irregulars', p: 'Use sinking funds.', col: DN, at: 3 },
        { icon: 'search', h: 'Trusting auto-categories', p: 'Check them.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Tracking hard for a month, feeling bad, and quitting. Make it a ten-minute weekly habit, not a judgment.', 'Only looking at the month when it is over, when nothing can be changed.', 'Forgetting irregular costs, so a car repair or a birthday breaks the budget. Use sinking funds.', 'And trusting automatic categories, without checking them.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TEN MINUTES <span style="color:var(--gold)">A WEEK</span>',
      items: [{ icon: 'phone', h: 'The simplest tool you will keep using', col: INFO },
        { icon: 'cal', h: 'Review weekly: each category vs where it should be now', col: GOLD },
        { icon: 'x', h: 'Unused subscriptions are pure leak', col: DN },
        { icon: 'layers', h: 'Sinking funds for irregular costs. Save part of every raise.', col: UP }],
      beats: ['So, remember. Pick the simplest tool you will actually keep using.', 'Review weekly, and compare each category with where it should be by now.', 'Unused subscriptions are pure leak: cancel them.', 'Turn irregular costs into monthly sinking funds, and decide in advance how much of every raise you will save.'] },
  ],
});
