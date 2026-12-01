// Listen: SpaceX's third-quarter call (Read a Real Company · lesson 7). Restates the lesson (SpaceX's October 20, 2026 release
// and call, expectations and price moves as the lesson cites them). Checked: 2.8 + 1.6 = 4.4; 33 ÷ 22.2 = 1.49 (+49%),
// 37 ÷ 22.2 = 1.67 (+67%); 19.6 ÷ 8.8 = 2.2; 159.31 ÷ 147.79 − 1 = +7.8%.
VIDEO({
  id: 'l-rc-spacex-call', label: 'Read a Real Company · Lesson 7', url: 'firedbunny.com/lessons/listen-spacexs-third-quarter-call',
  endLine: 'Replay the call, part by part, in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 7', title: ['LISTEN: SPACEX\'S ', 'THIRD-QUARTER CALL'], size: 140,
      sub: 'A beat, and guidance <span style="color:var(--gold)">far above</span> expectations',
      beats: ['A beat, plus guidance far above expectations, lifted the stock.', 'Even with capex about to nearly double.'] },

    { id: 'beat', chap: 'Results vs the bar', type: 'formula', kick: 'October 20, 2026 · July to September · second report as a public company', label: 'Step 1: results vs the bar',
      formula: 'EPS $0.35 VS ≈ $0.13–0.16', fsize: 110,
      lines: [{ html: 'Revenue $14.6B vs ≈ $12.7–12.9B expected', at: [0, 3.4] }, { html: 'Up <b style="color:var(--up)">161%</b> on a year earlier · its first profitable quarter as a public company', at: [1, .3] }],
      beats: ['SpaceX reported its third quarter on October twentieth, 2026. Revenue was fourteen point six billion dollars, against about twelve point seven to twelve point nine expected. EPS was thirty-five cents, against about thirteen to sixteen cents. Both beat by a wide margin.', 'Revenue was up one hundred sixty-one percent from a year earlier, nearly double the June quarter, and net income of four point four billion made it the first profitable quarter as a public company.'] },

    { id: 'twice', chap: 'Read the profit twice', type: 'formula', kick: 'Step 2: the quality of the profit', label: 'Net income = operating income + below the line',
      formula: '$4.4B = $2.8B + $1.6B', fsize: 130,
      lines: [{ html: 'Below the line: other income, interest on its cash, a tax benefit', at: [0, 3.4] }, { html: 'Adjusted EBITDA <b style="color:var(--gold)">$8.8B</b>: adds back $3.6B of depreciation and $2.4B of stock pay', at: [1, .3] }],
      beats: ['Read the profit twice. Operating income, the profit from the business itself, was two point eight billion. About one point six billion more came from below the operating line: other income, interest earned on its cash, and a tax benefit. Investors usually value those less.', 'Then there is adjusted EBITDA: eight point eight billion on SpaceX\'s own measure. It adds back three point six billion of depreciation and two point four billion of stock pay. Useful, but it is the company\'s own math, so always read it next to the GAAP numbers.'] },

    { id: 'guide', chap: 'Guidance', type: 'bars', kick: 'Step 4: first-quarter 2027 revenue, in billions', max: 45, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Expected', sub: 'analysts\' average', v: 22.2, col: INFO, at: [0, .4] }, { label: 'Guide: low end', sub: '+49% above', v: 33, col: GOLD, at: [0, 3] }, { label: 'Guide: high end', sub: '+67% above', v: 37, col: GOLD, at: [0, 3.6] }],
      notes: [{ html: 'Analysts then raise their estimates for <b style="color:var(--gold)">every quarter after it</b>', at: [1, .3], top: 250 }],
      beats: ['SpaceX guided first-quarter 2027 revenue to thirty-three to thirty-seven billion dollars, against about twenty-two point two billion expected. Even the low end was about forty-nine percent higher.', 'Guidance like that makes analysts raise their estimates for every quarter after it.'] },

    { id: 'costs', chap: 'The costs of the plan', type: 'cards', head: 'THE COSTS <span style="color:var(--down)">OF THE PLAN</span>',
      cards: [{ icon: 'building', h: 'Capex', p: '$19.6B in the quarter, 2.2× adjusted EBITDA. $35–40B guided for Q4.', col: DN, at: [0, .3] },
        { icon: 'cash', h: 'Free cash flow', p: 'About −$35B over nine months (our math).', col: DN, at: [0, 3.6] },
        { icon: 'layers', h: 'Dilution', p: 'About 12.5B diluted shares, vs 5.9B in June.', col: GOLD, at: [1, .3] }],
      beats: ['The plan has costs. Capex was nineteen point six billion in the quarter, more than twice adjusted EBITDA, with thirty-five to forty billion guided for the fourth quarter. Nine-month free cash flow was roughly minus thirty-five billion.', 'And dilution: about twelve and a half billion diluted shares on average, against five point nine billion in June.'] },

    { id: 'qa', chap: 'What analysts asked', type: 'cards', head: 'WHAT <span style="color:var(--gold)">ANALYSTS ASKED</span>',
      cards: [{ icon: 'plug', h: 'JPMorgan', p: 'Power for the new data centers, and how the capex will be funded.', col: INFO, at: [0, .3] },
        { icon: 'search', h: 'Deutsche Bank', p: 'A possible combination with Tesla. Special committees formed; no terms agreed.', col: VIOLET, at: [0, 3.6] },
        { icon: 'percent', h: 'Margins', p: 'Gross margin 62%. The CFO: Q4 should look more like Q2.', col: GOLD, at: [1, .3] }],
      beats: ['JPMorgan asked about power for the new data centers, and how the capex will be funded. Deutsche Bank asked about a possible combination with Tesla. Both companies formed special committees of independent directors, with no terms agreed.', 'Gross margin was sixty-two percent, but the CFO said the fourth quarter\'s should look more like the second quarter\'s, because the third had one-time benefits and a helpful customer mix.'] },

    { id: 'price', chap: 'The price', type: 'formula', kick: 'Step 5: the price', label: 'Close before the report → close the next day',
      formula: '$147.79 → $159.31', fsize: 140,
      lines: [{ html: 'About +4% after hours, then <b style="color:var(--up)">+7.8%</b> at the next close', at: [0, 2] }, { html: 'August 4: a beat too, but capex $18.4B vs ≈ $13B and a lockup release: <b style="color:var(--down)">−13.6%</b>', at: [1, .3] }],
      beats: ['The stock had closed at one forty-seven seventy-nine. It rose about four percent after hours, and closed at one fifty-nine thirty-one the next day, up seven point eight percent.', 'Three months earlier, SpaceX\'s first report also beat. But capex of eighteen point four billion blew past the roughly thirteen expected, and the first lockup release came two days later. The stock closed down thirteen point six percent.', 'Same company, both reports beat: the outlook and the supply of shares decided the direction.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: 'All profit as equal', p: '$1.6B of the $4.4B came from below the line.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Adjusted EBITDA as profit', p: 'It leaves out depreciation and stock pay.', col: DN, at: 2 },
        { icon: 'building', h: 'Ignoring capex', p: 'Free cash flow was deeply negative.', col: DN, at: 3 },
        { icon: 'layers', h: 'Forgetting the share count', p: 'And lockup releases can add sellers.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating all of a profit as equal. About one point six billion of SpaceX\'s four point four billion came from below the operating line.', 'Calling adjusted EBITDA a profit. It is the company\'s own measure, and leaves out real costs like depreciation and stock pay.', 'Watching revenue and profit, but not capex and free cash flow, which were deeply negative.', 'And forgetting the share count. Per-share numbers shrink as shares are added, and lockup releases can add sellers.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE OUTLOOK <span style="color:var(--gold)">DECIDED</span>',
      items: [{ icon: 'up', h: 'A beat and a Q1 2027 guide far above expectations: +7.8%', col: UP },
        { icon: 'search', h: 'The first profit leaned on about $1.6B from below the line', col: GOLD },
        { icon: 'building', h: 'Capex of $19.6B, and $35–40B guided for Q4', col: DN },
        { icon: 'down', h: 'After the first report: same beat, different outlook, −13.6%', col: INFO }],
      beats: ['So, remember. SpaceX beat, and guided first-quarter 2027 revenue far above expectations. The stock rose seven point eight percent the next day.', 'Its first profit as a public company leaned on about one point six billion from below the operating line.', 'Capex of nineteen point six billion, with thirty-five to forty billion guided for the fourth quarter, keeps free cash flow deeply negative.', 'And after its first report, the stock fell thirteen point six percent: the same beat, with a different outlook and a lockup release.'] },
  ],
});
