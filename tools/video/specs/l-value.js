// Value investing (Trading Styles · lesson 3). Body: $4 EPS × fair P/E 15 = $60; margin of safety often 20–40%. Example:
// DEMO Foods (made up) EPS $3.00, similar steady companies around 16× → $48; price after a sell-off $36; margin of safety
// (48 − 36) ÷ 48 = 25%; wanting 30% → buy price $48 × 0.70 = $33.60, a limit order there; no buy at $36.
// The price-around-value chart is an illustration of the idea, not data.
const VV = (x) => 40 + x * .4, VP = (x) => VV(x) + 9 * Math.sin(x / 3.2) + 3.5 * Math.sin(x / 1.3 + 1);
VIDEO({
  id: 'l-value', label: 'Trading Styles · Lesson 3', url: 'firedbunny.com/lessons/value-investing',
  endLine: 'Estimate a value yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading Styles · lesson 3', title: ['VALUE ', 'INVESTING'], size: 200,
      sub: 'Estimate what a business is worth,<br>and <span style="color:var(--gold)">buy it for less</span>',
      beats: ['Price is what you pay. Value is what the business is worth.', 'Value investors buy with a cushion between the two.'] },

    { id: 'estimate', chap: 'A first estimate', type: 'formula', kick: 'A rough first estimate of value', label: 'Value',
      formula: 'EPS × FAIR P/E', fsize: 140,
      lines: [{ html: '$4 a share × a fair multiple of 15 = about <b style="color:var(--gold)">$60</b> a share', at: [0, 3] }],
      beats: ['A simple first estimate of value is earnings per share, times a fair price-to-earnings ratio. A company earning four dollars a share, at a fair multiple of fifteen, is worth about sixty dollars a share.'] },

    { id: 'swings', chap: 'Price swings around value', type: 'line', kick: 'Fear and greed swing the price around the value · an illustration',
      x: [0, 30], y: [20, 70], xt: [0, 6, 12, 18, 24, 30], yt: [20, 40, 60], xfmt: (v) => 'year ' + Math.round(v / 6), yfmt: (v) => '$' + v, xl: 'TIME →',
      series: [{ f: VV, col: INFO, w: 4, dash: true, at: [0, .3], dur: 2, label: () => 'value' }, { f: VP, col: GOLD, at: [0, 1.6], dur: 5, label: () => 'price', ly: 30 }],
      marks: [{ s: 1, x: 14.6, label: 'fear: price well below value', col: UP, at: [1, .6], dy: 50 }, { s: 1, x: 4.7, label: 'greed', col: DN, at: [1, 3], dy: -46 }],
      beats: ['Prices swing around value for years, because of fear and greed.', 'Value investors use those swings, buying when others are scared, and holding while the price catches up.'] },

    { id: 'mos', chap: 'Margin of safety', type: 'formula', kick: 'Your estimate will be off by some amount', label: 'Margin of safety',
      formula: '(VALUE − PRICE) ÷ VALUE', fsize: 120,
      lines: [{ html: 'Only buy well below your estimate, often <b style="color:var(--gold)">20–40%</b> below', at: [0, 3] }, { html: 'Less sure? Ask for a <b style="color:var(--gold)">bigger cushion</b>', at: [1, .3] }],
      beats: ['Your estimate will be off by some amount. A margin of safety protects you: only buy when the price is well below your estimate, often twenty to forty percent below.', 'And ask for a bigger cushion when you are less sure.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · valuing DEMO Foods, a made-up company', max: 75, fmt: (v) => '$' + v.toFixed(2),
      items: [{ label: 'Value', sub: '$3.00 EPS × 16', v: 48, col: INFO, at: [1, .3] }, { label: 'Price now', sub: 'after a sell-off', v: 36, col: GOLD, at: [2, .3] }, { label: 'Your buy price', sub: '30% below $48', v: 33.6, col: UP, at: [4, .3] }],
      notes: [{ html: 'Margin of safety now: ($48 − $36) ÷ $48 = <b style="color:var(--gold)">25%</b>', at: [3, .3], until: [4, 0], top: 250 }, { html: 'No buy at $36. A limit order waits at <b style="color:var(--up)">$33.60</b>', at: [4, 3.2], top: 250 }],
      beats: ['Here is an example. DEMO Foods earns three dollars a share, and has grown slowly and steadily for years.', 'Similar steady companies trade around sixteen times earnings. So a rough value is three times sixteen: forty-eight dollars.', 'After a market sell-off, the stock trades at thirty-six.', 'The margin of safety is forty-eight minus thirty-six, divided by forty-eight: twenty-five percent.', 'But you are not sure about the estimate, so you want thirty percent. Your buy price is forty-eight times point seven: thirty-three sixty. You place a limit order there, and wait, or for new facts that change your estimate.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'Cheap without asking why', p: 'Some low P/E stocks are shrinking businesses.', col: DN, at: 1 },
        { icon: 'rocket', h: 'The wrong P/E', p: 'A fast-growth multiple for a slow, steady business.', col: DN, at: 2 },
        { icon: 'target', h: 'An exact value', p: 'It is a range. That is why you want a cushion.', col: DN, at: 3 },
        { icon: 'hourglass', h: 'Selling after months', p: 'Value plays usually take years.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Buying a low P/E stock without asking why it is cheap. Some are cheap because the business is shrinking.', 'Using a fair P/E from a fast-growing sector for a slow, steady business.', 'Treating the value estimate as exact. It is a range, which is why you want a margin of safety.', 'And selling after a few months because the price has not moved. Value plays usually take years.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PRICE VS <span style="color:var(--gold)">VALUE</span>',
      items: [{ icon: 'scale', h: 'Value ≈ EPS × fair P/E, as a rough first estimate', col: INFO },
        { icon: 'shield', h: 'Margin of safety = (value − price) ÷ value', p: 'Ask for a bigger cushion when you are less sure.', col: GOLD },
        { icon: 'cal', h: 'Expect to hold for years', col: UP }],
      beats: ['So, remember. Value is roughly earnings per share times a fair P/E, as a first estimate.', 'The margin of safety is value minus price, divided by value. Ask for a bigger cushion when you are less sure.', 'And expect to hold for years.'] },
  ],
});
