// Delta & gamma (Options & the Wheel · lesson 4). Example from the lesson: DEMO $100, $100 call $4.00, delta 0.52, gamma 0.04
// (matches Black-Scholes at 30 days and 35% IV: $4.00, 0.520, 0.040); +$1 → about $4.52; delta → 0.56; +$1 → about $5.08;
// +$1.08 = $108 per contract = 27% of $400. Share-equivalents from the deep section: 2 × 0.30 × 100 = 60; −(−0.25) × 100 = 25.
const T30 = 30 / 365, T5 = 5 / 365, IVd = .35;
const D30 = (x) => bsDelta(x, 100, T30, IVd), D5 = (x) => bsDelta(x, 100, T5, IVd);
VIDEO({
  id: 'l-delta-gamma', label: 'Options & the Wheel · Lesson 4', url: 'firedbunny.com/lessons/delta-and-gamma',
  endLine: 'Slide the stock, days and volatility in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 4', title: ['DELTA & ', 'GAMMA'], size: 210,
      sub: 'How much an option moves for each <span style="color:var(--gold)">$1</span>,<br>and how fast that changes',
      beats: ['Delta tells you how much an option moves when the stock moves one dollar.', 'Gamma tells you how fast delta itself changes.'] },

    { id: 'delta', chap: 'Delta', type: 'line', kick: 'A $100 call\'s delta at every stock price · 30 days left',
      x: [80, 120], y: [0, 1], xt: [80, 90, 100, 110, 120], yt: [0, .25, .5, .75, 1], xfmt: (v) => '$' + v, yfmt: (v) => v.toFixed(2), xl: 'STOCK PRICE →', yl: 'CALL DELTA',
      series: [{ f: D30, col: GOLD, at: [0, .3], dur: 3 }],
      marks: [{ x: 100, label: 'at the money ≈ ' + D30(100).toFixed(2), col: GOLD, at: [0, 3], dy: -50 }, { x: 88, label: 'far out ≈ ' + D30(88).toFixed(2), col: MUT, at: [2, .4], dy: -50 }, { x: 113, label: 'deep in ≈ ' + D30(113).toFixed(2), col: UP, at: [2, 3.2], dy: 50 }],
      beats: ['Delta runs from zero to one for calls, and from zero to minus one for puts. A call with a delta of point five oh gains about fifty cents per share, or fifty dollars per contract, when the stock rises a dollar.', 'Traders also read delta as a rough chance the option finishes in the money. It is an estimate from a pricing model, not a promise.', 'Far out-of-the-money options have delta near zero, and barely react. Deep in-the-money options have delta near one, and move almost like the stock.'] },

    { id: 'gamma', chap: 'Gamma', type: 'line', kick: 'Same call, 30 days left vs 5 days left',
      x: [80, 120], y: [0, 1], xt: [80, 90, 100, 110, 120], yt: [0, .25, .5, .75, 1], xfmt: (v) => '$' + v, yfmt: (v) => v.toFixed(2), xl: 'STOCK PRICE →', yl: 'CALL DELTA',
      series: [{ f: D30, col: '#3a4766', at: 0, dur: .01, label: () => '30 days', ly: 30 }, { f: D5, col: FLAME, at: [0, 2.4], dur: 3, label: () => '5 days', ly: -30 }],
      marks: [{ s: 1, x: 100, label: 'steepest at the strike', col: FLAME, at: [1, .4], dx: 170, dy: 0 }],
      beats: ['Gamma is the speed of delta: how much delta changes for each dollar the stock moves. With five days left, delta jumps from near zero to near one, over a much smaller range.', 'Gamma is highest when the stock sits near the strike, close to expiration. That is when option prices swing the most.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · delta and gamma in action · DEMO is a made-up stock', label: 'DEMO $100 · $100 call $4.00 · delta 0.52 · gamma 0.04',
      formula: 'STOCK +$1, THEN +$1 AGAIN', fsize: 100,
      lines: [{ html: '+$1 → call ≈ $4.00 + $0.52 = <b style="color:var(--gold)">$4.52</b>  ($52 per contract)', at: [1, .3] }, { html: 'delta ≈ 0.52 + 0.04 = <b style="color:var(--gold)">0.56</b>', at: [2, .3] }, { html: '+$1 → call ≈ $4.52 + $0.56 = <b style="color:var(--gold)">$5.08</b>', at: [3, .3] }],
      big: { html: '+$108 · 27% ON $400', col: UP, at: 4 }, bsize: 92,
      beats: ['Here is an example. DEMO is at one hundred dollars. The one hundred call costs four dollars, with a delta of point five two, and a gamma of point oh four.', 'DEMO rises a dollar. The call gains about fifty-two cents, to about four fifty-two. That is fifty-two dollars per contract.', 'Gamma raises delta by about point oh four, so delta is now about point five six.', 'Another one dollar rise adds about fifty-six cents, taking the call to about five oh eight.', 'Two dollars in the stock added about a dollar eight to the option: one hundred eight dollars per contract, a twenty-seven percent gain on four hundred.'] },

    { id: 'shares', chap: 'Share-equivalents', type: 'formula', kick: 'How many shares a position acts like', label: 'Share-equivalents',
      formula: 'DELTA × 100 × CONTRACTS', fsize: 110,
      lines: [{ html: '2 calls × 0.30 × 100 → acts like about <b style="color:var(--gold)">60 shares</b>', at: [0, 3] }, { html: '1 short put at −0.25 → like owning about <b style="color:var(--gold)">25 shares</b>', at: [1, .3] }],
      beats: ['Multiply delta by one hundred and by the number of contracts, to see how many shares a position acts like. Two calls with a delta of point three oh act like about sixty shares.', 'A short put with a delta of minus point two five acts like owning about twenty-five shares, because it gains when the stock rises.'] },

    { id: 'sides', chap: 'Gamma for buyers and sellers', type: 'versus', kick: 'Gamma helps one side and hurts the other',
      left: { h: 'Bought options', icon: 'up', col: UP, at: 0, sub: 'positive gamma', items: ['Winning call: delta rises toward 1', 'Gains speed up', 'Losses slow down'] },
      right: { h: 'Sold options', icon: 'down', col: DN, at: 1, sub: 'negative gamma', items: ['Losses speed up as the stock moves against you', 'Near the strike in the final days', 'Positions can swing hard'] },
      beats: ['Bought options have positive gamma. A winning call\'s delta rises toward one, so gains speed up. A losing call\'s delta falls toward zero, so losses slow down.', 'Sold options have negative gamma, so the opposite happens: losses speed up as the stock moves against the seller. That is why short options near the strike, in their final days, can swing hard.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'sliders', h: 'A fixed delta', p: 'It changes as the stock moves. Gamma speeds it up or slows it down.', col: DN, at: 1 },
        { icon: 'percent', h: 'An exact probability', p: 'Delta is only a rough guide from a pricing model.', col: DN, at: 2 },
        { icon: 'bolt', h: 'Ignoring short-dated gamma', p: 'At-the-money options near expiry swing fast.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Forgetting that delta changes as the stock moves. Gamma makes it speed up, or slow down.', 'Treating delta as an exact probability. It is only a rough guide, from a pricing model.', 'And buying short-dated, at-the-money options without respecting how fast gamma makes them swing.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SPEED <span style="color:var(--gold)">& ACCELERATION</span>',
      items: [{ icon: 'coin', h: 'Delta ≈ dollars the option moves per $1 in the stock, per share', p: 'Multiply by 100 for one contract.', col: GOLD },
        { icon: 'percent', h: 'Delta 0.30 ≈ roughly a 30% chance of finishing in the money', col: INFO },
        { icon: 'bolt', h: 'Gamma peaks at the strike and near expiration', col: FLAME }],
      beats: ['So, remember. Delta is roughly the dollars an option moves for each dollar in the stock, per share. Multiply by one hundred for one contract.', 'A delta of point three oh is roughly a thirty percent chance of finishing in the money.', 'And gamma peaks at the strike, near expiration.'] },
  ],
});
