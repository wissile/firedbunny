// Inflation: CPI, PCE and PPI (Economic Data & the Calendar · lesson 1). Restates the lesson as of October 2026. Example:
// $50,000 for 10 years at 3.7% inflation. Checked: 100 × 1.03^10 = 134; 1.006^10 × 50,000 = 53,082; 1.037^10 = 1.438;
// 53,082 ÷ 1.438 = 36,912 (−13,100); 1.042^10 × 50,000 = 75,448; ÷ 1.438 = 52,464; 52,464 − 36,912 ≈ 15,600.
VIDEO({
  id: 'l-inflation', label: 'Economic Data & the Calendar · Lesson 1', url: 'firedbunny.com/lessons/inflation-cpi-pce-and-ppi',
  endLine: 'Try the inflation calculator in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 1', title: ['INFLATION: ', 'CPI, PCE AND PPI'], size: 160,
      sub: 'Hot readings push yields up,<br>which usually pulls <span style="color:var(--gold)">stocks down</span>',
      beats: ['Inflation is how fast prices rise.', 'Hot readings push interest rates and bond yields up, which usually pulls stock prices down.'] },

    { id: 'speed', chap: 'The speed of prices', type: 'formula', kick: 'Inflation is the speed at which prices rise', label: 'At 3% a year',
      formula: '$100 TODAY → ≈ $134 IN 10 YEARS', fsize: 100,
      lines: [{ html: 'Money earning less than inflation is <b style="color:var(--down)">quietly shrinking</b>', at: [0, 4] }],
      beats: ['At three percent a year, something that costs a hundred dollars today costs about one hundred thirty-four in ten years. The same dollars buy less, so money that earns less than inflation is quietly shrinking.'] },

    { id: 'three', chap: 'Three reports', type: 'cards', head: 'THE THREE REPORTS <span style="color:var(--gold)">TRADERS WATCH</span>',
      cards: [{ icon: 'basket', h: 'CPI', p: 'Prices consumers pay. Mid-month, 8:30 am ET. The headline.', col: GOLD, at: [0, .3] },
        { icon: 'target', h: 'PCE', p: 'Wider. Near month-end. The Fed\'s 2% goal uses it.', col: INFO, at: [1, .3] },
        { icon: 'building', h: 'PPI', p: 'Prices businesses receive. Can reach consumers later.', col: VIOLET, at: [2, .3] }],
      beats: ['CPI, the Consumer Price Index, measures prices consumers pay. It comes out around the middle of each month at eight thirty Eastern, and it is the headline number on the news.', 'PCE, the personal consumption expenditures price index, is a wider measure of spending, out near the end of the month. This is the one the Federal Reserve uses for its two percent goal. Since 2000, CPI has run about half a point above PCE on average.', 'And PPI, the Producer Price Index, measures prices businesses receive. Rising costs there can show up in consumer prices a few months later.'] },

    { id: 'core', chap: 'Headline and core', type: 'versus', kick: 'Headline, core and the shelter effect',
      left: { h: 'Headline', icon: 'basket', col: GOLD, at: 0, items: ['Includes everything', 'Food and energy jump around'] },
      right: { h: 'Core', icon: 'layers', col: INFO, at: 0, items: ['Leaves out food and energy', 'The slower trend underneath', 'Shelter: ≈ 36% of CPI, ≈ 15% of PCE'] },
      beats: ['Headline inflation includes everything. Core leaves out food and energy, which jump around with weather, wars and oil supply, so core shows the slower trend underneath.', 'Housing costs, shelter, are about thirty-six percent of CPI but closer to fifteen percent of PCE, one reason the two often differ. And shelter moves slowly, because it tracks rents people already pay.'] },

    { id: 'markets', chap: 'How it moves markets', type: 'versus', kick: 'What matters is the surprise against the forecast',
      left: { h: 'Hotter than expected', icon: 'fire', col: DN, at: 0, items: ['Higher rates for longer', 'Yields rise, the dollar firms', 'Stocks fall, growth most'] },
      right: { h: 'Cooler than expected', icon: 'drop', col: UP, at: 1, items: ['Cuts look closer', 'Yields fall', 'Stocks often rally'] },
      beats: ['Hotter than expected: traders expect higher interest rates for longer. Bond yields rise, the dollar usually firms, and stocks tend to fall, growth stocks most.', 'Cooler than expected: the opposite. Rate cuts look closer, yields fall, and stocks often rally. A three percent reading can lift stocks, if three point three was expected.'] },

    { id: 'past', chap: 'Lessons from the past', type: 'timeline', kick: 'Lessons from the past',
      steps: [{ n: '1980', h: 'CPI near 15%', p: 'Stagflation. Volcker took rates near 20%.', col: DN, at: [0, .3] },
        { n: 'JUNE 2022', h: 'CPI 9.1%', p: 'The highest in about 40 years.', col: DN, at: [1, .3] },
        { n: '2022', h: 'Both fell', p: 'An S&P 500 fund lost about 18%.', col: GOLD, at: [1, 3] },
        { n: 'SEP 13, 2022', h: 'S&P 500 −4.3%', p: 'In one day, on a hot CPI report.', col: DN, at: [2, .3] }],
      beats: ['In the 1970s, inflation climbed into double digits while growth stalled: stagflation. CPI inflation peaked near fifteen percent in 1980, and Paul Volcker pushed short-term rates close to twenty percent to break it.', 'In June 2022, CPI inflation reached nine point one percent, the highest in about forty years. The Fed raised rates at the fastest pace in decades, and both stocks and bonds fell that year.', 'On September thirteenth, 2022, a hotter-than-expected CPI report knocked the S and P 500 down four point three percent, in a single day.'] },

    { id: 'now', chap: 'Where it stands', type: 'cards', head: 'AS OF <span style="color:var(--gold)">OCTOBER 2026</span>', perRow: 4, height: 400,
      cards: [{ icon: 'basket', h: 'CPI 3.7%', p: 'Year to September. Core 2.6%.', col: DN, at: [0, .3] },
        { icon: 'oil', h: 'Energy +20.4%', p: 'The gap between headline and core.', col: FLAME, at: [0, 3] },
        { icon: 'target', h: 'Core PCE 3.0%', p: 'August. Headline PCE 3.4%.', col: INFO, at: [1, .3] },
        { icon: 'building', h: 'PPI +6.3%', p: 'Costs still flowing through.', col: VIOLET, at: [1, 2.6] }],
      beats: ['CPI rose three point seven percent over the year to September 2026, a touch above the forecast, while core CPI was two point six percent. The gap is energy: energy prices were up twenty point four percent on the year.', 'Core PCE was three percent in August. And producer prices were up six point three percent, a warning that costs are still flowing through. After the CPI report, traders raised the odds of another Fed rate hike.'] },

    { id: 'park', chap: 'Example', type: 'bars', kick: 'Example · $50,000 for 10 years, in today\'s dollars · inflation 3.7% a year · taxes ignored', max: 70000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Today', sub: 'what both start with', v: 50000, col: '#56627e', at: [0, .4] }, { label: 'Savings at 0.6%', sub: 'reads $53,082', v: 36912, col: DN, at: [0, 3.4] }, { label: 'T-bills at 4.2%', sub: 'reads $75,448', v: 52464, col: UP, at: [2, .3] }],
      notes: [{ html: 'Same money, same safety: about <b style="color:var(--gold)">$15,600</b> apart in buying power', at: [3, .3], top: 250 }],
      beats: ['Maya leaves fifty thousand dollars in a savings account paying point six percent. After ten years it reads fifty-three thousand.', 'But prices rose forty-four percent, so in today\'s dollars it is worth about thirty-six thousand nine hundred. She lost about thirteen thousand of buying power.', 'Her brother puts the same fifty thousand in Treasury bills paying four point two percent. After ten years he has about seventy-five thousand, or fifty-two and a half thousand in today\'s dollars.', 'Both took almost no risk. But one choice kept up with inflation, and the other did not.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bank', h: 'Comparing with zero', p: 'Compare your savings rate with inflation.', col: DN, at: 1 },
        { icon: 'oil', h: 'Only the headline', p: 'Energy swings it. Core shows the trend.', col: DN, at: 2 },
        { icon: 'scale', h: 'CPI = PCE', p: 'The 2% goal is for PCE.', col: DN, at: 3 },
        { icon: 'clock', h: 'The first seconds', p: 'Spreads widen, and moves reverse.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Comparing your savings rate with zero, instead of with inflation.', 'Reading only the headline number. Energy can swing it by a point or more. Core shows the trend the Fed cares about.', 'Treating CPI and PCE as the same number. The Fed\'s two percent goal is for PCE, which usually runs a little below CPI.', 'And trading the first seconds after eight thirty. Spreads widen, and the first move often reverses once traders read the details.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE SPEED <span style="color:var(--gold)">OF PRICES</span>',
      items: [{ icon: 'cash', h: 'Money earning less than inflation loses buying power', col: DN },
        { icon: 'target', h: 'CPI: the headline. PCE: the Fed\'s target. PPI: business costs.', col: INFO },
        { icon: 'layers', h: 'Core leaves out food and energy, to show the trend', col: GOLD },
        { icon: 'eye', h: 'Hot surprises: higher yields, lower stocks, growth most', col: UP }],
      beats: ['So, remember. Inflation is the speed prices rise, and money earning less than inflation loses buying power.', 'CPI is the headline consumer measure, PCE is the Fed\'s two percent target, and PPI shows business costs.', 'Core inflation leaves out food and energy, to show the underlying trend.', 'And hotter-than-expected inflation usually means higher yields and lower stock prices, especially for growth stocks. Markets react to the surprise.'] },
  ],
});
