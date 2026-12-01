// Listen: Apple's earnings call, explained (Read a Real Company · lesson 5). Restates the lesson (Apple's November 2, 2026 call and
// news reports as the lesson cites them). Checked: guide 143.8 × 1.07 = 153.8, × 1.10 = 158.1; P/E 338.32 ÷ 8.98 = 37.7,
// 331.82 ÷ 8.98 = 37.0; 331.82 ÷ 338.32 − 1 = −1.9%.
VIDEO({
  id: 'l-rc-apple-call', label: 'Read a Real Company · Lesson 5', url: 'firedbunny.com/lessons/listen-apples-earnings-call-explained',
  endLine: 'Replay the call, part by part, in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 5', title: ['LISTEN: APPLE\'S ', 'EARNINGS CALL'], size: 159,
      sub: 'The results tell you about the last three months.<br>The call tells you about the <span style="color:var(--gold)">next three</span>.',
      beats: ['The results tell you about the last three months.', 'The call tells you about the next three. And that is what moves the stock.'] },

    { id: 'what', chap: 'What a call is', type: 'cards', head: 'NOVEMBER 2, 2026 · <span style="color:var(--gold)">AFTER THE CLOSE</span>',
      cards: [{ icon: 'clock', h: 'Results, then a live call', p: 'Often about an hour. Anyone can listen.', col: INFO, at: [0, .3] },
        { icon: 'book', h: 'Replay and slides', p: 'Usually on the investor relations page.', col: INFO, at: [0, 4] },
        { icon: 'user', h: 'Who spoke', p: 'CEO John Ternus, finance chief Kevan Parekh, COO Sabih Khan.', col: GOLD, at: [1, .3] }],
      beats: ['Every quarter, a public company publishes its results, usually right after the market closes, and then hosts a live call, often about an hour long. Anyone can listen, and the replay and slides usually go up on the investor relations page.', 'Apple\'s call for its July to September quarter was on November second, 2026: John Ternus\'s first as CEO, with finance chief Kevan Parekh on the numbers.'] },

    { id: 'script', chap: 'The script', type: 'timeline', kick: 'Every call follows the same script',
      steps: [{ n: '01', h: 'Safe harbor', p: 'A routine legal notice: forecasts can be wrong.', col: MUT, at: [0, .3] },
        { n: '02', h: 'CEO highlights', p: 'The big picture and the best news first.', col: INFO, at: [0, 3.4] },
        { n: '03', h: 'CFO numbers', p: 'Revenue, margins, costs, EPS, cash, buybacks.', col: GOLD, at: [1, .3] },
        { n: '04', h: 'Guidance', p: 'The forecast for next quarter.', col: UP, at: [1, 3.6] },
        { n: '05', h: 'Analyst Q&A', p: 'Their questions show what worries the market.', col: VIOLET, at: [2, .3] }],
      beats: ['Every call follows the same script. Investor relations reads a legal notice: anything about the future is a forecast that can turn out wrong. Then the CEO gives the big picture, and the best news first.', 'The finance chief walks through revenue, margins, expenses, EPS, cash and buybacks. Then comes guidance: management\'s forecast for the next quarter.', 'And last, analysts from banks and research firms ask questions. Their questions show what worries the market.'] },

    { id: 'why', chap: 'Why the call matters', type: 'formula', kick: 'Why the call can move the stock more than the numbers', label: 'Roughly',
      formula: 'PRICE ≈ EPS × P/E', fsize: 140,
      lines: [{ html: 'Results describe the <b>past</b>. Guidance and tone shape the <b style="color:var(--gold)">future</b>.', at: [1, .3] }, { html: 'A weaker outlook can cut <b style="color:var(--down)">both</b> at once', at: [2, .3] }],
      beats: ['By the time the call starts, the price already reflects what analysts expected. A beat or a miss moves it after hours.', 'But the results describe the past. Guidance changes what investors expect the company to earn next, and the tone of the answers changes how much they are willing to pay for it.', 'Price is roughly EPS times the P/E, so a weaker outlook can cut both at once.'] },

    { id: 'beat', lsize: 35, chap: 'Example', type: 'formula', kick: 'Example · reading Apple\'s November 2 call', label: 'Step 1 and 2: results vs the bar, and their quality',
      formula: 'EPS $2.10 VS ≈ $1.99 EXPECTED', fsize: 100,
      lines: [{ html: 'Revenue $114.5B vs ≈ $113.4B · growth 11.7% vs Apple\'s own 9–11% guide', at: [0, 3] }, { html: 'Without $0.05 of tariff refunds: EPS ≈ <b style="color:var(--gold)">$2.05</b>, gross margin ≈ <b style="color:var(--gold)">46.9%</b>', at: [1, .3] }],
      beats: ['First, results against the bar. Revenue of one hundred fourteen and a half billion beat about one hundred thirteen point four expected. EPS of two ten beat about one ninety-nine. And growth of eleven point seven percent topped Apple\'s own July guide of nine to eleven.', 'Second, quality. Tariff refunds added five cents to EPS, and about a point to gross margin. Without them, EPS was about two oh five, and gross margin about forty-six point nine percent, a little below a year ago.'] },

    { id: 'guide', chap: 'Example', type: 'bars', kick: 'Step 3: the December-quarter guide, in billions (our math)', max: 200, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Guide: +7%', sub: 'on last year\'s $143.8B', v: 153.8, col: GOLD, at: [0, .4] }, { label: 'Guide: +10%', sub: 'the top of the range', v: 158.1, col: GOLD, at: [0, 2] }, { label: 'Expected', sub: 'about +11.4%', v: 160, col: INFO, at: [0, 4] }],
      notes: [{ html: 'Margin guide 45–46% vs ≈ 47% · Services 8–9% vs ≈ 10.7%', at: [1, .3], top: 250 }],
      beats: ['Third, guidance. Growth of seven to ten percent on last December\'s one hundred forty-three point eight billion is about one fifty-four to one fifty-eight billion, below the roughly one hundred sixty billion analysts expected.', 'And the gross margin guide of forty-five to forty-six percent was below the roughly forty-seven expected, mainly because memory chips cost more.', 'Services growth was guided to eight to nine percent, against about ten point seven.'] },

    { id: 'pe', lsize: 38, chap: 'Example', type: 'formula', kick: 'Step 5: the price', label: 'P/E on fiscal 2026 EPS of $8.98',
      formula: '37.7 → 37.0', fsize: 140,
      lines: [{ html: 'Closed $338.32 before the report · $331.82 on November 3 (<b style="color:var(--down)">−1.9%</b>)', at: [0, 2] }, { html: 'Same shape in July: a beat, a softer outlook, then <b style="color:var(--down)">−7.4%</b>', at: [1, .3] }, { html: 'SpaceX, October 20: a beat and a far stronger guide, then <b style="color:var(--up)">+7.8%</b>', at: [1, 4] }],
      beats: ['The stock had closed at three thirty-eight thirty-two, and closed one point nine percent lower the next day. On fiscal 2026 EPS of eight ninety-eight, the P/E went from about thirty-seven point seven to about thirty-seven. The multiple shrank.', 'Three months earlier, the June-quarter call had the same shape, and the stock fell seven point four percent the next day. SpaceX shows the mirror image: it beat and guided far above expectations, and its stock rose about seven point eight percent.'] },

    { id: 'listen', chap: 'Listen like an analyst', type: 'cards', head: 'LISTEN LIKE <span style="color:var(--gold)">AN ANALYST</span>', perRow: 4, height: 400,
      cards: [{ icon: 'target', h: 'Know the bar', p: 'Write down the consensus before the release.', col: GOLD, at: [0, .3] },
        { icon: 'check', h: 'Check the last forecast', p: 'A company that beats its own guide earns trust.', col: UP, at: [0, 2.6] },
        { icon: 'receipt', h: 'Strip temporary items', p: 'Like Apple\'s tariff refunds.', col: INFO, at: [0, 5] },
        { icon: 'search', h: 'Count the worries', p: 'Memory costs, margins and Services, again and again.', col: DN, at: [1, .3] }],
      beats: ['To listen like an analyst, know the bar first: write down the consensus before the release. Check the last forecast: a company that keeps beating its own guide earns trust. And strip temporary items.', 'Then compare the guide with the consensus, not with this quarter, and count the worries in the Q and A. On Apple\'s call, memory costs, margins, supply and Services came up again and again.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Trading the headline', p: 'In the first minutes, before the guidance is out.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Temporary items as growth', p: '$0.05 of refunds now, $0.11 in June.', col: DN, at: 2 },
        { icon: 'percent', h: 'A higher margin = stronger', p: 'Ask why. Refunds added about 1 point.', col: DN, at: 3 },
        { icon: 'up', h: '"Record quarter" as news', p: 'The market already expects records.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Trading the headline beat in the first minutes after hours, before the guidance is out.', 'Counting temporary items as real growth. Apple\'s tariff refunds added five cents of EPS this time, and eleven cents in June.', 'Reading a higher gross margin as a stronger business, without asking why.', 'And treating record-quarter language as news. The market already expects records. Only the surprise moves the price.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE CALL IS <span style="color:var(--gold)">THE FUTURE</span>',
      items: [{ icon: 'layers', h: 'Safe harbor, CEO, CFO, guidance, then analyst Q&A', col: INFO },
        { icon: 'eye', h: 'Stocks move on the surprise, and most of all on the outlook', col: GOLD },
        { icon: 'receipt', h: 'Strip temporary items. Check results against the last forecast.', col: UP },
        { icon: 'search', h: 'Repeated questions point to the risk the market cares about most', col: DN }],
      beats: ['So, remember. Calls follow a script: safe harbor, CEO highlights, CFO numbers, guidance, then analyst Q and A.', 'Stocks move on the surprise against expectations, and most of all on the outlook.', 'Strip temporary items, and check results against the company\'s own last forecast.', 'And the questions analysts repeat point to the risk the market cares about most.'] },
  ],
});
