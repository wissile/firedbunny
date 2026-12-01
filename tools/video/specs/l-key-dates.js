// The investor's calendar (Economic Data & the Calendar · lesson 7). Restates the lesson. Example: Maya plans December 2026;
// $25,000 account. Checked: 1% × 25,000 = 250; half = 125; Dec 14 ± 30 days = Nov 14 to Jan 13.
VIDEO({
  id: 'l-key-dates', label: 'Economic Data & the Calendar · Lesson 7', url: 'firedbunny.com/lessons/investors-calendar',
  endLine: 'Export every date from the calendar page',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 7', title: ['THE INVESTOR\'S ', 'CALENDAR'], size: 180,
      sub: 'Markets move <span style="color:var(--gold)">on a schedule</span>',
      beats: ['Markets move on a schedule.', 'Know which days carry big news, so you can size, wait or act on purpose.'] },

    { id: 'month', chap: 'The monthly rhythm', type: 'timeline', kick: 'The monthly rhythm · times are Eastern', head: 'EVERY <span style="color:var(--gold)">MONTH</span>',
      steps: [{ n: 'DAY 1', h: 'ISM Manufacturing', p: '10:00 am. Services on day 3.', col: INFO, at: [0, .3] },
        { n: 'EARLY', h: 'JOLTS, then jobs', p: 'Jobs: usually the first Friday, 8:30.', col: GOLD, at: [0, 3] },
        { n: 'MIDDLE', h: 'CPI, PPI, retail', p: 'All at 8:30 am.', col: DN, at: [1, .3] },
        { n: '3RD FRIDAY', h: 'Options expire', p: 'Monthly expiration.', col: VIOLET, at: [1, 2.6] },
        { n: 'LATE', h: 'PCE, GDP', p: 'Flash PMIs, confidence.', col: UP, at: [1, 4.4] }],
      beats: ['On the first business day, the ISM Manufacturing PMI, at ten. On the third, ISM Services. Early in the month: JOLTS job openings, then the jobs report, usually the first Friday at eight thirty.', 'Around the middle: CPI and PPI inflation, then retail sales. The third Friday: monthly options expiration. And late in the month, PCE inflation, and GDP in the month after each quarter ends. Every week, jobless claims come on Thursday.'] },

    { id: 'fed', chap: 'Fed and expirations', type: 'cards', head: 'THE FED, EXPIRATIONS <span style="color:var(--gold)">AND EARNINGS</span>',
      cards: [{ icon: 'bank', h: '8 Fed meetings', p: '2:00 pm statement, 2:30 press. Dot plot 4 times a year.', col: INFO, at: [0, .3] },
        { icon: 'bolt', h: 'Quad witching', p: 'The third Friday of March, June, September, December.', col: GOLD, at: [1, .3] },
        { icon: 'receipt', h: 'Earnings seasons', p: 'Mid-January, April, July and October.', col: UP, at: [1, 3.6] }],
      beats: ['The FOMC meets eight times a year, roughly every six weeks, ending with a statement at two and a press conference at two thirty. March, June, September and December add the dot plot.', 'Monthly options expire on the third Friday. In March, June, September and December, that day is quad witching, one of the heaviest-volume days of the year. And earnings seasons start about two weeks after each quarter ends.'] },

    { id: 'tax', chap: 'The tax year', type: 'timeline', kick: 'The tax year in dates',
      steps: [{ n: 'QUARTERLY', h: 'Estimated taxes', p: 'Around Jan 15, Apr 15, Jun 15, Sep 15.', col: GOLD, at: [0, .3] },
        { n: 'JAN–FEB', h: 'Tax forms', p: '1099-Bs by mid-February, often corrected.', col: INFO, at: [0, 4] },
        { n: 'MID-APRIL', h: 'Filing deadline', p: 'And last year\'s IRA and HSA money.', col: UP, at: [1, .3] },
        { n: 'DECEMBER 31', h: 'Year-end moves', p: 'Harvesting, Roth conversions, RMDs.', col: DN, at: [1, 4] }],
      beats: ['Estimated taxes, for income without withholding such as trading gains, are due around January fifteenth, April fifteenth, June fifteenth and September fifteenth. Broker 1099-B forms arrive by mid-February, often with corrections later.', 'The filing deadline is mid-April, and IRA and HSA contributions for last year are allowed until then. And December thirty-first is the last day to harvest losses or gains, make Roth conversions, and take required minimum distributions.'] },

    { id: 'benefits', chap: 'Benefits windows', type: 'cards', head: 'BENEFITS <span style="color:var(--gold)">WINDOWS</span>',
      cards: [{ icon: 'heart', h: 'Medicare', p: 'Open enrollment: October 15 to December 7.', col: DN, at: [0, .3] },
        { icon: 'shield', h: 'ACA marketplace', p: 'Opens November 1. Pick by December 15 for January 1.', col: INFO, at: [0, 3] },
        { icon: 'building', h: 'Employer benefits', p: 'Usually October and November.', col: GOLD, at: [1, .3] }],
      beats: ['Medicare open enrollment runs from October fifteenth to December seventh. The ACA marketplace opens on November first: pick a plan by December fifteenth for coverage from January first.', 'Most employers run benefits enrollment in October and November. The choices that lock in for the year are mainly your health plan and health FSA.'] },

    { id: 'maya', chap: 'Example', type: 'timeline', kick: 'Example · Maya plans December 2026 · a $25,000 account · ten minutes on Sunday, November 29',
      steps: [{ n: 'DEC 4 · 9 · 10', h: 'Jobs, Fed, CPI', p: 'Risk halved: $250 → $125. Wait 15 minutes.', col: GOLD, at: [0, 0.3] },
        { n: 'BEFORE 9 & 10', h: 'No new options', p: 'IV crush after big events.', col: DN, at: [2, 0.3] },
        { n: 'DEC 14', h: 'Harvest early', p: 'A $4,000 loss. No buys Nov 14 to Jan 13.', col: UP, at: [3, 0.3] },
        { n: 'DEC 18', h: 'Quad witching', p: 'Dec 24: 1:00 pm close. Dec 25: shut.', col: VIOLET, at: [5, 0.3] }],
      beats: ['Maya exports December to her phone. The busy stretch: the jobs report on Friday, December fourth, the Fed decision with a dot plot on December ninth, and CPI the next morning.', 'On those days she halves her risk, from two fifty to a hundred twenty-five, and waits fifteen minutes after each release.', 'She does not open new option trades the day before December ninth or tenth, because buyers often lose to IV crush, even when they guess the direction.', 'She sells a fund with a four thousand dollar loss on December fourteenth, not on the thirty-first, and buys a similar fund that tracks a different index.', 'The wash-sale window runs from November fourteenth to January thirteenth, so she checks none of her accounts bought the original.', 'And she notes the rest: quad witching on December eighteenth, a one o\'clock close on Christmas Eve, and the market shut on Christmas Day.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Big size right before', p: 'A CPI report or FOMC statement.', col: DN, at: 1 },
        { icon: 'eye', h: 'The release as news', p: 'The gap to the forecast is the news.', col: DN, at: 2 },
        { icon: 'cal', h: 'Harvesting on Dec 31', p: 'Rushed, thin, wash-sale risks.', col: DN, at: 3 },
        { icon: 'receipt', h: 'Forgetting estimates', p: 'After a big trading year.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Opening a big position a few minutes before a CPI report or an FOMC statement, then getting whipsawed.', 'Treating the release itself as the news. Markets move on the gap between the actual number and the forecast.', 'Waiting until December thirty-first to harvest losses: rushed orders, thin holiday trading, and automatic purchases that trigger wash sales.', 'And forgetting estimated taxes after a big trading year, then owing an underpayment penalty on top of the tax.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PLAN <span style="color:var(--gold)">AHEAD</span>',
      items: [{ icon: 'clock', h: 'Most data arrives at 8:30 am or 10:00 am ET', col: GOLD },
        { icon: 'bank', h: 'The Fed decides 8 times a year at 2:00 pm ET', col: INFO },
        { icon: 'bolt', h: 'Third Friday: expiration. Quarterly: quad witching.', col: VIOLET },
        { icon: 'receipt', h: 'Quarterly estimates, mid-April, and a hard December 31', col: UP }],
      beats: ['So, remember. Most market-moving data arrives at eight thirty or ten in the morning, Eastern.', 'The Fed decides eight times a year at two in the afternoon, and four of those meetings come with a dot plot.', 'The third Friday means options expiration, and in March, June, September and December, quad witching.', 'And the tax year runs on quarterly estimated payments, a mid-April deadline, and a hard December thirty-first. Most dates follow published rules, so you can plan months ahead.'] },
  ],
});
