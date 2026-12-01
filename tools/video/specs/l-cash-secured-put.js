// Cash-secured puts (Options & the Wheel · lesson 9). Example from the lesson: DEMO $60, set aside $5,750, sell one $57.50 put
// (30 days) for $0.95 = $95; above $57.50 keep $95 = 1.65% on the cash; at $56 assigned, real cost $56.55; at $48 shares worth
// $4,800 against $5,655 net = −$855. $56.55 is 5.75% below $60. Deep section: ×12 ≈ 20% "annualized"; 4% on $5,750 ≈ $19 a
// month; Schwab's close-early example: sold for $2.00, bought back at $0.50 = $150.
VIDEO({
  id: 'l-cash-secured-put', label: 'Options & the Wheel · Lesson 9', url: 'firedbunny.com/lessons/cash-secured-puts',
  endLine: 'Move the strike yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 9', title: ['CASH-SECURED ', 'PUTS'], size: 180,
      sub: 'Get paid now for agreeing to buy<br>a stock you want at a <span style="color:var(--gold)">lower price</span>',
      beats: ['A cash-secured put is like a limit order to buy a stock.', 'Except it pays you while you wait.'] },

    { id: 'what', lsize: 38, chap: 'The trade', type: 'formula', kick: 'Selling a put, with the cash set aside', label: 'Cash-secured',
      formula: 'KEEP STRIKE × 100 IN CASH', fsize: 110,
      lines: [{ html: 'The buyer pays you a <b style="color:var(--gold)">premium</b> for the right to sell you 100 shares', at: [0, 1.2] }, { html: 'Keep the full cost of those shares in cash: <b style="color:var(--up)">cash-secured</b>', at: [0, 5] }, { html: 'A $50 put → set aside at least <b style="color:var(--gold)">$5,000</b>', at: [1, .3] }],
      beats: ['When you sell a put, the buyer pays you a premium, for the right to sell you one hundred shares at the strike price until expiration. If you keep the full cost of those shares in cash, the put is cash-secured.', 'So a fifty dollar put means setting aside at least five thousand dollars.'] },

    { id: 'outcomes', chap: 'Two outcomes', type: 'versus', kick: 'At expiration',
      left: { h: 'Above the strike', icon: 'check', col: UP, at: 0, items: ['The put expires worthless', 'You keep the premium: the most you can make', 'No further obligation'] },
      right: { h: 'Below the strike', icon: 'pie', col: GOLD, at: 1, items: ['You are most likely assigned', 'You buy 100 shares at the strike', 'Real cost = strike − premium'] },
      beats: ['If the stock stays above the strike, the put expires worthless. You keep the premium, which is the most you can make, and you have no further obligation.', 'If the stock is below the strike at expiration, you will most likely be assigned, and buy the shares at the strike. Your real cost is the strike minus the premium, which is also your breakeven.'] },

    { id: 'example', chap: 'Example', type: 'payoff', kick: 'Example · selling a $57.50 put on DEMO for $0.95', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      f: (x) => (.95 - Math.max(57.5 - x, 0)) * 100, x: [46, 64], y: [-1100, 300], xt: [46, 50, 54, 58, 62], yt: [-1000, -800, -600, -400, -200, 0, 200], at: [0, .3],
      marks: [{ x: 60, label: 'today $60', col: MUT, at: [0, 4], dy: -50 }, { x: 62.5, label: 'keep $95 · 1.65%', col: UP, at: [1, .4], dy: -50 }, { x: 56.55, y: 0, label: 'cost if assigned $56.55', col: GOLD, at: [2, 3], dy: 50, al: 'r', dx: -10 }, { x: 48, label: '−$855 at $48', col: DN, at: [3, .6], dy: -50 }],
      beats: ['Here is an example. DEMO trades at sixty dollars. You set aside five thousand seven hundred fifty dollars, and sell one fifty-seven fifty put expiring in thirty days, for ninety-five cents, collecting ninety-five dollars.', 'If DEMO stays above fifty-seven fifty, the put expires. You keep ninety-five dollars: one point six five percent on the cash, in thirty days.', 'If DEMO ends at fifty-six, you buy one hundred shares at fifty-seven fifty. Your real cost is fifty-seven fifty minus ninety-five cents: fifty-six fifty-five a share.', 'If DEMO falls to forty-eight, you still pay fifty-seven fifty. You own shares worth four thousand eight hundred, that cost you five thousand six hundred fifty-five net: down eight hundred fifty-five dollars.', 'You were paid ninety-five dollars to wait for a price five point seven five percent below today. Below fifty-six fifty-five, the risk is the same as owning the stock.'] },

    { id: 'returns', lsize: 38, chap: 'Returns on the cash', type: 'formula', kick: 'Measure the return on the cash you set aside', label: 'Honest returns',
      formula: '$0.95 ÷ $57.50 = 1.65%', fsize: 110,
      lines: [{ html: '× 12 = "20% a year" <span style="color:var(--down)">assumes no assignment, ever</span>', at: [0, 3.4] }, { html: 'The cash can wait in T-bills: at 4%, about <b style="color:var(--gold)">$19</b> a month on $5,750', at: [1, .3] }],
      beats: ['Measure the return on the cash you set aside. Ninety-five cents on a fifty-seven fifty strike is one point six five percent for thirty days. Annualizing that to twenty percent assumes you could repeat it twelve times with no assignment, which rarely happens.', 'The cash itself can usually sit in a money market fund or T-bills while it waits. At four percent, that adds about nineteen dollars a month.'] },

    { id: 'fit', chap: 'When it fits', type: 'cards', head: 'A WAY TO <span style="color:var(--gold)">BUY STOCK</span>',
      cards: [{ icon: 'heart', h: 'A stock you\'d be glad to own', p: 'At the strike. The premium brings your cost under it.', col: UP, at: [1, .3] },
        { icon: 'warn', h: 'A crash still hurts', p: 'Assigned after a crash, you own shares worth less than you paid.', col: DN, at: [1, 4] },
        { icon: 'clock', h: 'You can close early', p: 'Sold for $2.00, bought back at $0.50: $150 locked in.', col: INFO, at: [2, .3] }],
      beats: ['The Options Industry Council calls the cash-secured put primarily a stock acquisition strategy for a price-sensitive investor.', 'It suits a stock you would be glad to own at the strike. Being assigned a little below the strike is usually fine, because the premium brings your cost under it.', 'And you can buy the put back before expiration. In Schwab\'s example, a put sold for two dollars falls to fifty cents, and buying it back locks in one hundred fifty dollars. But buying back an in-the-money put usually means taking a loss.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'coin', h: 'Just for the premium', p: 'On a stock you would not want to own.', col: DN, at: 1 },
        { icon: 'layers', h: 'More than your cash covers', p: 'Then it is no longer cash-secured.', col: DN, at: 2 },
        { icon: 'percent', h: 'The annualized number', p: 'As if every month will repeat.', col: DN, at: 3 },
        { icon: 'cal', h: 'Right before earnings', p: 'A gap can blow through the strike.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Selling puts on a stock you would not want to own, just for the premium.', 'Selling more contracts than your cash covers. That is no longer cash-secured.', 'Quoting the annualized return, as if every month will repeat.', 'And selling puts right before earnings, without accepting that a gap can blow through the strike.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PAID <span style="color:var(--gold)">TO WAIT</span>',
      items: [{ icon: 'cash', h: 'Keep strike × 100 in cash for each put', p: 'The most you can make is the premium.', col: GOLD },
        { icon: 'target', h: 'Breakeven and cost if assigned = strike − premium', col: INFO },
        { icon: 'heart', h: 'Only on stocks you would be glad to own at the strike', p: 'The downside is the stock\'s, from a lower starting price.', col: UP }],
      beats: ['So, remember. Keep the strike times one hundred in cash for each put you sell. The most you can make is the premium.', 'Your breakeven, and your cost if assigned, is the strike minus the premium.', 'And sell puts only on stocks you would be glad to own at the strike. The downside is the stock\'s, from a lower starting price.'] },
  ],
});
