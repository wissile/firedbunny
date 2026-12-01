// Oil: prices, OPEC+ and the economy (Oil, Metals & Geopolitics · lesson 1). Restates the lesson (figures as of October
// 2026, as the lesson cites them). Example: WTI $98 → $123; 600 gallons a year. Checked: 1 ÷ 42 = 2.4¢; 25 ÷ 42 = 0.595;
// 4.26 + 0.60 = 4.86 (+14%); 600 × 0.595 = 357; 14% × 3.6% = 0.50 points; 1973: 11.65 ÷ 2.90 = 4.0.
VIDEO({
  id: 'l-oil', label: 'Oil, Metals & Geopolitics · Lesson 1', url: 'firedbunny.com/lessons/oil-prices-opec-and-the-economy',
  endLine: 'Try the futures curve in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Oil, Metals & Geopolitics · lesson 1', title: ['OIL: PRICES, OPEC+ ', 'AND THE ECONOMY'], size: 130,
      sub: 'Why oil moves matters as much<br>as <span style="color:var(--gold)">how far</span> it moves',
      beats: ['Oil is a cost inside almost everything.', 'Why it moves, supply or demand, matters as much as how far it moves.'] },

    { id: 'barrel', chap: 'Two prices, one barrel', type: 'cards', head: 'TWO PRICES, <span style="color:var(--gold)">ONE BARREL</span>',
      cards: [{ icon: 'oil', h: 'WTI ≈ $98', p: 'The US benchmark, October 21, 2026.', col: GOLD, at: [0, 2] },
        { icon: 'globe', h: 'Brent ≈ $110', p: 'The global benchmark, from the North Sea.', col: INFO, at: [0, 4] },
        { icon: 'warn', h: 'Spot Brent $126.55', p: 'October 14: far above futures. Tight supply.', col: DN, at: [2, .3] }],
      beats: ['A barrel holds forty-two gallons. The US benchmark is WTI, West Texas Intermediate, and the global one is Brent. On October twenty-first, 2026, WTI futures were about ninety-eight dollars, and Brent about one hundred ten.', 'The price on the news is usually the nearest futures contract.', 'Oil for immediate delivery can trade differently: spot Brent was one twenty-six fifty-five in mid-October, far above futures, a sign of very tight near-term supply.'] },

    { id: 'supply', chap: 'Supply and demand', type: 'cards', head: 'WHO CONTROLS <span style="color:var(--gold)">SUPPLY AND DEMAND</span>', perRow: 4, height: 400,
      cards: [{ icon: 'globe', h: 'OPEC+', p: 'Members and allies agree how much to pump.', col: GOLD, at: [0, .3] },
        { icon: 'building', h: 'US shale', p: 'Record ≈ 14 million barrels a day, Oct 2025.', col: INFO, at: [1, .3] },
        { icon: 'lock', h: 'The SPR', p: 'About 283 million barrels: the lowest since 1982.', col: DN, at: [2, .3] },
        { icon: 'cal', h: 'Wednesdays 10:30', p: 'EIA inventories can move oil a few percent.', col: VIOLET, at: [3, .3] }],
      beats: ['OPEC plus, OPEC members and allies such as Russia, agree on how much to pump, and their meetings move prices.', 'US shale producers add or cut drilling as prices change: US output hit a record of about fourteen million barrels a day.', 'And the Strategic Petroleum Reserve, after large releases, held about two hundred eighty-three million barrels, reportedly the lowest since 1982.', 'Every Wednesday at ten thirty Eastern, the EIA reports US crude and gasoline inventories. A surprise can move oil a few percent in minutes.'] },

    { id: 'pump', lsize: 38, chap: 'Barrel to tank', type: 'formula', kick: 'From the barrel to your tank to inflation', label: 'A barrel is 42 gallons',
      formula: '$1 A BARREL ≈ 2.4¢ A GALLON', fsize: 110,
      lines: [{ html: 'Crude: about 51% of a gallon of regular gas (2025)', at: [0, 4] }, { html: 'Gasoline: about 3% of CPI · +10% at the pump ≈ <b style="color:var(--down)">+0.3 to 0.4</b> points', at: [1, .3] }],
      beats: ['Crude was about fifty-one percent of the price of a gallon of gas in 2025. Because a barrel is forty-two gallons, each dollar on a barrel adds roughly two point four cents a gallon, usually within a few weeks.', 'Gasoline is about three percent of the CPI basket, so a ten percent jump at the pump adds roughly a third of a point to headline inflation by itself. In September 2026, gasoline was up thirty-four percent on the year.'] },

    { id: 'shocks', chap: 'Supply or demand?', type: 'cards', head: 'SUPPLY SHOCK <span style="color:var(--gold)">OR DEMAND SHOCK?</span>', perRow: 4, height: 420,
      cards: [{ icon: 'fire', h: 'Supply shock up', p: 'War, cuts. Consumers pay, producers profit.', col: DN, at: [0, .3] },
        { icon: 'down', h: 'Demand shock down', p: 'Recession. Cheap gas doesn\'t rescue stocks.', col: DN, at: [1, .3] },
        { icon: 'up', h: 'Demand boom', p: 'Energy and cyclicals rise together.', col: UP, at: [2, .3] },
        { icon: 'drop', h: 'Supply glut', p: 'Cheaper gas, cooler inflation.', col: INFO, at: [2, 2.6] }],
      beats: ['A supply shock up, from a war or an OPEC plus cut, means higher prices with the same or weaker economy: consumers pay more, airlines suffer, and producers profit.', 'A demand shock down, a recession, means oil falls because the world needs less, and the broad market usually falls too.', 'A demand boom lifts oil because the economy is strong, and energy and cyclical stocks can rise together. A supply glut makes gas cheaper and cools inflation, while energy stocks lag.'] },

    { id: 'fed', chap: 'The Fed\'s dilemma', type: 'formula', kick: 'A supply shock pushes inflation up and growth down at once', label: 'The recipe for stagflation',
      formula: 'INFLATION ↑ · GROWTH ↓', fsize: 130,
      lines: [{ html: 'Raise rates: the slowdown deepens · cut: inflation grows', at: [0, 3.4] }, { html: 'September 16, 2026: the Fed <b style="color:var(--down)">raised</b> rates, with energy surging', at: [1, .3] }],
      beats: ['A supply shock pushes inflation up and growth down at the same time: the recipe for stagflation. Raising rates fights the inflation but deepens the slowdown. Cutting does the reverse.', 'Central banks watch core inflation partly to see through short energy swings. But with energy prices surging, the Fed raised rates on September sixteenth, 2026, instead of cutting.'] },

    { id: 'history', chap: 'History', type: 'timeline', kick: 'Big oil moves in history',
      steps: [{ n: '1973', h: '$2.90 → $11.65', p: 'An embargo: nearly 4× by January 1974.', col: DN, at: [0, 0.3] },
        { n: '1990', h: '$17 → ≈ $46', p: 'Iraq invades Kuwait. A US recession.', col: DN, at: [0, 3.4] },
        { n: '2022', h: 'Brent ≈ $139', p: 'Russia invades Ukraine. Highest since 2008.', col: GOLD, at: [1, 0.3] },
        { n: '2026', h: 'Hormuz', p: 'Brent ≈ $126 in April, ≈ $74 in June, $100+ in October.', col: DN, at: [1, 3] }],
      beats: ['In 1973, an Arab oil embargo took oil from about two ninety to eleven sixty-five a barrel, nearly four times higher. In 1990, after Iraq invaded Kuwait, oil climbed from about seventeen to near forty-six, and helped tip the US into recession.', 'In 2022, Brent peaked near one thirty-nine after Russia invaded Ukraine.', 'And in 2026, fighting involving Iran disrupted tankers through the Strait of Hormuz: Brent touched about one twenty-six in April, fell to about seventy-four by late June, and was back above a hundred in October.'] },

    { id: 'funds', chap: 'Owning oil', type: 'versus', kick: 'Most oil funds hold futures, not barrels',
      left: { h: 'Contango', icon: 'down', col: DN, at: 0, items: ['Later months cost more', 'Each roll loses a little', 'The fund trails the price'] },
      right: { h: 'Backwardation', icon: 'up', col: UP, at: 0, items: ['Later months are cheaper', 'Rolling adds return'] },
      beats: ['Most oil funds hold futures, not barrels. When later months cost more, contango, the fund keeps selling the expiring contract and buying a pricier one, losing a little each roll. When later months are cheaper, backwardation, rolling adds return.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · WTI jumps from $98 to $123 · you buy about 600 gallons a year', label: '$25 ÷ 42 gallons ≈ 60¢ a gallon',
      formula: '600 × $0.595 ≈ $357 A YEAR', fsize: 110,
      lines: [{ html: 'Regular gas ≈ $4.26 → ≈ $4.86: about +14%', at: [0, 3.4] }, { html: '14% × 3.6% of CPI ≈ <b style="color:var(--down)">+0.50 points</b> on headline inflation', at: [2, .3] }],
      beats: ['A conflict cuts supply, and WTI jumps from ninety-eight to one twenty-three. Twenty-five dollars divided by forty-two gallons is about sixty cents a gallon, so regular gas rises from about four twenty-six to four eighty-six: a fourteen percent jump.', 'On six hundred gallons a year, that is about three hundred fifty-seven dollars.', 'At today\'s prices gasoline is roughly three point six percent of the CPI, so it adds about half a point to headline inflation, before airfares and shipping catch up. Producers gain, airlines and delivery companies get squeezed.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: '"Cheap oil is good"', p: 'Not when a recession caused it.', col: DN, at: 1 },
        { icon: 'oil', h: 'Funds = the price', p: 'Contango rolls leave them behind.', col: DN, at: 2 },
        { icon: 'fire', h: 'Chasing war headlines', p: 'Fear spikes often fade.', col: DN, at: 3 },
        { icon: 'clock', h: 'Forgetting the lags', p: 'Gas in weeks, CPI next month.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating every oil drop as good news. If oil falls because a recession is coming, stocks usually fall with it.', 'Buying an oil fund and expecting it to match the oil price. Futures rolls in contango can leave it far behind.', 'Chasing energy stocks after a war headline. Spikes driven by fear often fade as supply finds new routes.', 'And forgetting the lags: gas follows crude within weeks, and the CPI shows it the next month.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ASK <span style="color:var(--gold)">WHY</span> OIL MOVED',
      items: [{ icon: 'oil', h: '$1 a barrel ≈ 2.4¢ a gallon at the pump', col: GOLD },
        { icon: 'basket', h: 'Gasoline is 3% to 4% of CPI: pump prices move inflation fast', col: INFO },
        { icon: 'scale', h: 'Supply shocks hurt consumers. Demand slumps hurt almost everyone.', col: DN },
        { icon: 'layers', h: 'Futures funds lag in contango, beat spot in backwardation', col: UP }],
      beats: ['So, remember. A barrel holds forty-two gallons: each dollar on a barrel is about two point four cents a gallon.', 'Gasoline is roughly three to four percent of the CPI, so pump prices move headline inflation quickly.', 'Ask why oil moved: supply shocks hurt consumers and help producers, while demand slumps hurt almost everyone. And supply shocks put the Fed in a bind.', 'And oil funds that hold futures can lag in contango, and beat spot in backwardation.'] },
  ],
});
