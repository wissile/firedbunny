// PDH, PDL, PMH, PML (Reading Charts · lesson 3). Example from the lesson: PDH $26.40, PDL $24.90, PML $25.40,
// PMH $25.95; break and retest, buy $26.00, stop $25.75, target $26.40: risk $0.25, reward $0.40, 1.6R.
const YEST = fromCloses([25.3, 25.7, 26.1, 26.25, 25.9, 25.6, 25.2, 25.0, 25.35, 25.6, 25.45, 25.2, 25.5], { open: 25.1, wick: .1, seed: 3 });
YEST[3].h = 26.4; YEST[7].l = 24.9;
const PRE = fromCloses([25.55, 25.7, 25.6, 25.85, 25.75, 25.5, 25.62, 25.8, 25.88, 25.8], { open: 25.5, wick: .06, seed: 9 });
PRE[3].h = 25.95; PRE[5].l = 25.4; PRE.forEach((k) => (k.v = .35));
const MORN = YEST.concat(PRE);
const OPEN = fromCloses([25.85, 25.78, 25.9, 26.02, 26.05, 25.99, 26.1, 26.22, 26.3, 26.38], { open: 25.8, wick: .05, seed: 13, vols: [1.4, 1, 1.1, 2.2, 1.3, .8, 1.2, 1.4, 1.3, 1.2] });
OPEN[4].l = 25.96; OPEN[5].l = 25.96; OPEN[3].h = 26.06;
const PLAN = PRE.concat(OPEN);
const lvls = (a, mx = 1180) => [{ p: 26.4, label: 'PDH $26.40', col: UP, at: a[0], lx: 140 }, { p: 24.9, label: 'PDL $24.90', col: DN, at: a[1], lx: 140, below: true }, { p: 25.95, label: 'PMH $25.95', col: GOLD, at: a[2], lx: mx }, { p: 25.4, label: 'PML $25.40', col: INFO, at: a[3], lx: mx, below: true }];
VIDEO({
  id: 'l-levels', label: 'Reading Charts · Lesson 3', url: 'firedbunny.com/lessons/pdh-pdl-pmh-pml',
  endLine: 'Practise marking the four levels in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Reading Charts · lesson 3', title: ['PDH, PDL, ', 'PMH, PML'], size: 170,
      sub: 'Four prices to mark<br>before the <span style="color:var(--gold)">opening bell</span>',
      beats: ['Four prices tend to matter every trading morning.', 'Yesterday\'s high and low, and this morning\'s premarket high and low. They are where price most often reacts.'] },

    { id: 'mark', chap: 'The four levels', type: 'chart', kick: 'Yesterday, then this morning\'s premarket',
      candles: MORN, yr: [24.7, 26.6], ystep: .5, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 4.5 }, cw: 40,
      levels: lvls([[0, 4], [0, 5.2], [1, 4.2], [1, 5.2]]),
      extra: (t, c, g) => { const k = pr(t, at(c, 1) + .2, .6); const x0 = g.X(13) - g.sp / 2; return `<g opacity="${k}"><rect x="${x0}" y="${g.Tp - 10}" width="${g.R - x0}" height="${g.B - g.Tp + 20}" fill="${INFO}" fill-opacity=".07"/><text x="${x0 + 14}" y="${g.B + 36}" font-size="22" fill="${INFO}" font-weight="600" letter-spacing="2">PREMARKET · BEFORE 9:30 ET</text></g><text x="${g.L}" y="${g.B + 36}" font-size="22" fill="${MUT}" font-weight="600" letter-spacing="2" opacity="${pr(t, .3, .5)}">YESTERDAY · 9:30–4:00 ET</text>`; },
      beats: ['PDH and PDL are the previous day\'s high, and low.', 'PMH and PML are the high and low of the premarket: the trading before the nine thirty open, Eastern time.'] },

    { id: 'why', chap: 'Why they matter', type: 'cards', head: 'WHERE ORDERS <span style="color:var(--gold)">PILE UP</span>',
      cards: [{ icon: 'hourglass', h: 'Price stalls', p: 'Buyers and sellers meet at the level and price pauses.', col: GOLD, at: [1, 1.2] },
        { icon: 'up', h: 'Price bounces', p: 'Waiting orders push it back the way it came.', col: UP, at: [1, 2.2] },
        { icon: 'rocket', h: 'Price speeds up', p: 'Once through, stops and new orders add fuel.', col: INFO, at: [1, 3.2] }],
      beats: ['Thousands of traders watch these same prices, so orders pile up there.', 'That is why price often stalls, bounces, or speeds up when it reaches one.'] },

    { id: 'setup', chap: 'Setup and trap', type: 'chart', kick: 'The common setup, and the common trap', volume: { at: 0 },
      candles: fromCloses([25.7, 25.8, 25.88, 25.92, 26.08, 26.15, 26.05, 26.0, 26.12, 26.25, 26.32], { open: 25.65, wick: .04, seed: 21, vols: [.8, .7, .8, .9, 2.4, 1.6, .7, .6, 1.2, 1.3, 1.1] }), yr: [25.55, 26.45], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, 4], dur: 5 }, cw: 46, right: 900, axisX: 1000,
      levels: [{ p: 25.95, label: 'PMH', col: GOLD, at: [0, 2], lx: 130 }],
      zones: [{ p0: 25.92, p1: 25.98, col: GOLD, op: .15, at: [0, 2.6], label: '' }],
      marks: [{ i: 4, label: 'break on strong volume', col: UP, at: [1, 1.5], pos: 'above' }, { i: 7, label: 'retest holds', col: GOLD, at: [1, 4.5], pos: 'below' }],
      extra: (t, c) => { const k = pr(t, at(c, 2) + .2, .6); if (k <= 0) return ''; const Y = (v) => 760 - (v - 25.55) / .9 * 530; const T = fromCloses([25.8, 25.88, 26.02, 25.9, 25.78, 25.7], { open: 25.75, wick: .04, seed: 31 }); T[2].h = 26.06;
        let s = `<g opacity="${k}"><rect x="1080" y="220" width="620" height="580" rx="22" fill="#131b2c" stroke="${DN}" stroke-opacity=".6"/><text x="1110" y="270" font-size="30" font-weight="700" fill="${DN}">The trap: a poke that fails</text><line x1="1100" x2="1680" y1="${Y(25.95)}" y2="${Y(25.95)}" stroke="${GOLD}" stroke-width="3" stroke-dasharray="12 9"/>`;
        T.forEach((kk, i) => { const kk2 = pr(t, at(c, 2) + .6 + i * .35, .3); if (kk2 > 0) s += cndl(1170 + i * 90, 46, kk, Y, { op: kk2 }); });
        return s + tag(1350, Y(26.06) - 40, 'pokes above, falls back', DN, { al: 'c', fs: 22, op: pr(t, at(c, 2) + 2.6, .4) }) + '</g>'; },
      beats: ['Mark all four every morning before the open, and treat each one as a zone a few cents wide, not one exact penny.', 'A break above the premarket high on strong volume, followed by a retest that holds, is one of the most common day-trading setups.', 'A quick poke above it that fails is one of the most common traps.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · planning DEMO\'s morning', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      candles: PLAN, yr: [24.75, 26.55], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [4, .2], dur: 4, from: 10 }, cw: 40, tradeW: 160, right: 1300,
      levels: lvls([[0, 4.5], [0, 7], [1, 2], [1, 4]], 640),
      marks: [{ i: 13, label: 'closes $26.02', col: UP, at: [4, 2.4], pos: 'above' }, { i: 15, label: 'retest $25.96 holds', col: GOLD, at: [4, 4.6], pos: 'below' }],
      trade: { i: 15, entry: 26.0, stop: 25.75, target: 26.4, at: [4, 7] },
      extra: (t, c) => { const card = (x, k, h, p, col) => `<g opacity="${k}" transform="translate(${x + 30 * (1 - eo(k))},290)"><rect width="560" height="100" rx="18" fill="#161f31" stroke="${col}" stroke-opacity=".7"/><text x="24" y="42" font-size="24" font-weight="700" fill="${col}">${h}</text><text x="24" y="80" font-size="22" fill="${TXT}">${p}</text></g>`;
        const out = 1 - pr(t, at(c, 4), .5); let s = card(300, pr(t, at(c, 2) + .2, .5) * out, 'Plan A · close above $25.95, retest holds', 'buy · stop $25.75 · target $26.40', UP) + card(880, pr(t, at(c, 3) + .2, .5) * out, 'Plan B · price loses $25.40', 'stand aside, or a short toward $24.90', DN);
        const kr = pr(t, at(c, 5) + .2, .5); s += `<g opacity="${kr}" transform="translate(300,285)"><rect width="520" height="110" rx="18" fill="#161f31" stroke="${LINE}"/><text x="26" y="48" font-family="Mono" font-size="26" fill="${TXT}">risk $0.25 · reward $0.40</text><text x="26" y="94" font-family="Bebas" font-size="46" fill="${GOLD}">= 1.6R</text></g>`; return s; },
      beats: ['Here is an example. It is nine fifteen, and you are marking DEMO before the open. Yesterday\'s high was twenty-six forty, and yesterday\'s low was twenty-four ninety.', 'Premarket traded between twenty-five forty and twenty-five ninety-five. Price is now twenty-five eighty.', 'Plan A: if price closes above twenty-five ninety-five and a retest holds, buy, with a stop at twenty-five seventy-five, and a target at twenty-six forty.', 'Plan B: if price loses twenty-five forty, stand aside, or look for a short toward twenty-four ninety.', 'At nine forty-eight, a candle closes at twenty-six oh two. The retest dips to twenty-five ninety-six and holds, and you buy at twenty-six.', 'You risk twenty-five cents to make forty, a one point six R trade, framed entirely by levels you marked before the bell.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Marking after the open', p: 'Then you are reacting, not planning.', col: DN, at: 1 },
        { icon: 'target', h: 'One exact penny', p: 'Price often overshoots a level by a few cents before it reacts.', col: DN, at: 2 },
        { icon: 'up', h: 'Buying the first touch', p: 'Wait for a close above the level, then a retest.', col: DN, at: 3 },
        { icon: 'eye', h: 'Premarket data off', p: 'PMH and PML only show with extended hours turned on.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Marking levels after the open, when price is already moving, and you are reacting instead of planning.', 'Treating a level as one exact penny. Price often overshoots by a few cents before it reacts.', 'Buying the first touch of a level from below, instead of waiting for a close above it, and a retest.', 'And forgetting that PMH and PML only show when extended-hours data is turned on in your charting app.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FOUR LEVELS, <span style="color:var(--gold)">EVERY MORNING</span>',
      items: [{ icon: 'cal', h: 'Mark PDH, PDL, PMH and PML before 9:30 a.m. ET', col: GOLD },
        { icon: 'layers', h: 'Treat levels as zones a few cents wide', p: 'A clean break plus a retest is stronger than a first touch.', col: INFO },
        { icon: 'target', h: 'The nearest level above and below frame your target and stop' }],
      beats: ['So, remember. Mark PDH, PDL, PMH and PML before nine thirty, Eastern time.', 'Treat each level as a zone a few cents wide. A clean break plus a retest is stronger than a first touch.', 'And the nearest level above and below frame your target, and your stop.'] },
  ],
});
