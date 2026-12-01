// SpaceX: from a loss to a profit (Read a Real Company · lesson 6). Restates the lesson (SpaceX Q3 2026 release, October 20,
// 2026, as the lesson cites it). Checked: 14,575 ÷ 5,576 = 2.614 (+161.4%); 14,575 ÷ 7,814 = 1.865 (+86.5%);
// 9,097 − 4,596 − 1,707 − 3 = 2,791 (19.1%); 198 + 1,025 + 390 = 1,613; 2,791 + 1,613 = 4,404; 1,613 ÷ 4,404 = 37%;
// 19.6 ÷ 8.809 = 2.2; 13,097 − 48,069 = −34,972; 14,575 × 4 = 58,300; Hoppy 3,040 ÷ 2,000 = $1.52.
VIDEO({
  id: 'l-rc-spacex', label: 'Read a Real Company · Lesson 6', url: 'firedbunny.com/lessons/spacex-from-a-loss-to-a-profit',
  endLine: 'Check every line of SpaceX\'s quarter in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 6', title: ['SPACEX: FROM A LOSS ', 'TO A PROFIT'], size: 140,
      sub: 'A $4.4 billion profit.<br>But where did it <span style="color:var(--gold)">come from</span>?',
      beats: ['SpaceX swung to a four point four billion dollar profit.', 'But part of it came from below the operating line, and capex keeps cash flowing out.'] },

    { id: 'growth', chap: 'The latest quarter', type: 'bars', kick: 'SpaceX revenue · listed on Nasdaq in June 2026 (SPCX)', max: 22, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Sep quarter 2025', sub: 'a year earlier', v: 5.576, col: '#3a4766', at: [0, 2] }, { label: 'Jun quarter 2026', sub: 'first report: net loss −$541M', v: 7.814, col: '#56627e', at: [0, 4.4] }, { label: 'Sep quarter 2026', sub: 'reported October 20', v: 14.575, col: INFO, at: [1, .3] }],
      notes: [{ html: '<b style="color:var(--gold)">+161.4%</b> year over year · <b style="color:var(--info)">+86.5%</b> on June', at: [1, 3.4], top: 250 }],
      beats: ['SpaceX listed on Nasdaq in June 2026, priced at one hundred thirty-five dollars. Its latest reported quarter is July to September, reported on October twentieth. Three months earlier, in its first report, it lost five hundred forty-one million dollars.', 'This time, revenue rose one hundred sixty-one percent from a year earlier, to fourteen point six billion dollars. Growth is what investors pay up for, and revenue more than doubling at this size is rare.'] },

    { id: 'below', chap: 'Below the operating line', type: 'stack', kick: 'September quarter 2026 · billions of dollars', unit: 100,
      cols: [{ x: 420, w: 380, label: 'Net income', at: [0, .3], parts: [{ v: 4.404, col: GOLD, label: 'Net income $4.4B', at: [0, .6] }] },
        { x: 1120, w: 380, label: 'Where it came from', at: [1, .3], sign: '=', parts: [{ v: 2.791, col: UP, label: 'Operating $2.8B', at: [1, .6] }, { v: 1.613, col: VIOLET, label: 'Below the line $1.6B', at: [2, .3] }] }],
      beats: ['Net income was four point four billion dollars, earnings per share thirty-five cents: the first profitable quarter as a public company.', 'The core business made an operating profit of two point eight billion, a nineteen percent margin, after a loss of a hundred forty-three million in June. This is the profit that can repeat.', 'The other one point six billion came from below the operating line: other income, net interest income, and a tax benefit. That is about thirty-seven percent of net income, and those gains can vanish next quarter.'] },

    { id: 'segments', chap: 'Who earns what', type: 'cards', head: 'SEGMENTS: <span style="color:var(--gold)">WHO EARNS WHAT</span>',
      cards: [{ icon: 'globe', h: 'Starlink', p: '$2.4B operating income on $5.2B of revenue: about 85% of the company\'s operating income.', col: UP, at: [0, .3] },
        { icon: 'robot', h: 'Super Intelligence', p: '$7.6B of revenue, about 52% of the total. $431M operating income.', col: INFO, at: [1, .3] },
        { icon: 'rocket', h: 'Space', p: 'Close to break-even: −$7M on $1.8B of revenue.', col: GOLD, at: [2, .3] }],
      beats: ['Starlink earned two point four billion of operating income on five point two billion of revenue: about eighty-five percent of the company\'s operating income.', 'Super Intelligence, including Grok, cloud computing, X and Cursor, brought in about half of all revenue, and earned four hundred thirty-one million.', 'Space was close to break-even, with a seven million dollar operating loss on one point eight billion of revenue.'] },

    { id: 'ebitda', chap: 'Adjusted EBITDA', type: 'formula', kick: 'SpaceX\'s own adjusted measure', label: 'September quarter',
      formula: 'ADJ. EBITDA $8.8B · NET $4.4B', fsize: 104,
      lines: [{ html: 'Adds back $3.6B of wear and tear and the stock pay', at: [0, 3] }, { html: 'Capex: <b style="color:var(--down)">$19.6B</b> in the quarter, <b>2.2×</b> adjusted EBITDA', at: [1, .3] }],
      beats: ['SpaceX also reports adjusted EBITDA, its own measure. Starting from net income, it adds back depreciation, stock pay and interest, and takes out the below-the-line gains: eight point eight billion dollars. It is not a profit.', 'And it leaves out capex: nineteen point six billion dollars in the quarter, two point two times adjusted EBITDA.'] },

    { id: 'cash', chap: 'Capex and cash burn', type: 'formula', kick: 'Free cash flow = operating cash − capex', label: 'Nine months to September (our math)',
      formula: '$13.1B − $48.1B = −$35.0B', fsize: 116,
      lines: [{ html: 'Fourth-quarter capex guided to <b style="color:var(--gold)">$35–40B</b>', at: [1, .3] }, { html: 'Covered by cash, borrowing or selling shares', at: [1, 3] }],
      beats: ['Over nine months, operating cash of thirteen point one billion, minus forty-eight point one billion of capex, leaves free cash flow of about minus thirty-five billion dollars.', 'Fourth-quarter capex is guided to thirty-five to forty billion. Negative free cash flow has to be covered by cash on hand, borrowing, or selling shares. A profitable quarter does not change that by itself.'] },

    { id: 'dilution', chap: 'Dilution', type: 'formula', kick: 'Diluted average shares', label: 'A year earlier → September quarter',
      formula: '2,941M → 12,475M', fsize: 140,
      lines: [{ html: 'Hoppy\'s cart: 1,000 shares become 2,000, so $3,040 of profit is <b style="color:var(--gold)">$1.52</b> a share, not $3.04', at: [1, .3] }],
      beats: ['Dilution: when a company issues more shares, each share owns a smaller slice. SpaceX\'s diluted share count went from two point nine billion a year earlier to twelve point five billion, with the preferred conversion, the IPO and other issuance.', 'At a coffee cart, a thousand shares becoming two thousand turns the same profit of three thousand forty dollars into one fifty-two a share, instead of three oh four. So check the share count before comparing EPS across periods.'] },

    { id: 'ps', chap: 'Price to sales', type: 'formula', kick: 'Still no trailing P/E', label: 'Run rate: the latest quarter × 4',
      formula: '$14,575M × 4 = $58.3B', fsize: 116,
      lines: [{ html: 'Nine months were still a loss: EPS <b style="color:var(--down)">−$0.15</b>', at: [0, .3] }, { html: 'Price to sales = market value ÷ a year of revenue', at: [1, .3] }],
      beats: ['One profitable quarter is not a year. The nine months to September were still a loss, at minus fifteen cents a share, so there is no trailing P E.', 'Investors lean on price to sales instead: market value divided by a year of revenue. A common shortcut for a fast grower is the run rate, the latest quarter times four: fifty-eight point three billion dollars.'] },

    { id: 'reaction', chap: 'The reaction', type: 'versus', kick: 'Two reports, opposite moves (as reported)',
      left: { h: 'August 4: June quarter', icon: 'down', col: DN, at: 0, items: ['A beat, but capex $18.4B vs ≈ $13B expected', 'First lockup release two days away', 'Closed −13.6% at $108.27 next day'] },
      right: { h: 'October 20: Sep quarter', icon: 'up', col: UP, at: 1, items: ['Revenue $14.6B vs ≈ $12.7–12.9B', 'Q1 2027 guide $33–37B vs ≈ $22.2B', 'Closed +7.8% at $159.31 next day'] },
      beats: ['On August fourth, SpaceX beat on revenue, EPS and adjusted EBITDA. But capex jumped to eighteen point four billion, against about thirteen expected, and the first lockup release was two days away. The stock closed down thirteen point six percent the next day.', 'On October twentieth, it beat again, and guided first-quarter 2027 revenue to thirty-three to thirty-seven billion, against about twenty-two expected. The stock closed up seven point eight percent. The outlook moved it both times.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'Net income, no questions', p: '$1.6B of the $4.4B came from below the line.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Adjusted EBITDA as profit', p: 'Capex of $19.6B is 2.2× bigger.', col: DN, at: 2 },
        { icon: 'layers', h: 'EPS without shares', p: '2,941M to 12,475M in a year.', col: DN, at: 3 },
        { icon: 'cal', h: 'Forgetting the lockup', p: 'Insiders free to sell add supply.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading net income without asking where it came from. About one point six billion of the four point four came from below the operating line.', 'Treating adjusted EBITDA as profit. It leaves out wear and tear and stock pay, and capex is two point two times bigger.', 'Comparing EPS without the share count. Diluted shares more than quadrupled in a year.', 'And forgetting the lockup calendar. When insiders are free to sell, extra supply can weigh on the price, even after good results.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CHECK <span style="color:var(--gold)">TWO LINES</span>',
      items: [{ icon: 'up', h: 'Revenue +161%: from a −$541M loss to +$4,404M of net income', col: UP },
        { icon: 'search', h: '$1.6B came from below the line. The $2.8B operating profit can repeat.', col: GOLD },
        { icon: 'building', h: 'Capex is 2.2× adjusted EBITDA. Nine months of free cash ≈ −$35B.', col: DN },
        { icon: 'eye', h: 'The outlook moved the stock: −13.6% in August, +7.8% in October', col: INFO }],
      beats: ['So, remember. Revenue rose one hundred sixty-one percent, and SpaceX swung from a loss in June to four point four billion of net income in September.', 'About one point six billion of that came from below the operating line. The two point eight billion operating profit is the part that can repeat.', 'Capex is more than twice adjusted EBITDA, and nine months of free cash flow was about minus thirty-five billion.', 'And the outlook moved the stock: down thirteen point six percent after the August report, and up seven point eight percent after October\'s.'] },
  ],
});
