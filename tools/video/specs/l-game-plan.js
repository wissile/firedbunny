// A day-trade game plan (Trading Styles · lesson 2). Example from the lesson: $16,000 account; 8:45 ET DEMO has earnings news,
// 3× usual premarket volume, PMH $51.20, PML $49.80, PDH $52.40; plan: long only above PMH on a holding retest, stop under
// $51.00, target PDH; 9:30–9:45 candles swing $50.40–$51.60; 9:52 a 2-minute close $51.45 on high volume, retest $51.25 holds,
// buy 400 at $51.30, stop $50.90: $0.40 × 400 = $160 ≈ 1%; 10:40 sell $52.30: $1.00 × 400 = $400 = 2.5R.
// Candle path below is illustrative, built to those prices (2-minute bars from 9:30).
const GP = K4([[50.9, 51.6, 50.6, 51.4, 2.4], [51.4, 51.5, 50.4, 50.6, 2.6], [50.6, 51.3, 50.5, 51.2, 2], [51.2, 51.55, 50.9, 51.0, 1.8], [51.0, 51.3, 50.8, 51.1, 1.4], [51.1, 51.25, 50.95, 51.15, 1.1], [51.15, 51.2, 50.98, 51.05, .9], [51.05, 51.2, 51.0, 51.15, .9], [51.15, 51.22, 51.05, 51.18, .9],
  [51.18, 51.24, 51.1, 51.2, 1], [51.2, 51.5, 51.18, 51.45, 2.3], [51.45, 51.5, 51.3, 51.35, 1.1], [51.35, 51.38, 51.25, 51.3, .8], [51.3, 51.55, 51.28, 51.5, 1.2], [51.5, 51.7, 51.45, 51.65, 1.1], [51.65, 51.75, 51.55, 51.6, .9], [51.6, 51.85, 51.58, 51.8, 1], [51.8, 51.95, 51.7, 51.9, 1], [51.9, 52.05, 51.82, 51.98, 1], [51.98, 52.1, 51.9, 52.05, .9], [52.05, 52.2, 51.98, 52.15, 1], [52.15, 52.32, 52.1, 52.28, 1.1], [52.28, 52.35, 52.18, 52.3, 1]]);
