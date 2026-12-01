// Support & resistance (Reading Charts · lesson 4). Example from the lesson: resistance $18.00 (three turns), break to
// $18.35 on strong volume, retest $18.05 holds with a close at $18.20; buy $18.20, stop $17.85, target $19.10:
// risk $0.35, reward $0.90, about 2.6R.
const SR = fromCloses([16.8, 17.3, 17.85, 17.6, 17.2, 17.0, 17.5, 17.9, 17.55, 17.3, 17.65, 17.92, 17.7, 17.8, 18.35, 18.5, 18.3, 18.12, 18.2, 18.45, 18.7], { open: 16.6, wick: .1, seed: 17, vols: [1, 1, 1.2, .9, .8, .8, 1, 1.1, .9, .8, 1, 1.1, .8, .9, 2.6, 1.6, .9, .7, 1, 1.2, 1.3] });
SR[2].h = 18.0; SR[7].h = 18.0; SR[11].h = 18.0; SR[17].l = 18.05; SR[17].c = 18.08; SR[18].o = 18.08; SR[18].l = 18.03;
VIDEO({
  id: 'l-support', label: 'Reading Charts · Lesson 4', url: 'firedbunny.com/lessons/support-and-resistance',
  endLine: 'Draw your own levels in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Reading Charts · lesson 4', title: ['SUPPORT & ', 'RESISTANCE'], size: 170,
      sub: 'Floors, ceilings,<br>and why they <span style="color:var(--gold)">swap roles</span>',
      beats: ['Some prices act like floors, and some act like ceilings.', 'Support is where buyers keep showing up. Resistance is where sellers do. And once broken, they often switch jobs.'] },

    { id: 'floors', chap: 'Floors and ceilings', type: 'chart', kick: 'Floor and ceiling',
      gen: { n: 36, wp: [[0, 50], [5, 54.6], [9, 50.4], [14, 54.7], [18, 50.3], [23, 54.5], [28, 50.5], [35, 53]], vol: .7, seed: 4, wick: .5 }, yr: [48.5, 56.5], ystep: 1, yfmt: (v) => '$' + v, reveal: { at: [0, .2], dur: 6 }, cw: 28,
      levels: [{ p: 50, label: 'SUPPORT · a floor', col: UP, at: [0, 2.4], below: true, lx: 1100 }, { p: 55, label: 'RESISTANCE · a ceiling', col: DN, at: [1, .4], lx: 1100 }],
      zones: [{ p0: 49.7, p1: 50.3, col: UP, op: .12, at: [0, 3] }, { p0: 54.7, p1: 55.3, col: DN, op: .12, at: [1, 1] }],
      beats: ['Support is a floor. Price falls to it, and bounces.', 'Resistance is a ceiling. Price rises to it, and gets pushed back down.', 'Draw levels where price turned more than once, and treat each one as a zone, not a single penny.'] },

    { id: 'wear', chap: 'Every touch counts', type: 'chart', kick: 'Each test uses up orders',
      gen: { n: 34, wp: [[0, 52], [4, 54.8], [7, 53], [11, 54.85], [14, 53.4], [18, 54.9], [21, 53.9], [25, 54.9], [28, 55.6], [33, 57]], vol: .55, seed: 8, wick: .45 }, yr: [50.5, 58], ystep: 1, yfmt: (v) => '$' + v, reveal: { at: [0, .2], dur: 7.5 }, cw: 28,
      levels: [{ p: 55, label: 'RESISTANCE', col: DN, at: [0, .6], lx: 140 }],
      marks: [{ i: 4, label: '1', col: GOLD, at: [0, 1.6] }, { i: 11, label: '2', col: GOLD, at: [0, 3.2] }, { i: 18, label: '3', col: GOLD, at: [0, 4.6] }, { i: 25, label: '4', col: GOLD, at: [0, 6.2] }, { i: 28, label: 'it breaks', col: UP, at: [1, 1.6], pos: 'below' }],
      beats: ['The more times a level holds, the more traders notice it.', 'But each touch also uses up some of the orders waiting there. That is why a level tested many times often breaks in the end.'] },

    { id: 'flip', chap: 'Role reversal', type: 'chart', kick: 'Old ceiling, new floor · DEMO, a made-up stock', note: 'Hypothetical example for illustration, not a recommendation.', volume: { at: 0 },
      candles: SR, yr: [16.4, 19.3], ystep: .5, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 6, from: 2 }, cw: 36, tradeW: 150, right: 1340,
      levels: [{ p: 18, label: 'RESISTANCE $18.00 · 3 turns', col: DN, at: [0, 2.4], lx: 140 }, { p: 19.1, label: 'NEXT SWING HIGH $19.10', col: UP, at: [3, 2.6], lx: 140 }],
      marks: [{ i: 2, label: '1', col: DN, at: [0, 3.2], until: 3 }, { i: 7, label: '2', col: DN, at: [0, 3.8], until: 3 }, { i: 11, label: '3', col: DN, at: [0, 4.4], until: 3 }, { i: 14, label: 'closes $18.35 on strong volume', col: UP, at: [1, .8], pos: 'above' }, { i: 18, label: 'retest $18.05 holds', col: GOLD, at: [2, 1.8], pos: 'below' }],
      trade: { i: 18, entry: 18.2, stop: 17.85, target: 19.1, at: [3, .3], stopAt: [3, 1.5], targetAt: [3, 2.6] },
      extra: (t, c) => { const k = pr(t, at(c, 4) + .2, .5); return `<g opacity="${k}" transform="translate(560,${548 + 12 * (1 - eo(k))})"><rect width="480" height="100" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">risk $0.35 · reward $0.90</text><text x="24" y="86" font-family="Bebas" font-size="42" fill="${GOLD}">≈ 2.6R</text></g>`; },
      beats: ['After a break, the old ceiling often becomes the new floor. Here is an example. DEMO turns down at eighteen dollars three times in two weeks. That is resistance.', 'On Tuesday it closes at eighteen thirty five, on strong volume, and breaks through.', 'On Wednesday it pulls back to eighteen oh five, and a fifteen minute candle closes at eighteen twenty. The old ceiling holds as a floor. That pullback is called a retest.', 'You buy at eighteen twenty, with a stop at seventeen eighty five, just under the zone. Your target is the next swing high, at nineteen ten.', 'You risk thirty five cents to make ninety, about two point six R.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'sliders', h: 'A line through every wiggle', p: 'A useful level has at least two clear turns.', col: DN, at: 1 },
        { icon: 'target', h: 'Stop exactly on the level', p: 'Normal noise will hit it. Put it just past the zone.', col: DN, at: 2 },
        { icon: 'hourglass', h: '"It will hold forever"', p: 'Every extra test uses up the buyers or sellers defending it.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Drawing a level through every wiggle. A useful level has at least two clear turns.', 'Placing the stop exactly on the level, where normal noise will hit it.', 'And assuming a level holds forever. Every extra test uses up the buyers or sellers defending it.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FLOORS <span style="color:var(--gold)">&</span> CEILINGS',
      items: [{ icon: 'layers', h: 'Support is a floor, resistance is a ceiling', col: GOLD },
        { icon: 'target', h: 'Draw levels where price turned more than once', p: 'And treat each one as a zone, not a single penny.', col: INFO },
        { icon: 'up', h: 'Broken resistance often becomes support on the retest' }],
      beats: ['So, remember. Support is a floor, and resistance is a ceiling.', 'Draw levels where price turned more than once, and treat each one as a zone, not a single penny.', 'And broken resistance often becomes support, on the retest.'] },
  ],
});
