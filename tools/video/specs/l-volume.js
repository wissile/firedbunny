// Volume (Reading Charts · lesson 6). Example from the lesson: about 50,000 shares per 2-min bar around 10:00; break of
// $12.40 on 140,000 (140,000 ÷ 50,000 = 2.8×); then 90,000, 80,000, 75,000; pullback on 30,000.
const VK = fromCloses([12.1, 12.2, 12.15, 12.28, 12.33, 12.3, 12.36, 12.52, 12.6, 12.68, 12.75, 12.7, 12.66, 12.74, 12.82], { open: 12.05, wick: .03, seed: 41, vols: [50, 45, 40, 55, 50, 45, 52, 140, 90, 80, 75, 30, 28, 60, 65] });
VK[7].o = 12.36; VK[11].c = 12.7; VK[12].l = 12.6;
const VMAX = 140;
VIDEO({
  id: 'l-volume', label: 'Reading Charts · Lesson 6', url: 'firedbunny.com/lessons/volume',
  endLine: 'See healthy and tired moves side by side in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Reading Charts · lesson 6', title: ['VOL', 'UME'], size: 240,
      sub: 'The <span style="color:var(--gold)">fuel</span> behind every move',
      beats: ['Every move on a chart has a crowd behind it, or it doesn\'t.', 'Big moves on big volume tend to last. Moves on thin volume tend to fade.'] },

    { id: 'what', chap: 'What it counts', type: 'chart', kick: 'Volume: shares traded in each candle', volume: { at: [0, 1] },
      gen: { n: 30, wp: [[0, 40], [8, 41.5], [14, 41], [22, 43], [29, 43.6]], vol: .4, seed: 13, wick: .4 }, yr: [39, 44.5], ystep: 1, yfmt: (v) => '$' + v, reveal: { at: [0, .2], dur: 4 }, cw: 30,
      extra: (t, c, g) => tag(g.L + 140, g.B + 30, '← how many people took part', GOLD, { fs: 22, op: pr(t, at(c, 1) + .2, .5) }),
      beats: ['Volume is the number of shares traded during each candle.', 'It shows how many people took part in the move.'] },

    { id: 'relvol', chap: 'Relative volume', type: 'bars', kick: 'Relative volume: today vs normal for this time of day', max: 150, fmt: (v) => Math.round(v) + 'k',
      items: [{ label: 'Usual 10:00 bar', sub: 'about 50,000 shares', v: 50, col: '#3a4766', at: [1, .4] }, { label: 'Today\'s breakout bar', sub: '140,000 shares', v: 140, col: GOLD, at: [1, 2.6] }],
      notes: [{ html: '140,000 ÷ 50,000 = <b style="color:var(--gold)">2.8×</b> relative volume', at: [1, 5], top: 250 }, { html: '"In play" stocks often trade at <b style="color:var(--gold)">2× or more</b>', at: [1, 9], top: 300 }],
      beats: ['Relative volume compares today with normal. Two times means twice the usual activity, for this time of day.', 'For example, DEMO usually trades about fifty thousand shares per two minute bar around ten o\'clock. It breaks out on a bar of one hundred forty thousand. That is two point eight times normal. Stocks that are in play often trade at two times or more.'] },

    { id: 'healthy', chap: 'Healthy or tired', type: 'chart', kick: 'Example · DEMO breaks $12.40 (a made-up stock)', note: 'Hypothetical example for illustration, not a recommendation.', volume: { at: 0 },
      candles: VK.map((k) => ({ ...k, v: k.v / VMAX })), yr: [11.95, 12.95], ystep: .25, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 6, from: 4 }, cw: 50,
      levels: [{ p: 12.4, label: '$12.40', col: GOLD, at: [0, .6], lx: 140, below: true }],
      marks: [{ i: 7, label: '140,000 · 2.8×', col: UP, at: [0, 3.2], pos: 'above' }, { i: 9, label: '90k · 80k · 75k: all above average', col: UP, at: [1, .6], pos: 'above', al: 'l', dx: -30 }, { i: 11, label: 'pullback on only 30,000', col: INFO, at: [2, .6], pos: 'below' }],
      beats: ['It breaks above twelve forty, on that bar of one hundred forty thousand shares.', 'The next three bars push higher on ninety, eighty, and seventy five thousand shares, all above average.', 'Then a pullback comes on only thirty thousand shares, well below average. Sellers are not stepping in.', 'Heavy volume on the push, and light volume on the pullback, is what a healthy move looks like.'] },

    { id: 'tired', chap: 'Healthy or tired', type: 'versus', kick: 'In a trend, watch the volume',
      left: { h: 'Healthy', icon: 'up', col: UP, at: 0, items: ['Volume grows on up candles', 'Volume shrinks on pullbacks', 'More buyers keep joining'] },
      right: { h: 'Getting tired', icon: 'down', col: DN, at: 1, items: ['Price keeps rising…', '…while volume fades', 'Fewer buyers are joining'] },
      beats: ['In a healthy uptrend, volume grows on up candles, and shrinks on pullbacks.', 'If price keeps rising while volume fades, fewer buyers are joining, and the move is getting tired.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'clock', h: 'The wrong comparison', p: 'Compare with the same time of day. The open is always busy.', col: DN, at: 1 },
        { icon: 'bolt', h: '"Big volume is bullish"', p: 'Heavy volume on a red candle at resistance is selling.', col: DN, at: 2 },
        { icon: 'down', h: 'Ignoring a fading breakout', p: 'A break on fading volume deserves suspicion.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Comparing volume to the whole day, instead of the same time of day. The open is always busy.', 'Treating any big volume bar as bullish. Heavy volume on a red candle at resistance is selling.', 'And ignoring a breakout that happens on fading volume.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FOLLOW THE <span style="color:var(--gold)">FUEL</span>',
      items: [{ icon: 'bolt', h: 'Strong breakouts usually come with 1.5× to 3× normal volume', col: GOLD },
        { icon: 'up', h: 'Rising price on rising volume is healthy', p: 'Rising price on fading volume is weakening.', col: UP },
        { icon: 'hourglass', h: 'Quiet, low-volume pullbacks inside a trend are normal', col: INFO }],
      beats: ['So, remember. Strong breakouts usually come with one and a half to three times normal volume.', 'Rising price on rising volume is healthy. Rising price on fading volume is weakening.', 'And quiet, low-volume pullbacks inside a trend are normal.'] },
  ],
});
