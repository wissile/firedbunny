// How the Federal Reserve works (The Fed & Interest Rates · lesson 2). Restates the lesson as of October 2026. Example: the
// September 16, 2026 hike. Checked: prime = top of range + 3: 3.75 + 3 = 6.75 → 4.00 + 3 = 7.00; card prime + 15 = 21.75 →
// 22.00; 5,000 × 0.25% = 12.50; 10,000 × 0.25% = 25.
VIDEO({
  id: 'l-fed', label: 'The Fed & Interest Rates · Lesson 2', url: 'firedbunny.com/lessons/how-the-federal-reserve-works',
  endLine: 'See the full meeting calendar in the lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'The Fed & Interest Rates · lesson 2', title: ['HOW THE FEDERAL ', 'RESERVE WORKS'], size: 159,
      sub: 'Twelve votes, eight times a year,<br>on <span style="color:var(--gold)">one short-term rate</span>',
      beats: ['Twelve people vote eight times a year on one short-term rate.', 'And that rate ripples into every loan and stock price.'] },

    { id: 'parts', chap: 'What the Fed is', type: 'cards', head: 'THE US CENTRAL BANK · <span style="color:var(--gold)">THREE PARTS</span>',
      cards: [{ icon: 'building', h: 'Board of Governors', p: 'Seven governors, nominated and confirmed, for 14-year terms.', col: INFO, at: [0, 0.3] },
        { icon: 'globe', h: '12 Reserve Banks', p: 'From Boston to San Francisco, each with a president.', col: VIOLET, at: [0, 4] },
        { icon: 'scale', h: 'The FOMC', p: '12 voters: 7 governors, New York, and 4 rotating presidents.', col: GOLD, at: [2, 0.3] }],
      beats: ['The Federal Reserve is the US central bank, in three parts. The Board of Governors in Washington: seven governors nominated by the President and confirmed by the Senate, for staggered fourteen-year terms.', 'And twelve regional Reserve Banks, each with its own president.', 'The Federal Open Market Committee, the FOMC, sets interest rates.', 'It has twelve voters: the seven governors, the president of the New York Fed, and four of the other eleven regional presidents, who rotate each year. Kevin Warsh has chaired the Fed since May 2026.'] },

    { id: 'mandate', chap: 'The dual mandate', type: 'formula', kick: 'The goals Congress gave the Fed', label: 'The dual mandate',
      formula: 'MAX EMPLOYMENT + STABLE PRICES', fsize: 100,
      lines: [{ html: 'Stable prices = <b style="color:var(--gold)">2%</b> a year, on the PCE price index', at: [0, 4] }, { html: 'Governors serve long terms, removable only "for cause"', at: [1, .3] }],
      beats: ['Congress gave the Fed two main goals: maximum employment, and stable prices. The Fed defines stable prices as two percent inflation a year, measured by the PCE price index. When the two goals pull apart, as in stagflation, the Fed has to choose which miss to fight first.', 'It is designed to set rates without day-to-day political control: governors serve long terms, and can be removed only for cause. Markets watch that independence closely, because confidence that the Fed will fight inflation helps keep long-term rates in check.'] },

    { id: 'meeting', chap: 'How a meeting works', type: 'timeline', kick: 'Eight scheduled meetings a year, most over two days',
      steps: [{ n: '2:00 PM ET', h: 'The statement', p: 'The decision and the vote.', col: GOLD, at: [0, 2.4] },
        { n: '2:30 PM ET', h: 'Press conference', p: 'Traders listen for hints.', col: INFO, at: [0, 4.4] },
        { n: '4 A YEAR', h: 'The dot plot', p: 'March, June, September, December.', col: VIOLET, at: [1, .3] },
        { n: '+3 WEEKS', h: 'The minutes', p: 'Can move markets again.', col: UP, at: [1, 4] }],
      beats: ['There are eight scheduled meetings a year, most over two days. At two in the afternoon, Eastern, comes the statement with the decision and the vote. At two thirty, the chair\'s press conference, where traders listen for hints about the next move.', 'Four meetings a year also publish projections with the dot plot: each official\'s guess for rates at future year ends. And minutes come out three weeks later, and can move markets again.'] },

    { id: 'tools', chap: 'The tools', type: 'cards', head: 'THE <span style="color:var(--gold)">TOOLS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'target', h: 'Fed funds target', p: 'The overnight rate banks charge each other.', col: GOLD, at: [0, .3] },
        { icon: 'sliders', h: 'Reserves and repo', p: '3.90% and 3.75% keep rates in the range (Sep 17, 2026).', col: INFO, at: [0, 3.4] },
        { icon: 'bank', h: 'Backstops', p: 'The discount window and repo facility, both 4.00%.', col: VIOLET, at: [1, .3] },
        { icon: 'layers', h: 'Balance sheet', p: 'QE pushes long rates down, QT up. ≈ $6.76T (Oct 14, 2026).', col: UP, at: [2, .3] }],
      beats: ['The main tool is the target range for the federal funds rate, the overnight rate banks charge each other. It anchors every short-term rate. Interest on reserves, three ninety, and the reverse repo rate, three seventy-five, keep market rates inside that range.', 'The discount window and the standing repo facility, both at four percent, are routine overnight backstops.', 'And the balance sheet: buying bonds, quantitative easing, pushes long-term rates down. Letting them run off does the reverse. Plus forward guidance: words about the future path.'] },

    { id: 'wallet', chap: 'From the Fed to your wallet', type: 'cards', head: 'FROM THE FED <span style="color:var(--gold)">TO YOUR WALLET</span>', perRow: 4, height: 400,
      cards: [{ icon: 'card', h: 'Cards and HELOCs', p: 'Prime = top of the range + 3. Fast.', col: DN, at: [0, .3] },
        { icon: 'bank', h: 'Savings', p: 'Drift the same way, often slower.', col: UP, at: [0, 3.4] },
        { icon: 'house', h: 'Mortgages', p: 'Follow the 10-year yield, set by the market.', col: GOLD, at: [1, .3] },
        { icon: 'candle', h: 'Stocks', p: 'React to the expected path of rates.', col: INFO, at: [1, 3.4] }],
      beats: ['Credit cards and HELOCs are tied to the prime rate, which banks set at the top of the Fed\'s range plus three points, so they move within a billing cycle or two. Savings and money market funds drift the same way, often more slowly.', 'Mortgages follow the ten-year Treasury yield, which the market sets. Mortgage rates can even rise after a Fed cut. And stocks react to the expected path of rates, more than to any single move.'] },

    { id: 'now', chap: 'Where things stand', type: 'timeline', kick: 'As the lesson stood in October 2026',
      steps: [{ n: 'LATE 2025', h: '3 cuts', p: 'To 3.50–3.75%.', col: UP, at: [0, 0.3] },
        { n: 'MID-2026', h: 'On hold', p: 'In July, three members wanted a hike.', col: MUT, at: [0, 3.4] },
        { n: 'SEP 16, 2026', h: 'A hike, 12–0', p: 'To 3.75–4.00%. Inflation "remains elevated".', col: DN, at: [1, 0.3] },
        { n: 'DOT PLOT', h: '4.1% at end-2026', p: 'The median implies one more hike.', col: GOLD, at: [3, 0.3] }],
      beats: ['Three quarter-point cuts at the end of 2025 took the range to three fifty to three seventy-five. The Fed held through mid-2026.', 'Then on September sixteenth, 2026, the FOMC raised the range by a quarter point, to three seventy-five to four percent, by a twelve to zero vote, saying inflation remains elevated.', 'CPI inflation was three point seven percent over the year to September, and unemployment four point two percent.', 'The September dot plot\'s median shows four point one percent at the end of 2026, which implies one more quarter-point hike this year.'] },

    { id: 'history', chap: 'Four moments', type: 'timeline', kick: 'Four moments that shaped today\'s Fed',
      steps: [{ n: '1979–82', h: 'Volcker', p: 'CPI near 15%. Rates toward 20%. Inflation broke.', col: DN, at: [0, .3] },
        { n: '2008', h: 'Crisis', p: '0–0.25%, and QE began.', col: INFO, at: [1, .3] },
        { n: '2020', h: 'Pandemic', p: 'Two emergency cuts to 0–0.25%.', col: VIOLET, at: [1, 3] },
        { n: '2022–23', h: '11 hikes', p: 'To 5.25–5.50% by July 2023.', col: GOLD, at: [2, .3] }],
      beats: ['From 1979 to 1982, with CPI inflation near fifteen percent, Chair Paul Volcker pushed the fed funds rate toward twenty percent. Two recessions followed, and inflation broke.', 'The 2008 financial crisis took rates to zero to a quarter percent, and QE began. In March 2020, the Fed cut to zero in two emergency moves.', 'And from 2022 to 2023, eleven hikes took the range to five and a quarter to five and a half percent, the most aggressive pace since the early 1980s.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · the September 2026 hike, through one household · card margin and savings rate illustrative', label: 'A year of a $5,000 card balance',
      formula: '$5,000 × 0.25% = $12.50', fsize: 120,
      lines: [{ html: 'Prime 6.75% → 7.00% · card APR 21.75% → 22.00%', at: [0, .3] }, { html: 'Savings 4.00% → 4.25%: about <b style="color:var(--up)">+$25</b> a year on $10,000', at: [1, .3] }],
      beats: ['The prime rate follows the top of the range plus three points: from six seventy-five to seven percent. A card at prime plus fifteen moves from twenty-one seventy-five to twenty-two percent. On a five thousand dollar balance carried for a year, that adds about twelve fifty of interest.', 'A savings account paying four percent may drift toward four and a quarter: about twenty-five dollars more a year on ten thousand. Small per dollar, but it reaches millions of loans and accounts at once.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'house', h: '"The Fed sets mortgages"', p: 'They follow the 10-year yield.', col: DN, at: 1 },
        { icon: 'eye', h: 'Only the decision', p: 'The statement and press conference matter.', col: DN, at: 2 },
        { icon: 'flag', h: 'Dots as a promise', p: 'A forecast that changes with the data.', col: DN, at: 3 },
        { icon: 'down', h: 'Betting on cuts', p: 'While inflation is still too high.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking the Fed sets mortgage rates. They follow the ten-year Treasury yield, which the market sets.', 'Watching only the decision, and missing the statement, the dot plot and the press conference, which often move markets more.', 'Treating the dot plot as a promise. It is a forecast that changes with the data.', 'And betting heavily on rate cuts while the Fed is still saying inflation is too high.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ONE RATE, <span style="color:var(--gold)">EVERYWHERE</span>',
      items: [{ icon: 'scale', h: '12 voters: 7 governors, New York, 4 rotating presidents', col: INFO },
        { icon: 'target', h: 'Maximum employment and 2% inflation, on PCE', col: GOLD },
        { icon: 'clock', h: 'Eight meetings: statement at 2:00 pm ET, press at 2:30', col: VIOLET },
        { icon: 'card', h: 'Cards follow the Fed fast. Mortgages follow the 10-year.', col: DN }],
      beats: ['So, remember. The FOMC has twelve voters: seven governors, the New York Fed president, and four rotating presidents.', 'Its goals are maximum employment, and two percent inflation measured by PCE.', 'Eight meetings a year: the statement at two, and the press conference at two thirty.', 'And card and HELOC rates follow the Fed quickly, while mortgages follow the ten-year yield.'] },
  ],
});
