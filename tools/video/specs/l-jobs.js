// The jobs report and jobless claims (Economic Data & the Calendar · lesson 2). Restates the lesson as of October 2026.
// Made-up example: expected +110,000, actual +45,000, revisions −40,000. Checked: 45 − 110 − 40 = −105; 45 − 110 = −65.
VIDEO({
  id: 'l-jobs', label: 'Economic Data & the Calendar · Lesson 2', url: 'firedbunny.com/lessons/jobs-report-and-jobless-claims',
  endLine: 'Try the jobs-day widget in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 2', title: ['THE JOBS REPORT ', 'AND JOBLESS CLAIMS'], size: 135,
      sub: 'How fast the economy is hiring,<br>filtered through <span style="color:var(--gold)">what the Fed fears</span>',
      beats: ['The jobs report shows how fast the economy is hiring.', 'Markets react to the surprise against the forecast, filtered through what the Fed is worried about.'] },

    { id: 'inside', chap: 'What is in the report', type: 'cards', head: 'JOBS FRIDAY · <span style="color:var(--gold)">8:30 AM ET</span>', perRow: 4, height: 400,
      cards: [{ icon: 'building', h: 'Nonfarm payrolls', p: 'Jobs added or cut, from a survey of businesses.', col: GOLD, at: [0, 3] },
        { icon: 'user', h: 'Unemployment rate', p: 'From a separate survey of households.', col: INFO, at: [1, .3] },
        { icon: 'cash', h: 'Hourly earnings', p: 'Fast wage gains can feed inflation.', col: DN, at: [1, 3.6] },
        { icon: 'search', h: 'Revisions', p: 'The two previous months, updated.', col: VIOLET, at: [2, .3] }],
      beats: ['The Employment Situation report comes out at eight thirty Eastern, usually on the first Friday of the month. Nonfarm payrolls: how many jobs employers added or cut last month, from a survey of businesses.', 'The unemployment rate comes from a separate survey of households, so the two can disagree in any one month. Average hourly earnings show wage growth, and fast wage gains can feed inflation.', 'And revisions update the two previous months. A big downward revision can matter as much as the new number.'] },

    { id: 'goodbad', chap: 'Good news, bad news', type: 'versus', kick: 'Always ask which problem the Fed is focused on',
      left: { h: 'Fed fighting inflation', icon: 'fire', col: DN, at: 0, items: ['A hot report: rates high for longer', 'Yields jump', 'Stocks can fall on "good" news'] },
      right: { h: 'Fed worried about jobs', icon: 'user', col: UP, at: 1, items: ['A strong report is simply good news'] },
      beats: ['When the Fed is fighting inflation, a hot jobs report means rates stay high for longer. Bond yields jump, and stocks can fall on good news.', 'When the Fed is more worried about a weakening job market, the same strong report is simply good news.'] },

    { id: 'early', chap: 'Early warnings', type: 'cards', head: 'THE <span style="color:var(--gold)">EARLY WARNINGS</span>',
      cards: [{ icon: 'cal', h: 'Weekly claims', p: 'Thursdays, 8:30 am. Watch the 4-week average.', col: GOLD, at: [0, .3] },
        { icon: 'search', h: 'JOLTS', p: 'Job openings, 10:00 am, about a month later.', col: INFO, at: [0, 4] },
        { icon: 'warn', h: 'The classic warning', p: 'Rising claims plus a rising unemployment rate.', col: DN, at: [1, .3] }],
      beats: ['Initial jobless claims come out every Thursday at eight thirty. They count new filings for unemployment benefits, so they turn before the monthly report does. Watch the four-week average. JOLTS, job openings, shows how tight the job market is.', 'A steady rise in claims, together with a rising unemployment rate, is a classic recession warning.'] },

    { id: 'now', chap: 'Where jobs stand', type: 'cards', head: 'AS OF <span style="color:var(--gold)">OCTOBER 2026</span>', perRow: 4, height: 400,
      cards: [{ icon: 'building', h: '+29,000 jobs', p: 'In September. July and August revised down 60,000.', col: DN, at: [0, .3] },
        { icon: 'user', h: 'Unemployment 4.2%', p: 'Up from 4.1%.', col: GOLD, at: [0, 3.4] },
        { icon: 'cash', h: 'Wages +3.0%', p: 'Over the year.', col: INFO, at: [1, .3] },
        { icon: 'shield', h: 'Claims ≈ 199,000', p: 'Low, in mid-October.', col: UP, at: [1, 2] }],
      beats: ['Employers added only twenty-nine thousand jobs in September 2026, and July and August were revised down by sixty thousand. The unemployment rate edged up to four point two percent.', 'Wages grew three percent over the year, and weekly jobless claims were low, near one hundred ninety-nine thousand. Hiring is slow, but layoffs are not rising: a soft job market, not a breaking one.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · a soft jobs Friday · made-up numbers', label: 'The total surprise, in jobs',
      formula: '45K − 110K − 40K = −105K', fsize: 120,
      lines: [{ html: 'Expected +110,000 · actual +45,000 · revisions −40,000', at: [0, .3] }, { html: 'Unemployment 4.3% → 4.5% · the 2-year yield falls', at: [1, .3] }, { html: 'With the Fed worried about jobs, stocks often fall too', at: [2, .3] }],
      beats: ['Economists expect plus one hundred ten thousand jobs. The report shows plus forty-five thousand. And the two previous months are revised down by forty thousand, so the total surprise is about minus one hundred five thousand jobs.', 'The unemployment rate rises from four point three to four point five percent. Traders read a cooling job market: the two-year yield falls, and the odds of a rate cut jump within minutes.', 'With the Fed worried about jobs, stocks often fall too, because a weak report raises recession fears. The headline miss was sixty-five thousand, but revisions made the real surprise about a hundred five thousand.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'Ignoring revisions', p: 'A good headline can hide them.', col: DN, at: 1 },
        { icon: 'layers', h: 'One survey', p: 'Payrolls and unemployment are two.', col: DN, at: 2 },
        { icon: 'up', h: '"Strong is always good"', p: 'It depends on the Fed\'s worry.', col: DN, at: 3 },
        { icon: 'cal', h: 'One week of claims', p: 'Use the 4-week average.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Ignoring revisions. A good headline can hide big downward changes to earlier months.', 'Reading payrolls and the unemployment rate as one survey. They come from different surveys, and can point different ways.', 'Assuming a strong report is always good for stocks. It depends on whether the Fed is fighting inflation or a slowdown.', 'And treating one week of jobless claims as a trend. Use the four-week average.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'JOBS <span style="color:var(--gold)">FRIDAY</span>',
      items: [{ icon: 'cal', h: 'Friday, 8:30 am ET: payrolls, unemployment, wages, revisions', col: GOLD },
        { icon: 'eye', h: 'The market moves on the surprise, revisions included', col: INFO },
        { icon: 'fire', h: 'When the Fed fights inflation, strong jobs can sink stocks', col: DN },
        { icon: 'search', h: 'Weekly claims and JOLTS are earlier clues', col: UP }],
      beats: ['So, remember. Jobs reports usually land on a Friday at eight thirty Eastern: payrolls, the unemployment rate, wages and revisions.', 'The market moves on the surprise against the forecast, including revisions.', 'When the Fed fights inflation, strong jobs can push yields up and stocks down.', 'And weekly claims, on Thursdays, and JOLTS are earlier and slower clues about the job market.'] },
  ],
});
