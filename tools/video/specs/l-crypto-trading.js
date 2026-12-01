// How to trade crypto (Crypto & Blockchain · lesson 5). Restates the lesson (fees as of October 2026, as the lesson cites
// them). Example: $10,000 account, entry $80,000, stop 5% below. Checked: 1% = 100; 100 ÷ 5% = 2,000 = 0.025 BTC; 10× with a
// 5% stop: 10,000 × 5% = 500; liquidation 80,000 × 0.9 ÷ 0.995 = 72,362 ≈ 72,400; 43% ÷ √365 = 2.25%; 9.5 ÷ 2.25 ≈ 4;
// funding 0.01% × 10,000 = $1 × 21 = $21; short: 80,000 × 1.1 ÷ 1.005 = 87,562 ≈ 87,600.
VIDEO({
  id: 'l-crypto-trading', label: 'Crypto & Blockchain · Lesson 5', url: 'firedbunny.com/lessons/how-to-trade-crypto',
  endLine: 'Find your liquidation price with the calculator in the lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Crypto & Blockchain · lesson 5', title: ['HOW TO ', 'TRADE CRYPTO'], size: 200,
      sub: 'Know your <span style="color:var(--gold)">liquidation price</span><br>before you click',
      beats: ['Most crypto blowups come from leverage and size, not from picking the wrong coin.', 'Know your liquidation price before you click.'] },

    { id: 'ways', chap: 'Four ways in', type: 'cards', head: 'FOUR <span style="color:var(--gold)">WAYS IN</span>', perRow: 4, height: 420,
      cards: [{ icon: 'coin', h: 'Spot', p: 'The coins themselves, on a US exchange or broker.', col: UP, at: [0, .3] },
        { icon: 'candle', h: 'Spot ETFs', p: 'In a brokerage or IRA. IBIT: 0.25% a year.', col: INFO, at: [0, 2.6] },
        { icon: 'scale', h: 'CME futures', p: 'Regulated, cash-settled, margin. 24/7 since May 2026.', col: GOLD, at: [1, .3] },
        { icon: 'bolt', h: 'Perpetuals', p: 'No expiry, kept near spot by funding payments.', col: DN, at: [1, 3.4] }],
      beats: ['You can buy the coins themselves on a US exchange or broker, and usually move them to your own wallet. Or buy spot ETFs in a brokerage account or IRA, with no keys to lose, trading only in market hours.', 'Regulated CME futures are cash-settled and need margin. And perpetual futures have no expiry, kept near the spot price by funding payments. Offshore exchanges offer far higher leverage, but US residents are generally barred from them.'] },

    { id: 'costs', chap: 'Placing the trade', type: 'cards', head: 'COSTS <span style="color:var(--gold)">DIFFER A LOT</span>',
      cards: [{ icon: 'receipt', h: 'Pro screens', p: 'About 0.4% to 0.8% a side, at the first tiers.', col: INFO, at: [0, .3] },
        { icon: 'phone', h: '"Buy" buttons', p: 'Spreads on top: a round trip can cost 2% or more.', col: DN, at: [0, 3.4] },
        { icon: 'target', h: 'Limit orders', p: 'Especially at night and on weekends.', col: UP, at: [1, .3] }],
      beats: ['In October 2026, pro trading screens charged roughly point four to point eight percent per side at their first tiers. Simple buy buttons usually add a spread on top, so a round trip on a convenience app can cost two percent or more.', 'Use limit orders so you choose your price, especially at night and on weekends, when order books are thin.'] },

    { id: 'liq', lsize: 35, chap: 'Leverage and liquidation', type: 'formula', kick: 'With leverage, the exchange lends the rest', label: 'At 10×, a ~10% move against you ends the trade',
      formula: '10× LONG: LIQUIDATED ≈ 9.5% LOWER', fsize: 96,
      lines: [{ html: 'Isolated margin risks that trade · cross margin risks the whole account', at: [0, 4] }, { html: 'A 10× short at $80,000: liquidated near <b style="color:var(--down)">$87,600</b>', at: [1, .3] }],
      beats: ['With leverage, you put up margin and the exchange lends the rest. At ten times, a move of about ten percent against you wipes out the margin, and the exchange closes you a little before that, at the liquidation price.', 'Shorting works in reverse: a ten-times short at eighty thousand is liquidated near eighty-seven thousand six hundred. And in extreme moves, some exchanges close out winning traders to cover losses.'] },

    { id: 'funding', lsize: 38, chap: 'Funding', type: 'formula', kick: 'Perpetual futures charge or pay funding, usually every 8 hours', label: 'The standard rate, on the whole position',
      formula: '0.01% × 3 A DAY ≈ 11% A YEAR', fsize: 110,
      lines: [{ html: 'When positive, longs pay shorts · it climbs far higher in a frenzy', at: [0, 4] }],
      beats: ['When funding is positive, longs pay shorts. The standard rate is one hundredth of a percent every eight hours: about eleven percent a year on the whole position, not just your margin. Holding a perp for weeks can quietly cost more than the fee to trade it.'] },

    { id: 'size', chap: 'Example', type: 'formula', kick: 'Example · $10,000 account · entry $80,000 · stop 5% below', label: 'Size from the stop: 1% of the account',
      formula: '$100 ÷ 5% = $2,000', fsize: 130,
      lines: [{ html: '$2,000 is 0.025 bitcoin. <b style="color:var(--up)">No leverage needed.</b>', at: [0, 4] }, { html: 'A 10× trade, same stop: −$500, five times the plan', at: [1, .3] }],
      beats: ['The most you plan to lose is one percent of ten thousand: a hundred dollars. Your stop is five percent below entry, so the position is a hundred divided by five percent: two thousand dollars, which is point oh two five bitcoin. No leverage needed.', 'Compare a ten-times trade: a thousand of margin controls ten thousand of bitcoin. If the five percent stop fills, you lose five hundred, five times your plan.'] },

    { id: 'risk', chap: 'Example', type: 'cards', head: 'THE 10× TRADE, <span style="color:var(--down)">UP CLOSE</span>',
      cards: [{ icon: 'target', h: 'Liquidation ≈ $72,400', p: 'About 9.5% below entry, before fees.', col: DN, at: [0, 0.3] },
        { icon: 'clock', h: 'About 4 normal days', p: 'A normal day is ±2.3%. About a 1-in-10 chance in a week.', col: GOLD, at: [0, 3.6] },
        { icon: 'receipt', h: 'Funding ≈ $21', p: 'For one week, plus trading fees.', col: VIOLET, at: [3, 0.3] }],
      beats: ['Its liquidation price sits about nine and a half percent below entry, near seventy-two thousand four hundred.', 'With yearly volatility around forty-three percent, a normal day is about plus or minus two point three percent, so the cushion is only about four normal days.', 'A simple model gives roughly a one-in-ten chance of touching it within a week.', 'Hold it a week, and you pay about twenty-one dollars in funding, plus trading fees on the way in and out.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bolt', h: 'Leverage because it\'s there', p: 'Find the liquidation price first.', col: DN, at: 1 },
        { icon: 'flag', h: 'A stop past liquidation', p: 'The exchange closes you first.', col: DN, at: 2 },
        { icon: 'clock', h: 'Market orders at 3 a.m.', p: 'Thin books, bad fills.', col: DN, at: 3 },
        { icon: 'receipt', h: 'Uncounted funding', p: 'It adds up over weeks.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using leverage because the platform offers it, without looking up the liquidation price first.', 'Setting a stop beyond the liquidation price, so the exchange closes you before your stop can.', 'Using market orders at three in the morning on a Sunday, when thin order books mean a bad fill.', 'And holding perpetual futures for weeks without adding up the funding you pay.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SMALL SIZE, <span style="color:var(--gold)">NO LEVERAGE</span>',
      items: [{ icon: 'layers', h: 'Spot, ETFs, futures, perps: very different costs and risks', col: INFO },
        { icon: 'bolt', h: 'At 10×, about a 10% move against you ends the trade', col: DN },
        { icon: 'sliders', h: 'Size = account × 1% ÷ stop distance', col: GOLD },
        { icon: 'clock', h: 'Limit orders, count fees and funding. It never closes.', col: UP }],
      beats: ['So, remember. Spot, ETFs, regulated futures and perpetual futures all give exposure, with very different costs and risks.', 'Leverage turns normal swings into liquidations: at ten times, a move of about ten percent against you ends the trade.', 'Size from your stop: account times one percent, divided by stop distance. In crypto, that usually means a small position, and no leverage.', 'And use limit orders, count fees and funding, and remember the market never closes.'] },
  ],
});
