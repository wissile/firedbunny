// Earnings season and the economy (Economic Data & the Calendar · lesson 5). Restates the lesson (FactSet figures as of
// October 16, 2026, as the lesson cites them). Example: made-up DEMO at $150, ±7% priced in; EPS $1.10 vs $1.00.
// Checked: (1.10 − 1.00) ÷ 1.00 = 10%; −7 − 3.6 + 2.5 = −8.1; 150 × (1 − 0.081) = 137.85; 100 × 12.15 = 1,215.
VIDEO({
  id: 'l-earnings-season', label: 'Economic Data & the Calendar · Lesson 5', url: 'firedbunny.com/lessons/earnings-season-and-the-economy',
  endLine: 'Try the earnings-reaction widget in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 5', title: ['EARNINGS SEASON ', 'AND THE ECONOMY'], size: 148,
      sub: 'The stock reacts to the surprise.<br>The outlook carries <span style="color:var(--gold)">the economy</span>.',
      beats: ['Four times a year, companies report.', 'The stock reacts to the surprise, and the outlook carries the economy inside it.'] },

    { id: 'rhythm', chap: 'The rhythm', type: 'timeline', kick: 'The rhythm of a season · dates on each company\'s investor-relations page',
      steps: [{ n: '+2 WEEKS', h: 'The big banks', p: 'Open the season. JPMorgan: January 14, 2027.', col: INFO, at: [0, .3] },
        { n: 'BUSIEST WEEKS', h: 'Most companies', p: 'Including several of the largest tech names.', col: GOLD, at: [0, 3.4] },
        { n: 'LAST', h: 'Big retailers', p: 'Their quarters end a month later.', col: VIOLET, at: [0, 6] }],
      beats: ['Most US companies report within a few weeks after each quarter ends. The biggest banks usually open the season about two weeks after the quarter closes. The busiest weeks follow, and big retailers come last, because their quarters end a month later.'] },

    { id: 'report', chap: 'What a report contains', type: 'cards', head: 'WHAT A REPORT <span style="color:var(--gold)">CONTAINS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'EPS', p: 'Against the consensus estimate.', col: GOLD, at: [0, .3] },
        { icon: 'up', h: 'Revenue', p: 'A beat on sales beats a beat on cost cuts.', col: UP, at: [0, 2] },
        { icon: 'eye', h: 'Guidance', p: 'The future. Prices are built on it.', col: INFO, at: [0, 4.6] },
        { icon: 'book', h: 'Margins and the call', p: 'Costs, demand, hiring, investment.', col: VIOLET, at: [1, .3] }],
      beats: ['A report has EPS against the analysts\' consensus. Revenue against its estimate: a beat built on sales is worth more than one built on cost cuts. And guidance: the company\'s forecast for the next quarter or year. Prices are built on the future.', 'Then margins and commentary: costs, demand, hiring and investment plans, mostly heard on the conference call.'] },

    { id: 'beat', chap: 'Why a beat is normal', type: 'bars', kick: 'Q3 2026 season so far · S&P 500 companies that beat EPS estimates (FactSet, Oct 16, 2026)', max: 100, fmt: (v) => Math.round(v) + '%',
      items: [{ label: 'This season', sub: 'beat on EPS', v: 84, col: GOLD, at: [0, .4] }, { label: '5-year average', sub: 'beat on EPS', v: 78, col: '#56627e', at: [0, 2.6] }, { label: '10-year average', sub: 'beat on EPS', v: 77, col: '#3a4766', at: [0, 3.6] }, { label: 'This season', sub: 'beat on revenue', v: 67, col: INFO, at: [1, .3] }],
      notes: [{ html: 'The average beat: only <b style="color:var(--gold)">2.6%</b>. A small beat is the baseline.', at: [1, 3], top: 250 }],
      beats: ['Early in the third-quarter 2026 season, eighty-four percent of S and P 500 companies that had reported beat their EPS estimates, above the five-year average of seventy-eight.', 'But the average beat was only two point six percent, and only sixty-seven percent beat on revenue. Companies guide cautiously, so a small beat is the baseline, not good news.'] },

    { id: 'economy', chap: 'Where the economy shows up', type: 'cards', head: 'WHERE THE ECONOMY <span style="color:var(--gold)">SHOWS UP</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Interest rates', p: 'Borrowing costs, and bank lending income.', col: GOLD, at: [0, 0.3] },
        { icon: 'cash', h: 'The dollar', p: 'A strong dollar shrinks foreign sales.', col: INFO, at: [0, 2.6] },
        { icon: 'basket', h: 'The consumer', p: 'Retailers, restaurants and card networks.', col: UP, at: [0, 4.6] },
        { icon: 'oil', h: 'Costs', p: 'Oil, metals, wages and tariffs.', col: DN, at: [2, 0.3] }],
      beats: ['Guidance carries the economy: interest rates, as borrowing costs, and lending income for banks.', 'The dollar: a strong dollar shrinks foreign sales when they are converted back. And the consumer, which retailers, restaurants and card networks describe in real time.', 'Costs too: oil, metals, wages and tariffs squeeze or lift margins. And the banks go first, as a check-up on loan demand, defaults and consumer credit.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a beat that still fell · DEMO is made up · points of price move, in the lesson\'s model', max: 12, fmt: (v) => v.toFixed(1),
      items: [{ label: 'EPS beat', sub: '$1.10 vs $1.00', v: 2.5, col: UP, at: [1, .3], fmt: (v) => '+' + v.toFixed(1) }, { label: 'Guidance cut', sub: 'below expectations', v: 7, col: DN, at: [2, .3], fmt: (v) => '−' + v.toFixed(1) }, { label: 'High expectations', sub: 'after a 12% run-up', v: 3.6, col: FLAME, at: [2, 2.4], fmt: (v) => '−' + v.toFixed(1) }, { label: 'The open', sub: 'about $137.85', v: 8.1, col: '#a8505a', at: [3, .3], fmt: (v) => '−' + v.toFixed(1) + '%' }],
      notes: [{ html: 'Options priced about ±7%. 100 shares: about <b style="color:var(--down)">−$1,215</b> overnight.', at: [3, 3], top: 250 }],
      beats: ['DEMO runs up twelve percent before its report, to a hundred fifty dollars. Options price a move of about plus or minus seven percent.', 'After the close, it reports EPS of a dollar ten against a dollar, a ten percent beat. Revenue matches the estimate.', 'But it lowers its outlook below what analysts expected. In the model, the guidance cut is worth minus seven points, and the high expectations minus three point six. The beat adds only plus two point five.', 'The stock opens about eight percent lower, near one thirty-seven eighty-five: more than the move priced in. A hundred shares are down about twelve hundred dollars overnight. The beat was about the past. The guidance changed the future.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'Buying the "beat"', p: 'Check revenue and guidance.', col: DN, at: 1 },
        { icon: 'shield', h: 'Big size through it', p: 'It can open far past a stop.', col: DN, at: 2 },
        { icon: 'up', h: 'Ignoring the run-up', p: 'A big run-up raises the bar.', col: DN, at: 3 },
        { icon: 'cal', h: 'One quarter', p: 'Judge the trend instead.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading "beat" in a headline and buying, without checking revenue and guidance.', 'Holding a large position through a report as if a stop protects you. The stock can open far past it.', 'Ignoring how far the stock ran before the report. A big run-up raises the bar.', 'And judging a company on one quarter, instead of the trend in revenue, margins and guidance.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE OUTLOOK <span style="color:var(--gold)">MATTERS MOST</span>',
      items: [{ icon: 'cal', h: 'Seasons open about 2 weeks after quarter-end, with the banks', col: INFO },
        { icon: 'receipt', h: 'Most beat. Size of beat, revenue and guidance matter more.', col: GOLD },
        { icon: 'globe', h: 'Guidance carries rates, the dollar, demand and costs', col: UP },
        { icon: 'bolt', h: 'Options show the move priced in. Size for a gap.', col: DN }],
      beats: ['So, remember. Seasons open about two weeks after each quarter ends, with the big banks, and retailers report last.', 'Most companies beat estimates, so the size of the beat, revenue and guidance matter more than the word beat.', 'Guidance carries the economy inside it: rates, the dollar, consumer demand and costs.', 'And options show the move priced in. Size for a gap, and remember IV crush.'] },
  ],
});
