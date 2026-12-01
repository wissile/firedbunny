// Calls and puts (Options & the Wheel · lesson 1). Example from the lesson: DEMO $50, buy one $52 call (30 days) for $1.50
// = $150; breakeven $53.50 (53.50 ÷ 50 = +7%); at $56 the call is worth $4.00 = $400, profit $250; below $52 it expires
// worthless and the loss is the $150 premium.
VIDEO({
  id: 'l-options-101', label: 'Options & the Wheel · Lesson 1', url: 'firedbunny.com/lessons/calls-and-puts',
  endLine: 'Drag across the payoff chart in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 1', title: ['CALLS & ', 'PUTS'], size: 200,
      sub: 'A call bets on <span style="color:var(--up)">up</span>, a put bets on <span style="color:var(--down)">down</span>.<br>Buyers risk only the <span style="color:var(--gold)">premium</span>',
      beats: ['A call profits when the stock rises above the strike. A put profits when it falls below.', 'And the buyer of either one can lose only what they paid.'] },

    { id: 'contract', chap: 'The contract', type: 'cards', head: 'ONE CONTRACT, <span style="color:var(--gold)">THREE NUMBERS</span>',
      cards: [{ icon: 'target', h: 'Strike', p: 'The price the 100 shares change hands at if the option is used.', col: GOLD, at: [0, 3.2] },
        { icon: 'cal', h: 'Expiration', p: 'The last day it exists. Monthly options expire after the third Friday.', col: INFO, at: [0, 5.6] },
        { icon: 'coin', h: 'Premium', p: 'The price, quoted per share. A $1.50 quote costs $150 for one contract.', col: UP, at: [1, .2] }],
      beats: ['An option is a contract that gives you the right to buy or sell one hundred shares, at a set price called the strike, until a set date called the expiration.', 'You pay for that right. The price is the premium, quoted per share. So a one fifty quote costs one hundred fifty dollars for one contract. It is paid up front, and not refunded, whatever the stock does.'] },

    { id: 'callput', chap: 'Call or put', type: 'versus', kick: 'The right to buy, or the right to sell',
      left: { h: 'Call', icon: 'up', col: UP, at: 0, items: ['The right to buy 100 shares at the strike', 'Gains value as the stock climbs above it', 'Breakeven = strike + premium'] },
      right: { h: 'Put', icon: 'down', col: DN, at: 1, items: ['The right to sell 100 shares at the strike', 'Gains value as the stock drops below it', 'Breakeven = strike − premium'] },
      beats: ['A call is the right to buy. It gains value when the stock climbs above the strike. Its breakeven is the strike plus the premium.', 'A put is the right to sell. It gains value when the stock drops below the strike. Its breakeven is the strike minus the premium.'] },

    { id: 'sides', chap: 'Two sides', type: 'versus', kick: 'Every option has a buyer and a seller',
      left: { h: 'Buyer', icon: 'user', col: GOLD, at: 0, items: ['Pays the premium', 'Gets a right, not a duty', 'Most they can lose: the premium'] },
      right: { h: 'Seller', icon: 'scale', col: VIOLET, at: 1, items: ['Collects the premium', 'Takes on the obligation', 'Can lose far more than the premium'] },
      beats: ['Every option has two sides. The buyer pays the premium, and gets a right. The most a buyer can lose is that premium.', 'The seller collects the premium, and takes on the obligation if the buyer uses that right. The SEC warns that option sellers may carry an even higher level of risk, with some positions exposed to unlimited losses.'] },

    { id: 'example', chap: 'Example', type: 'payoff', kick: 'Example · buying a $52 call on DEMO for $1.50', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      f: (x) => (Math.max(x - 52, 0) - 1.5) * 100, x: [44, 60], y: [-300, 700], xt: [44, 48, 52, 56, 60], yt: [-200, 0, 200, 400, 600], at: [0, .3],
      marks: [{ x: 50, label: 'today $50', col: MUT, at: [0, 2.6], dy: -50 }, { x: 53.5, y: 0, label: 'breakeven $53.50', col: GOLD, at: [1, .6], dy: -50 }, { x: 56, label: '+$250 at $56', col: UP, at: [2, .6] }],
      zones: [{ x: 47, y: -230, label: 'below $52: lose the $150', col: DN, at: [3, 3.4] }],
      beats: ['Here is an example. DEMO trades at fifty dollars. You buy one fifty-two call that expires in thirty days, for one fifty. That costs one hundred fifty dollars.', 'Your breakeven at expiration is fifty-two plus one fifty: fifty-three fifty. The stock has to rise seven percent just to break even.', 'DEMO finishes at fifty-six. The call is worth four dollars, or four hundred for the contract. That is a two hundred fifty dollar profit.', 'Had DEMO finished below fifty-two, the call would have expired worthless, and you would have lost the one hundred fifty dollars. Never more.'] },

    { id: 'why', chap: 'Why people use them', type: 'cards', head: 'WHY PEOPLE <span style="color:var(--gold)">USE THEM</span>',
      cards: [{ icon: 'target', h: 'A bet with a fixed cost', p: 'Profit from a rise, risking only the premium.', col: UP, at: [0, .2] },
        { icon: 'shield', h: 'Insurance', p: 'A put on shares you own gains value if they fall.', col: INFO, at: [0, 3] },
        { icon: 'coin', h: 'Income', p: 'Sellers collect premium. The wheel strategy is built on it.', col: GOLD, at: [0, 5.4] }],
      beats: ['People buy calls for a bet with a fixed cost. They buy puts as insurance on shares they own. And sellers collect premium as income, which is what the wheel strategy is built on.', 'The fixed cost is also the catch. A bought option needs the stock to move far enough, and soon enough, to beat its premium.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'x', h: 'Forgetting the ×100', p: 'A $1.50 quote costs $150 per contract.', col: DN, at: 1 },
        { icon: 'rocket', h: 'Lottery tickets', p: 'Very cheap, far out-of-the-money options need a huge move.', col: DN, at: 2 },
        { icon: 'hourglass', h: 'Waiting for a miracle', p: 'Holding to the final day while time value melts away.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Forgetting the times one hundred. A one fifty quote costs one hundred fifty dollars per contract, not one fifty.', 'Buying very cheap, far out-of-the-money options that need a huge move to pay off.', 'And holding to the final day, hoping for a miracle, while the time value melts away.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">RIGHT</span>, NOT THE DUTY',
      items: [{ icon: 'up', h: 'Call: the right to buy. It profits when the stock rises.', col: UP },
        { icon: 'down', h: 'Put: the right to sell. It profits when the stock falls.', col: DN },
        { icon: 'shield', h: 'The most a buyer can lose is the premium paid', p: 'Breakeven = strike + premium for a call, strike − premium for a put.', col: GOLD }],
      beats: ['So, remember. A call is the right to buy. It profits when the stock rises.', 'A put is the right to sell. It profits when the stock falls.', 'And the most a buyer can lose is the premium paid. Know your breakeven before you enter.'] },
  ],
});
