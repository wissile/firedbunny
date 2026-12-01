// Trading data-release days (Economic Data & the Calendar · lesson 4). Restates the lesson. Example: $25,000 account, 1% =
// $250; fund $500, straddle $5.00 (±1%); stop $2 below. Checked: 5 ÷ 500 = 1%; 250 ÷ 2 = 125 shares; 2 × 5 = $10 bad open;
// 125 × 10 = 1,250 = 5R; 250 ÷ 10 = 25 shares.
VIDEO({
  id: 'l-data-day', label: 'Economic Data & the Calendar · Lesson 4', url: 'firedbunny.com/lessons/trading-data-release-days',
  endLine: 'Size your own release-day trade in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 4', title: ['TRADING DATA-', 'RELEASE DAYS'], size: 170,
      sub: 'Size so a gap <span style="color:var(--gold)">cannot break your plan</span>',
      beats: ['Markets move on the surprise, not the number.', 'Options show how big a move is priced in. Size so a gap cannot break your plan.'] },

    { id: 'events', chap: 'The big events', type: 'cards', head: 'THE EVENTS THAT <span style="color:var(--gold)">MOVE EVERYTHING</span>',
      cards: [{ icon: 'basket', h: 'CPI', p: '8:30 am ET, around mid-month.', col: DN, at: [0, .3] },
        { icon: 'user', h: 'The jobs report', p: '8:30 am ET, usually the first Friday.', col: GOLD, at: [0, 2.6] },
        { icon: 'bank', h: 'Fed decisions', p: '2:00 pm ET statement, 2:30 pm press conference.', col: INFO, at: [1, .3] }],
      beats: ['A handful of scheduled reports can move the whole market in seconds: CPI inflation, at eight thirty Eastern around the middle of the month. The jobs report, at eight thirty, usually on the first Friday.', 'And Fed decisions, with the statement at two and the press conference at two thirty.', 'Before each report, the consensus forecast is already in the price. What moves markets is the surprise, plus details like revisions, core inflation, or wage growth.'] },

    { id: 'straddle', chap: 'The move priced in', type: 'formula', kick: 'The at-the-money call + put that expire just after the event: a straddle', label: 'How big a move is priced in',
      formula: '$5 STRADDLE ÷ $500 = ±1%', fsize: 120,
      lines: [{ html: 'A smaller move happens a bit more than half the time', at: [1, .3] }, { html: 'Sep 13, 2022: a hot CPI sent the S&P 500 <b style="color:var(--down)">−4.3%</b>', at: [2, .3] }],
      beats: ['The options market tells you how big a move is priced in. Add the prices of the at-the-money call and put that expire just after the event. If an index fund trades at five hundred dollars and that straddle costs five, the market is pricing about plus or minus one percent.', 'A smaller move happens a bit more than half the time.', 'A move twice as big is rarer, but it happens. Real moves can be far bigger: on September thirteenth, 2022, a hot CPI report sent the S and P 500 down four point three percent in one day.'] },

    { id: 'first', chap: 'What reacts first', type: 'cards', head: 'WHAT <span style="color:var(--gold)">REACTS FIRST</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'The 2-year yield', p: 'The most sensitive to the Fed\'s next move.', col: GOLD, at: [0, 0.3] },
        { icon: 'cash', h: 'The dollar', p: 'Higher US yields tend to lift it.', col: INFO, at: [0, 2.6] },
        { icon: 'rocket', h: 'Rate-sensitive stocks', p: 'Tech, small caps, homebuilders, real estate.', col: DN, at: [0, 4.4] },
        { icon: 'gem', h: 'Gold', p: 'Often dips when real yields jump.', col: VIOLET, at: [0, 6.6] }],
      beats: ['What reacts first: the two-year Treasury yield, the most sensitive to what the Fed will do next. The dollar, which higher US yields tend to lift.', 'Rate-sensitive stocks: fast-growing tech, small companies, homebuilders and real estate. And gold, which often dips when inflation-adjusted yields jump.'] },

    { id: 'routine', chap: 'A release-morning routine', type: 'timeline', kick: 'A release-morning routine',
      steps: [{ n: 'THE NIGHT BEFORE', h: 'Write down the time', p: 'Check the calendar.', col: INFO, at: [0, .3] },
        { n: 'SIZE', h: 'For a bad open', p: '2× the priced-in move should fit your risk.', col: GOLD, at: [0, 2.6] },
        { n: '8:30–8:45', h: 'Let it settle', p: 'The first reaction often reverses.', col: DN, at: [1, .3] },
        { n: 'FED DAYS', h: 'Wait for 2:30', p: 'The press conference can undo 2:00.', col: VIOLET, at: [1, 3] }],
      beats: ['Check the calendar the night before. Do not carry a full-size position with a tight stop into eight thirty data: a stop becomes a market order, and if the price gaps past it, you are filled at the gap. Size so a move twice the priced-in move still fits your normal risk.', 'Let the first fifteen minutes finish, then trade levels with confirmation, because the first reaction often reverses. On Fed days, the press conference can undo the two o\'clock move. And options bought just before an event lose value after it: IV crush.'] },

    { id: 'size', chap: 'Example', type: 'formula', kick: 'Example · CPI morning · $25,000 account · 1% risk = $250 · fund at $500, straddle $5', label: 'Normal sizing, stop $2 below',
      formula: '$250 ÷ $2 = 125 SHARES', fsize: 120,
      lines: [{ html: 'The stop sits well inside the ±$5 move priced in', at: [1, .3] }, { html: 'A bad open, 2 × $5 lower: 125 × $10 = <b style="color:var(--down)">$1,250</b>: 5R, not 1R', at: [2, .3] }],
      beats: ['Your plan: buy with a stop zero point four percent, two dollars, below. Normal sizing gives two hundred fifty dollars divided by two: a hundred twenty-five shares.', 'But your stop sits well inside the priced-in move. In a simple bell-curve model, there is about a thirty-seven percent chance the open jumps straight past it.', 'If the print is hot, and the fund opens twice the priced-in move lower, ten dollars a share, a hundred twenty-five shares lose twelve hundred fifty dollars. Five R, instead of one.'] },

    { id: 'resize', chap: 'Example', type: 'formula', kick: 'Size for the data, not just the stop', label: 'Keep even a bad open within $250',
      formula: '$250 ÷ $10 = 25 SHARES', fsize: 130,
      lines: [{ html: 'Or wait until after 9:45 and trade the new levels', at: [0, 3.4] }, { html: 'A bad open now costs <b style="color:var(--up)">1R</b>, not 5R', at: [0, 6] }],
      beats: ['To keep even that bad open within two hundred fifty dollars, hold two hundred fifty divided by ten: twenty-five shares. Or wait until after nine forty-five, and trade the new levels. Same idea, sized for the data: a bad open now costs one R, not five.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'shield', h: 'Full size, tight stop', p: 'As if the stop guaranteed the exit.', col: DN, at: 1 },
        { icon: 'clock', h: 'The first seconds', p: 'Wide spreads, moves that reverse.', col: DN, at: 2 },
        { icon: 'bolt', h: 'Options right before', p: 'IV drops after the news.', col: DN, at: 3 },
        { icon: 'eye', h: '"Hot data is always bad"', p: 'It depends on the market\'s fear.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Holding a full-size position with a tight stop through eight thirty data, as if the stop guaranteed the exit price.', 'Trading the headline in the first seconds, when spreads are wide and the first move often reverses.', 'Buying options right before the event, and losing money even when the direction was right, because volatility drops after the news.', 'And assuming hot data is always bad for stocks, or strong jobs always good. The reaction depends on what the market fears that month.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SIZE <span style="color:var(--gold)">FOR THE GAP</span>',
      items: [{ icon: 'eye', h: 'Markets react to the surprise versus the consensus', col: GOLD },
        { icon: 'bolt', h: 'The at-the-money straddle shows the move priced in', col: INFO },
        { icon: 'sliders', h: 'Size so 2× the priced-in move fits your risk, or wait', col: UP },
        { icon: 'clock', h: 'Let the first 15 minutes finish. On Fed days, wait for 2:30.', col: VIOLET }],
      beats: ['So, remember. Markets react to the surprise versus the consensus, not the raw number.', 'The at-the-money straddle shows roughly how big a move is priced in.', 'Size so an open of twice the priced-in move still fits your normal risk, or wait until after the release. Watch the two-year yield and the dollar.', 'And let the first fifteen minutes finish. On Fed days, wait for the press conference.'] },
  ],
});
