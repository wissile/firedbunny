// How earnings move the stock price (Read a Real Company · lesson 8). Restates the lesson (Apple's November 2, 2026 report,
// expectations and moves as the lesson cites them). Checked: Hoppy 3.04 × 12 = 36.48; × 10 = 364.80; × 12 = 437.76;
// trailing 30 → 360 ÷ 30 = 12, forward 360 ÷ 36 = 10. Apple 338.32 ÷ 8.98 = 37.7; 338.32 ÷ 8.72 = 38.8; 331.82 ÷ 8.98 = 37.0;
// 2.10 − 1.99 = 0.11 (5.5%); 2.10 − 0.05 = 2.05; 338.32 × 14.53B = $4.9T, 1% ≈ $49B; 338.32 − 331.82 = $6.50.
VIDEO({
  id: 'l-rc-price', label: 'Read a Real Company · Lesson 8', url: 'firedbunny.com/lessons/how-earnings-move-the-stock-price',
  endLine: 'Try both dials in the earnings and price tool',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 8', title: ['HOW EARNINGS MOVE ', 'THE STOCK PRICE'], size: 140,
      sub: 'Results move EPS. The outlook moves future EPS.<br>Mood moves <span style="color:var(--gold)">the multiple</span>.',
      beats: ['Price is roughly EPS times the P E.', 'Results move EPS, the outlook moves future EPS, and mood moves the multiple.'] },

    { id: 'formula', chap: 'One formula', type: 'formula', kick: 'Two dials', label: 'A share price',
      formula: 'PRICE ≈ EPS × P/E', fsize: 140,
      lines: [{ html: 'Hoppy\'s cart: $3.04 × 12 months = $36.48 · at a P/E of 10 = <b style="color:var(--gold)">$364.80</b>', at: [1, .3] }, { html: 'Apple: $8.98 of fiscal 2026 EPS × about 37.7 = <b style="color:var(--gold)">$338.32</b>, the November 2 close', at: [2, .3] }],
      beats: ['A share price is the yearly profit per share investors count, EPS, times how many dollars they pay for each dollar of it: the P E multiple.', 'If every month were like June, Hoppy\'s Coffee Cart earns thirty-six forty-eight a share a year. At a P E of ten, a share is worth three sixty-four eighty.', 'Apple\'s four quarters of fiscal 2026 add up to about eight ninety-eight of EPS. Times a P E of about thirty-seven point seven is three thirty-eight thirty-two, the close on November second. Every earnings report moves one dial, or both.'] },

    { id: 'surprise', chap: 'Markets trade the surprise', type: 'formula', kick: 'Expectations and surprise · Apple, November 2', label: 'A beat of 11¢, about 5.5%',
      formula: 'EPS $2.10 VS ≈ $1.99', fsize: 130,
      lines: [{ html: 'Revenue $114.5B vs ≈ $113.4B: 1.0% above', at: [1, .3] }, { html: 'Services matched · Greater China $17.5B vs ≈ $18.8B: a <b style="color:var(--down)">miss</b>', at: [1, 3] }],
      beats: ['Analysts publish forecasts before each report, and their average is the consensus. The price already reflects it, so only the surprise is news. Apple reported EPS of two ten, against about one ninety-nine expected: a beat of eleven cents.', 'Revenue beat by one percent. But Services only matched expectations, and Greater China missed. What matters is the gap between what happened and what was already priced in.'] },

    { id: 'guide', chap: 'Guidance', type: 'cards', head: 'GUIDANCE MOVES <span style="color:var(--gold)">NEXT YEAR\'S EPS</span>',
      cards: [{ icon: 'up', h: 'Revenue growth', p: 'Guided 7–10% for the December quarter, vs ≈ 11.4% expected.', col: DN, at: [1, .3] },
        { icon: 'percent', h: 'Gross margin', p: 'Guided 45–46%, vs ≈ 47% expected.', col: DN, at: [1, 6] },
        { icon: 'layers', h: 'Services growth', p: 'Guided 8–9%, vs ≈ 10.7% expected.', col: DN, at: [2, .3] }],
      beats: ['Guidance is management\'s forecast, and it resets what investors expect future EPS to be.', 'For the December quarter, its biggest of the year, Apple guided growth of seven to ten percent, against about eleven point four expected, and a gross margin of forty-five to forty-six percent, against about forty-seven.', 'And Services growth of eight to nine percent, against about ten point seven. Guidance covers the quarters still to come, so it usually moves the price more than the quarter just reported.'] },

    { id: 'quality', chap: 'Quality of the beat', type: 'formula', kick: 'How much of the beat counts', label: 'Strip the tariff refund',
      formula: '$2.10 − $0.05 = $2.05', fsize: 130,
      lines: [{ html: 'Still a 6¢ beat (our math, if the estimate left the refunds out)', at: [0, 3] }, { html: 'Underlying gross margin ≈ <b style="color:var(--gold)">46.9%</b>, a little below 47.2% a year earlier', at: [1, .3] }],
      beats: ['Part of a result may be temporary. Tariff refunds added five cents to Apple\'s EPS, down from eleven cents in June. Without them, EPS was about two oh five, still six cents above the estimate.', 'But the underlying gross margin, about forty-six point nine percent, was a little below a year earlier, as memory chips cost more. Investors give less credit for profit that is temporary.'] },

    { id: 'hoppy', chap: 'The multiple', type: 'bars', kick: 'The same $36.48 of yearly EPS at two multiples · Hoppy\'s Coffee Cart', max: 600, fmt: (v) => '$' + v.toFixed(2),
      items: [{ label: 'P/E 10', sub: 'Hoppy\'s cart', v: 364.8, col: INFO, at: [0, 3] }, { label: 'P/E 12', sub: 'the multiple expands', v: 437.76, col: UP, at: [0, 4.6] }],
      beats: ['The P E expands when investors expect faster growth or less risk, and contracts when they expect slower growth, more risk, or higher interest rates.', 'At twelve times instead of ten, the same thirty-six forty-eight of yearly EPS is worth four thirty-seven seventy-six a share, instead of three sixty-four eighty.'] },

    { id: 'apple', chap: 'The multiple', type: 'formula', kick: 'Apple · a beat, a softer outlook, a lower price', label: 'P/E on fiscal 2026 EPS of $8.98',
      formula: '37.7× → 37.0×', fsize: 140,
      lines: [{ html: '$338.32 on November 2 → $331.82 on November 3 (<b style="color:var(--down)">−1.9%</b>)', at: [0, 3] }, { html: 'July 31: about 38.2× → 35.4×, and about <b style="color:var(--down)">−7.4%</b>', at: [1, .3] }],
      beats: ['The November report lifted Apple\'s trailing EPS from eight seventy-two to eight ninety-eight. Yet the price fell from three thirty-eight thirty-two to three thirty-one eighty-two, so the P E went from about thirty-seven point seven to about thirty-seven.', 'On July thirty-first the same thing happened, bigger: from about thirty-eight point two to thirty-five point four, and the price fell about seven point four percent. At a high P E, changes in mood move the price more than the quarter\'s profit.'] },

    { id: 'which', chap: 'Which P/E?', type: 'versus', kick: 'Always say which P/E',
      left: { h: 'Trailing (TTM)', icon: 'clock', col: INFO, at: 0, items: ['The last four reported quarters of EPS', 'Hoppy at $360: $30 of EPS = P/E 12', 'Apple: about 37.7× on $8.98'] },
      right: { h: 'Forward', icon: 'eye', col: GOLD, at: 1, items: ['The EPS analysts expect next 12 months', 'Hoppy at $360: $36 expected = P/E 10', 'Rests on estimates that change'] },
      beats: ['A trailing P E uses the last four reported quarters of EPS. At three hundred sixty dollars a share, with thirty dollars of EPS over the last twelve months, Hoppy\'s trailing P E is twelve. Apple\'s is about thirty-seven point seven.', 'A forward P E uses the EPS analysts expect over the next twelve months: thirty-six dollars gives Hoppy a forward P E of ten. Growing companies look cheaper on forward P E, but it rests on estimates that change after every report.'] },

    { id: 'traders', chap: 'How traders use this', type: 'cards', head: 'HOW TRADERS <span style="color:var(--gold)">USE THIS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: 'Check the date', p: 'Earnings are on the calendar.', col: INFO, at: [0, .3] },
        { icon: 'sliders', h: 'Size down or step aside', p: 'A gap can jump straight past your stop.', col: GOLD, at: [0, 2.4] },
        { icon: 'bolt', h: 'Mind the options', p: 'Expensive before earnings, cheaper after.', col: VIOLET, at: [0, 4.6] },
        { icon: 'book', h: 'Write down a plan', p: 'What is expected, what is a surprise, what you do on a gap.', col: UP, at: [1, .3] }],
      beats: ['Check the date: earnings are on the calendar. Size down or step aside before the report, because a gap can jump straight past your stop. And options get expensive before earnings, and lose value after them.', 'Before an earnings date, write down three things: what is expected, what would count as a real surprise, and what you will do if the stock gaps. Then you react to a plan, not to the headline.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'Only the headline beat', p: 'Check what is temporary, and above all the guidance.', col: DN, at: 1 },
        { icon: 'scale', h: 'A P/E with no label', p: 'Trailing or forward?', col: DN, at: 2 },
        { icon: 'up', h: '"A great quarter must lift it"', p: 'Not if the price assumed even more.', col: DN, at: 3 },
        { icon: 'warn', h: 'Full size before the report', p: 'Gaps jump stops. Options drop after.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Judging a report by the headline beat. Check what is temporary, and above all, the guidance.', 'Quoting a P E without saying trailing or forward. The same stock can show very different numbers.', 'Assuming a great quarter must lift the stock. If the price already assumed even more, it can fall.', 'And holding a full-size position, or buying options, right before the report. Gaps jump stops, and option prices drop after the report.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TWO <span style="color:var(--gold)">DIALS</span>',
      items: [{ icon: 'scale', h: 'Price ≈ EPS × P/E', p: 'Results move EPS, the outlook future EPS, mood the P/E.', col: GOLD },
        { icon: 'eye', h: 'Stocks move on the surprise, and most of all on guidance', col: INFO },
        { icon: 'receipt', h: 'Strip temporary items: a low-quality beat earns little credit', col: UP },
        { icon: 'down', h: 'A small change in the multiple can outweigh a big change in profit', col: DN }],
      beats: ['So, remember. Price is about EPS times the P E. Results move EPS, the outlook moves future EPS, and mood moves the P E.', 'Stocks move on the surprise against expectations, and most of all on guidance.', 'Strip temporary items: a low-quality beat earns little credit.', 'And a small change in the multiple can move the price as much as a big change in profit.'] },
  ],
});
