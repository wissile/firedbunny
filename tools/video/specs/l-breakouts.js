// Breakouts & fakeouts (Reading Charts · lesson 5). Example from the lesson: $30.00 stalls three times, average 2-min
// volume 40,000; 10:06 closes $30.18 on 92,000 (2.3×); retest dips to $30.03, closes $30.12 above VWAP; buy $30.12,
// stop $29.92, target $30.72: risk $0.20, reward $0.60, 3R.
const BO = fromCloses([29.55, 29.7, 29.88, 29.75, 29.62, 29.8, 29.93, 29.78, 29.7, 29.85, 29.94, 29.86, 30.18, 30.1, 30.12, 30.25, 30.38], { open: 29.45, wick: .05, seed: 23, vols: [1, .9, 1, .8, .8, .9, 1.1, .8, .7, .9, 1, .8, 2.3, 1.2, 1, 1.3, 1.2] });
BO[2].h = 30.0; BO[6].h = 30.0; BO[10].h = 30.0; BO[13].l = 30.03; BO[14].l = 30.06;
const FK = fromCloses([29.6, 29.75, 29.9, 29.8, 29.92, 30.04, 29.86, 29.7, 29.55, 29.45], { open: 29.5, wick: .05, seed: 29, vols: [1, .9, 1, .8, 1, .6, 1.3, 1.4, 1.2, 1] });
FK[5].h = 30.12;
VIDEO({
  id: 'l-breakouts', label: 'Reading Charts · Lesson 5', url: 'firedbunny.com/lessons/breakouts-and-fakeouts',
  endLine: 'Practise spotting fakeouts in the trade replay',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Reading Charts · lesson 5', title: ['BREAKOUTS & ', 'FAKEOUTS'], size: 160,
      sub: 'Wait for <span style="color:var(--gold)">confirmation</span><br>before you trust a break',
      beats: ['Price pushes through a level that held all morning. Is it real?', 'A real breakout closes past the level on strong volume, and holds the retest. A fakeout only pokes through.'] },

    { id: 'fake', chap: 'The fakeout', type: 'chart', kick: 'A fakeout: the break that traps buyers', volume: { at: 0 },
      candles: FK, yr: [29.3, 30.3], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 5.5 }, cw: 70,
      levels: [{ p: 30, label: 'RESISTANCE $30.00', col: GOLD, at: [0, .4], lx: 140 }],
      marks: [{ i: 5, label: 'pokes above, thin volume', col: DN, at: [1, 0], pos: 'above' }, { i: 7, label: 'trapped buyers\' stops push it lower', col: DN, at: [1, 3.2], pos: 'below', al: 'l', dx: -20 }],
      beats: ['A breakout is price moving through a level that held before. Many breakouts fail.', 'A false breakout pokes above the level, traps eager buyers, then falls back.'] },

    { id: 'checks', chap: 'Confirmation', type: 'cards', head: 'WAIT FOR <span style="color:var(--up)">PROOF</span>', perRow: 4, height: 420,
      cards: [{ icon: 'candle', h: 'A close beyond', p: 'A candle that closes past the level, not just a wick.', col: UP, at: [1, .2] },
        { icon: 'bolt', h: 'Strong volume', p: 'At least 1.5× the recent average.', col: UP, at: [1, 2.2] },
        { icon: 'target', h: 'A retest that holds', p: 'Price comes back to the old level and bounces.', col: UP, at: [1, 3.8] },
        { icon: 'sliders', h: 'Right side of VWAP', p: 'Above it for a long, below it for a short.', col: UP, at: [1, 5.2] }],
      beats: ['Confirmation means waiting for proof.', 'A candle that closes beyond the level. Volume well above average. A retest that holds. And price on the right side of VWAP.', 'These are FiredBunny\'s rules of thumb for day trading, not facts. Test them in the trade replay before using real money.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · waiting for the retest on DEMO, a made-up stock', note: 'Hypothetical example for illustration, not a recommendation.', volume: { at: 0 },
      candles: BO, yr: [29.3, 30.85], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 5, from: 3 }, cw: 46, tradeW: 150, right: 1340, vwap: { at: [2, 3], col: VIOLET, dy: 44, li: 8 },
      levels: [{ p: 30, label: 'STALLS AT $30.00 · 3 times', col: GOLD, at: [0, 2], lx: 140 }, { p: 30.72, label: 'NEXT LEVEL $30.72', col: UP, at: [3, 2.8], lx: 140 }],
      marks: [{ i: 12, label: '10:06 · $30.18 on 92,000 (2.3×)', col: UP, at: [1, .6], pos: 'above' }, { i: 13, label: 'retest $30.03, closes $30.12', col: GOLD, at: [2, 1.6], pos: 'below' }],
      trade: { i: 14, entry: 30.12, stop: 29.92, target: 30.72, at: [3, .3], stopAt: [3, 1.6], targetAt: [3, 2.8] },
      extra: (t, c) => { const k = pr(t, at(c, 4) + .2, .5); return `<g opacity="${k}" transform="translate(140,${300 + 12 * (1 - eo(k))})"><rect width="520" height="100" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">risk $0.20 · reward $0.60</text><text x="24" y="86" font-family="Bebas" font-size="42" fill="${GOLD}">= 3R</text></g>`; },
      beats: ['Here is an example. DEMO stalls at thirty dollars three times this morning. Average two minute volume is forty thousand shares.', 'At ten oh six, a candle closes at thirty eighteen, on ninety two thousand shares. That is two point three times average: a close above the level, on strong volume.', 'You do not chase. Two candles later, price dips to thirty oh three, and closes at thirty twelve. The retest holds, and price is above VWAP.', 'You buy at thirty twelve, with a stop at twenty-nine ninety-two, just under the level. Your target is thirty seventy-two, the next level above.', 'You risk twenty cents to make sixty, a three R trade. And if the retest had failed, you would have skipped it, and lost nothing.'] },

    { id: 'cost', chap: 'The cost of waiting', type: 'bars', kick: 'Counted in R: 1R is the amount you planned to risk', max: 1.1, fmt: (v) => v.toFixed(0) + 'R',
      items: [{ label: 'Missing a move', sub: 'you waited, it left', v: 0, col: INFO, at: [0, .6], fmt: () => '0R' }, { label: 'Chasing a fakeout', sub: 'a full loss', v: 1, col: DN, at: [0, 2.4], fmt: (v) => '−' + v.toFixed(0) + 'R' }],
      beats: ['Waiting means you sometimes miss a move. That costs nothing. Chasing a fakeout costs a full loss.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'candle', h: 'Buying the first wick', p: 'Before the candle closes above the level.', col: DN, at: 1 },
        { icon: 'bolt', h: 'Ignoring volume', p: 'A break on below-average volume fails far more often.', col: DN, at: 2 },
        { icon: 'down', h: 'A stop far below', p: 'It turns a small loss into a big one.', col: DN, at: 3 },
        { icon: 'rocket', h: 'Chasing a stretched move', p: 'Already several ATRs past the level.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Buying the first wick above the level, before the candle closes.', 'Ignoring volume. A break on below-average volume fails far more often.', 'Placing the stop far below the level, which turns a small loss into a big one.', 'And chasing a breakout that is already several ATRs past the level.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CONFIRM, <span style="color:var(--gold)">THEN TRUST</span>',
      items: [{ icon: 'candle', h: 'A close beyond the level, not just a wick', p: 'On volume at least 1.5× the recent average.', col: UP },
        { icon: 'target', h: 'The retest is your entry', p: 'The stop goes just past the level.', col: GOLD },
        { icon: 'scale', h: 'Missing a trade costs 0R. A fakeout costs 1R.', col: INFO }],
      beats: ['So, remember. Look for a close beyond the level, not just a wick, on volume at least one and a half times the recent average.', 'The retest is your entry, and the stop goes just past the level.', 'Missing a trade costs zero R. A fakeout costs one.'] },
  ],
});
