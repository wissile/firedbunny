// Gold and silver (Oil, Metals & Geopolitics · lesson 2). Restates the lesson (prices as of October 21, 2026, as the lesson
// cites them). Example: $10,000 in IAU vs a 0.03% index fund, both +60% over 5 years, 24% bracket. Checked: 16,000 × 0.9975^5 =
// 15,801; 16,000 × 0.9997^5 = 15,976; 5,801 × 24% = 1,392; 5,976 × 15% = 896; 15,801 − 1,392 = 14,409; 15,976 − 896 = 15,080;
// 15,080 − 14,409 = 671; 4,141 ÷ 58 ≈ 71.
VIDEO({
  id: 'l-gold-silver', label: 'Oil, Metals & Geopolitics · Lesson 2', url: 'firedbunny.com/lessons/gold-and-silver',
  endLine: 'Compare the after-tax math in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Oil, Metals & Geopolitics · lesson 2', title: ['GOLD AND ', 'SILVER'], size: 220,
      sub: 'Money that pays <span style="color:var(--gold)">no interest</span>',
      beats: ['Gold is money that pays no interest. It shines when real yields fall, the dollar weakens, or fear rises.', 'Silver adds a factory job on top.'] },

    { id: 'drivers', chap: 'What drives gold', type: 'cards', head: 'WHAT <span style="color:var(--gold)">DRIVES GOLD</span>', perRow: 4, height: 420,
      cards: [{ icon: 'percent', h: 'Real yields', p: 'Lower after-inflation yields make holding it cheaper.', col: GOLD, at: [0, 3] },
        { icon: 'cash', h: 'The dollar', p: 'Priced in dollars: a weaker dollar lifts it.', col: INFO, at: [1, .3] },
        { icon: 'warn', h: 'Fear', p: 'Wars, bank failures, crashes.', col: DN, at: [1, 2.6] },
        { icon: 'bank', h: 'Central banks', p: '1,000+ tonnes a year in 2022–24.', col: VIOLET, at: [1, 4.4] }],
      beats: ['Gold pays no interest or dividend. People hold it because it is scarce, lasts forever, and has been treated as money for thousands of years. When bonds pay less after inflation, the cost of holding a metal that pays nothing falls, and gold tends to rise.', 'A weaker dollar usually lifts it. Fear sends buyers to safe havens. And central banks bought more than a thousand tonnes a year from 2022 to 2024.'] },

    { id: 'prices', chap: 'Where prices are', type: 'bars', kick: 'Dollars an ounce · record vs October 21, 2026', max: 7000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Gold record', sub: 'January 2026', v: 5600, col: '#56627e', at: [0, 0.4] }, { label: 'Gold now', sub: 'about a quarter lower', v: 4141, col: GOLD, at: [0, 3] }],
      notes: [{ html: 'Silver: record ≈ $121.60 (Jan 29, 2026) · ≈ $58 in October · −14% in a month', at: [2, 0.3], top: 250 }],
      beats: ['Gold first topped four thousand dollars an ounce in October 2025, and set a record of roughly fifty-six hundred in January 2026.', 'By late October it was about forty-one hundred, around a quarter below the high, as rising yields and bets on rate hikes pulled it down.', 'Silver set a record of about one twenty-one sixty, and was about fifty-eight dollars in October. Much of it goes into electronics and solar panels, so it swings harder than gold in both directions: it fell about fourteen percent in a single month.'] },

    { id: 'ratio', chap: 'The gold-silver ratio', type: 'formula', kick: 'How many ounces of silver one ounce of gold buys', label: 'October 2026',
      formula: '$4,141 ÷ $58 ≈ 71', fsize: 140,
      lines: [{ html: 'Record ≈ 124 (March 2020) · ≈ 45 at the January 2026 peaks', at: [0, 4] }, { html: 'A comparison, <b style="color:var(--gold)">not a timing tool</b>', at: [1, .3] }],
      beats: ['Divide the gold price by the silver price, and you see how many ounces of silver one ounce of gold buys: about seventy-one in October 2026. It hit a modern record of about one twenty-four in 2020, and dropped to about forty-five at the January 2026 peaks.', 'A high ratio means silver is cheap relative to gold. But it is a comparison, not a timing tool, and it can stay stretched for years.'] },

    { id: 'own', chap: 'Ways to own it', type: 'cards', head: 'WAYS TO <span style="color:var(--gold)">OWN IT</span>', perRow: 4, height: 400,
      cards: [{ icon: 'coin', h: 'Coins and bars', p: 'Dealer markups, storage, insurance.', col: GOLD, at: [0, .3] },
        { icon: 'lock', h: 'Bullion ETFs', p: 'IAU 0.25%, GLD 0.4%, SLV 0.5% a year.', col: INFO, at: [0, 3] },
        { icon: 'bolt', h: 'Futures', p: 'Leverage and rolls. Experienced only.', col: DN, at: [1, .3] },
        { icon: 'building', h: 'Miners', p: 'Rise and fall faster. Company risk.', col: VIOLET, at: [1, 2.6] }],
      beats: ['Coins and bars: you own the metal, but dealers charge a premium to buy and pay less when you sell, and you need storage. Physically backed ETFs hold bullion in vaults: IAU charges point two five percent a year, GLD point four, and SLV point five.', 'Futures bring leverage and contract rolls, for experienced traders only. And mining stocks rise faster than gold when prices climb, and fall faster when they drop, with company risk on top.'] },

    { id: 'tax', chap: 'The tax quirk', type: 'versus', kick: 'Physical gold and silver, and bullion ETFs, are collectibles to the IRS',
      left: { h: 'Bullion ETF, over a year', icon: 'coin', col: DN, at: 0, items: ['Your ordinary rate, capped at 28%', 'Not the 0/15/20% stock rates'] },
      right: { h: 'Stock fund, over a year', icon: 'candle', col: UP, at: 1, items: ['0%, 15% or 20%', 'Mining-stock funds count as stocks', 'Inside an IRA, no collectibles rate'] },
      beats: ['The IRS treats physical gold and silver as collectibles. Sell coins, bars or a physically backed ETF after more than a year, and the gain is taxed at your ordinary rate, capped at twenty-eight percent.', 'That is instead of the zero, fifteen or twenty percent rates for stocks. Mining-stock funds are taxed like stocks, and an IRA sidesteps the collectibles rate.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $10,000 in a gold ETF (IAU) or an index fund · both +60% over 5 years · 24% bracket', max: 20000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Gold ETF, after fees', sub: '0.25% a year', v: 15801, col: '#a08a3a', at: [0, .4] }, { label: 'Gold ETF, after tax', sub: '24% collectibles: −$1,392', v: 14409, col: GOLD, at: [1, .3] }, { label: 'Stock fund, after fees', sub: '0.03% a year', v: 15976, col: '#3a6a58', at: [0, 2.6] }, { label: 'Stock fund, after tax', sub: '15%: −$896', v: 15080, col: UP, at: [1, 3] }],
      notes: [{ html: 'Same price gain: about <b style="color:var(--down)">$671 less</b> from gold in a taxable account', at: [2, .3], top: 250 }],
      beats: ['After fees, the gold ETF ends at about fifteen thousand eight hundred, and the index fund at about fifteen thousand nine seventy-six.', 'The gold gain is a collectible, taxed at your twenty-four percent bracket: about thirteen ninety. The stock gain is a normal long-term gain at fifteen percent: about nine hundred.', 'After tax, you keep about fourteen thousand four hundred from gold, and fifteen thousand eighty from stocks. In an IRA, neither sale would be taxed.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'coin', h: 'Dealer markups', p: 'And the lower price when you sell.', col: DN, at: 1 },
        { icon: 'up', h: '"Gold always rises"', p: 'Long flat and falling stretches.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Forgetting the 28%', p: 'Metal ETFs in a taxable account.', col: DN, at: 3 },
        { icon: 'building', h: 'Miners = the metal', p: 'They fall harder, with company risk.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Buying coins at a large dealer markup, and forgetting the lower price you will get when you sell.', 'Assuming gold always rises with inflation or in a crisis. It has had long flat and falling stretches.', 'Forgetting the twenty-eight percent collectibles rate when holding gold or silver ETFs in a taxable account.', 'And treating mining stocks as if they were the metal. They can fall harder, and carry company risk.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A SMALL <span style="color:var(--gold)">DIVERSIFIER</span>',
      items: [{ icon: 'percent', h: 'Gold: falling real yields, a weak dollar, fear, central banks', col: GOLD },
        { icon: 'bolt', h: 'Silver follows gold, but swings harder', col: INFO },
        { icon: 'receipt', h: 'Bullion ETFs are collectibles: up to 28% on long-term gains', col: DN },
        { icon: 'shield', h: 'No income: a small diversifier, not the core', col: UP }],
      beats: ['So, remember. Gold tends to rise when real yields fall, the dollar weakens, fear spikes, or central banks buy.', 'Silver follows gold, but swings harder, because industry uses so much of it. The gold-silver ratio is a comparison, not a timing signal.', 'Physically backed metal ETFs are taxed as collectibles: ordinary rates up to twenty-eight percent on long-term gains.', 'And gold pays no income, so keep it as a small diversifier, not the core.'] },
  ],
});