VIDEO({
  id: 'l-game-plan', label: 'Trading Styles · Lesson 2', url: 'firedbunny.com/lessons/day-trade-game-plan',
  endLine: 'Build your own morning routine in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading Styles · lesson 2', title: ['A DAY-TRADE ', 'GAME PLAN'], size: 170,
      sub: 'A routine from premarket prep<br>to the <span style="color:var(--gold)">closing journal</span>',
      beats: ['Good day trades are planned before the open.', 'The session is for following the plan.'] },

    { id: 'routine', chap: 'The routine', type: 'timeline', kick: 'One trading morning, Eastern time',
      steps: [{ n: '4:00', h: 'Premarket prep', p: 'What is moving and why. Mark PDH, PDL, PMH and PML.', col: INFO, at: [0, .3] },
        { n: '9:30', h: 'Let the open settle', p: 'The most volatile minutes. Many wait 5 to 15 of them.', col: FLAME, at: [1, .3] },
        { n: '9:45', h: 'Trade the plan', p: 'Only the setup you planned, with the stop set first.', col: GOLD, at: [1, 4.6] },
        { n: 'MIDDAY', h: 'Stop and journal', p: 'Volume dries up. Respect a daily loss limit. Journal every trade.', col: UP, at: [2, .3] }],
      beats: ['The premarket runs from four to nine thirty in the morning, Eastern time. Use it to find what is moving and why, and to mark the key levels: yesterday\'s high and low, and the premarket high and low.', 'The first minutes after nine thirty are the most volatile of the day. Many traders wait five to fifteen minutes for the dust to settle, then trade only the setup they planned.', 'Volume dries up around midday, so moves get choppy. Many traders stop after the morning, set a daily loss limit, and journal every trade after the close.'] },

    { id: 'plan', chap: 'Example', type: 'cards', head: '8:45 ET · <span style="color:var(--gold)">WRITE THE PLAN</span>', kick: 'Example · a $16,000 account and a made-up stock',
      cards: [{ icon: 'globe', h: 'Why DEMO', p: 'Earnings news, 3× its usual premarket volume.', col: INFO, at: [0, .3] },
        { icon: 'layers', h: 'The levels', p: 'PMH $51.20 · PML $49.80 · PDH $52.40', col: GOLD, at: [0, 3.4] },
        { icon: 'target', h: 'The plan', p: 'Long only above PMH on a retest that holds. Stop under $51.00. Target PDH.', col: UP, at: [1, .3] }],
      beats: ['Here is an example, with a sixteen thousand dollar account. At eight forty-five, DEMO has earnings news, and three times its usual premarket volume. The premarket high is fifty-one twenty, the premarket low forty-nine eighty, and yesterday\'s high fifty-two forty.', 'At nine, you write the plan: long only above the premarket high, on a retest that holds, with a stop under fifty-one, and a target at yesterday\'s high.'] },

    { id: 'session', chap: 'Example', type: 'chart', kick: 'Example · following the plan on the 2-minute chart', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.', volume: { at: 0 },
      candles: GP, yr: [50.2, 52.7], ystep: .5, yfmt: (v) => '$' + v.toFixed(2), cw: 30, right: 1300, tradeW: 130,
      reveal: { from: 0, steps: [{ at: [0, .2], dur: 3, to: 8 }, { at: [1, .2], dur: 3, to: 13 }, { at: [3, .2], dur: 3.5 }] },
      levels: [{ p: 51.2, label: 'PMH $51.20', col: GOLD, at: [0, .3], lx: 140, below: true }, { p: 52.4, label: 'PDH $52.40 · target', col: UP, at: [0, .6], lx: 140 }],
      zones: [{ p0: 50.4, p1: 51.6, col: FLAME, op: .07, at: [0, 1.4] }],
      marks: [{ i: 2, label: '9:30–9:45 · you wait', col: FLAME, at: [0, 2], pos: 'below' }, { i: 10, label: '9:52 · closes $51.45, high volume', col: UP, at: [1, 1.2], pos: 'above' }, { i: 12, label: 'retest $51.25 holds', col: GOLD, at: [1, 3.4], pos: 'below', al: 'l', dx: -20 }, { i: 22, label: '10:40 · sell $52.30', col: UP, at: [3, 3], pos: 'above', al: 'r', dx: 20 }],
      trade: { i: 12, entry: 51.3, stop: 50.9, target: 52.3, at: [2, .2], stopAt: [2, 1.6], targetAt: [3, 3], targetLabel: 'SOLD ' },
      extra: (t, c) => { const k = pr(t, at(c, 2) + 3, .5); if (k <= 0) return ''; const won = t > at(c, 4); return `<g opacity="${k}" transform="translate(150,${600 + 12 * (1 - eo(k))})"><rect width="520" height="${won ? 140 : 96}" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="42" font-family="Mono" font-size="24" fill="${TXT}">400 × $0.40 = $160 risk ≈ 1%</text>${won ? `<text x="24" y="80" font-family="Mono" font-size="24" fill="${UP}">400 × $1.00 = +$400</text><text x="24" y="120" font-family="Mono" font-size="24" fill="${GOLD}">= 2.5R</text>` : ''}</g>`; },
      beats: ['From nine thirty to nine forty-five, you wait. The first candles swing between fifty forty and fifty-one sixty.', 'At nine fifty-two, a two minute candle closes at fifty-one forty-five, on high volume. Then a retest at fifty-one twenty-five holds.', 'You buy four hundred shares at fifty-one thirty, with a stop at fifty ninety. Your risk is forty cents times four hundred: one hundred sixty dollars, about one percent.', 'At ten forty, price reaches fifty-two thirty, just under yesterday\'s high, and you sell.', 'Your profit is a dollar times four hundred: four hundred dollars, or two and a half R. And you journal it, the same way you would journal a loss.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'The first five minutes', p: 'Before any level has been tested.', col: DN, at: 1 },
        { icon: 'flag', h: 'No daily loss limit', p: 'One bad morning becomes a bad month.', col: DN, at: 2 },
        { icon: 'rocket', h: 'Unplanned trades', p: 'Just because the stock is moving.', col: DN, at: 3 },
        { icon: 'book', h: 'No journal on good days', p: 'Wins teach as much as losses.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Trading the first five minutes, before any level has been tested.', 'Having no daily loss limit, so one bad morning turns into a bad month.', 'Taking trades that were not in the plan, just because the stock is moving.', 'And skipping the journal on winning days. Wins teach you as much as losses.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PLAN, THEN <span style="color:var(--gold)">FOLLOW</span>',
      items: [{ icon: 'search', h: 'Prep in the premarket: news, levels, 2 to 4 stocks', col: INFO },
        { icon: 'clock', h: 'Let the open settle before your first trade', col: FLAME },
        { icon: 'target', h: 'Trade one planned setup, with the stop set before entry', col: GOLD },
        { icon: 'book', h: 'Stop at your daily loss limit. Journal every trade.', col: UP }],
      beats: ['So, remember. Prep in the premarket: the news, the levels, and two to four stocks.', 'Let the open settle before your first trade.', 'Trade one planned setup, with the stop set before entry.', 'And stop at your daily loss limit. Journal every trade.'] },
  ],
});
