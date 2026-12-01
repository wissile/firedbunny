// Tension, war, sanctions and tariffs (Oil, Metals & Geopolitics · lesson 4). Restates the lesson (LPL Research and
// Goldman Sachs studies, 2025–2026 events as the lesson cites them). Made-up example: $50,000, 80/20. Checked: 40,000 × 0.94 =
// 37,600 (−2,400); 37,600 ÷ 47,600 = 79%; 3 × 6% = 18% × 40,000 = 7,200.
VIDEO({
  id: 'l-geopolitics', label: 'Oil, Metals & Geopolitics · Lesson 4', url: 'firedbunny.com/lessons/tension-war-sanctions-and-tariffs',
  endLine: 'See every event in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Oil, Metals & Geopolitics · lesson 4', title: ['TENSION, WAR, ', 'SANCTIONS AND TARIFFS'], size: 120,
      sub: 'Markets fall fast on frightening news,<br>and usually <span style="color:var(--gold)">recover within weeks</span>',
      beats: ['Markets fall fast on frightening news, and usually recover within weeks.', 'The exceptions are shocks that change inflation, interest rates or profits for years.'] },

    { id: 'pricing', lsize: 38, chap: 'What markets price', type: 'formula', kick: 'A headline matters for stocks only if it changes one of two things', label: 'What a stock price reflects',
      formula: 'EXPECTED PROFITS · INTEREST RATES', fsize: 100,
      lines: [{ html: 'Fear first: oil, gold, VIX up; money runs to Treasuries, dollars', at: [1, .3] }, { html: 'Then the real question: how long, and what will it cost?', at: [1, 4.4] }],
      beats: ['A stock price reflects what investors expect a company to earn, and the interest rate they use to value those earnings. A headline matters for stocks only if it changes one of those.', 'Fear arrives first: oil, gold and the VIX fear gauge jump, investors buy Treasuries and dollars, and stocks dip. Then the real question takes over: how long will it last, and what will it cost the economy?'] },

    { id: 'history', chap: 'History', type: 'bars', kick: 'S&P 500 after 27 geopolitical shocks since 1941 (LPL Research)', max: 25, fmt: (v) => '−' + v.toFixed(1) + '%',
      items: [{ label: 'Average fall', sub: 'back in about 39 days', v: 4.4, col: GOLD, at: [0, .4] }, { label: 'Median fall', sub: '', v: 2.9, col: INFO, at: [0, 2.6] }, { label: 'Pearl Harbor', sub: 'about 307 days back', v: 19.8, col: DN, at: [1, .3] }, { label: 'Kuwait, 1990', sub: 'about 189 days back', v: 16.9, col: DN, at: [1, 2.4] }],
      notes: [{ html: 'Oil shocks (1973, 1979, 1990, 2022): median S&P 500 fall <b style="color:var(--down)">23%</b> (Goldman Sachs)', at: [2, .3], top: 250 }],
      beats: ['LPL Research looked at twenty-seven geopolitical shocks since 1941. On average, the S and P 500 fell four point four percent in total, and was back to its starting level after about thirty-nine days. The median fall was only two point nine.', 'The two big outliers were Pearl Harbor, down almost twenty percent, and Iraq\'s invasion of Kuwait in 1990, down about seventeen.', 'Oil shocks are different. In a Goldman Sachs study of four of them, the S and P 500\'s median fall was twenty-three percent, because expensive energy feeds inflation and forces central banks to act.'] },

    { id: 'oil', chap: 'Oil is the channel', type: 'timeline', kick: 'Oil is the main channel · 2026, a live example',
      steps: [{ n: 'FEB 28', h: 'Strikes on Iran', p: 'Hormuz tanker traffic nearly stops.', col: DN, at: [0, .3] },
        { n: 'MAR 30', h: 'Stocks bottom', p: 'A ceasefire on April 8.', col: GOLD, at: [1, .3] },
        { n: 'APR 15', h: 'A record close', p: 'Brent touched $126 on April 30.', col: UP, at: [1, 3] },
        { n: 'SEP–OCT', h: 'Inflation bites', p: 'Energy +20.4%. A Fed hike. 10-year above 5%.', col: DN, at: [2, .3] }],
      beats: ['Conflict near oil producers or shipping lanes threatens supply, so prices jump, inflation follows, and the Fed may keep rates higher. In 2026, after strikes on Iran began on February twenty-eighth, tanker traffic through the Strait of Hormuz nearly stopped.', 'Stocks bottomed on March thirtieth and, after the April eighth ceasefire, set a record close by April fifteenth.', 'But Brent was still near a hundred ten in October, energy prices were up twenty percent on the year, the Fed raised rates in September, and bonds fell as the ten-year yield passed five percent.'] },

    { id: 'sanctions', chap: 'Sanctions', type: 'cards', head: 'HOW <span style="color:var(--gold)">SANCTIONS</span> WORK',
      cards: [{ icon: 'lock', h: 'The SDN list', p: 'OFAC blocks property and bars Americans from dealing.', col: DN, at: [0, .3] },
        { icon: 'percent', h: 'The 50% rule', p: 'The block extends to companies they own 50%+ of.', col: GOLD, at: [0, 3.4] },
        { icon: 'shield', h: 'The oil price cap', p: 'No shipping, insurance or finance above the cap.', col: INFO, at: [1, .3] }],
      beats: ['In the US, sanctions are run by the Treasury\'s OFAC. The SDN list blocks property under US jurisdiction, and bars Americans from dealing with it. The fifty percent rule extends the block to companies a sanctioned party owns half or more of.', 'The oil price cap works through services instead of a ban: G7 shipping, insurance and finance firms cannot handle Russian oil unless it sells at or below the cap.'] },

    { id: 'tariffs', chap: 'Tariffs', type: 'timeline', kick: 'A tariff is a tax on imports, paid by the US importer at the border',
      steps: [{ n: 'APR 2025', h: '−4.8%, −6.0%', p: 'The two days after broad tariffs.', col: DN, at: [0, 3] },
        { n: 'APR 9, 2025', h: '+9.5%', p: 'A 90-day pause.', col: UP, at: [1, .3] },
        { n: 'FEB 20, 2026', h: 'Supreme Court', p: 'IEEPA does not authorize tariffs, 6–3.', col: INFO, at: [1, 2.6] },
        { n: 'JULY 2026', h: '+0.2 to 0.4 pts', p: 'Added to core PCE (Minneapolis Fed).', col: GOLD, at: [2, .3] }],
      beats: ['A tariff is paid by the US importer at the border, and the cost is shared between the importer, the foreign supplier and the final customer. After broad tariffs were announced in April 2025, the S and P 500 fell about five and six percent on the next two days.', 'It jumped nine and a half percent when a ninety-day pause came. In February 2026, the Supreme Court ruled six to three that the emergency powers law used for many of those tariffs does not authorize them. Tariffs under other laws stayed.', 'A Minneapolis Fed analysis found tariffs had added about a quarter of a point to core PCE inflation by July 2026, showing up late.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · a war headline and a $50,000 80/20 account · made-up numbers', label: 'Oil +40%, your stock fund −6%',
      formula: '$40,000 × 0.94 = $37,600', fsize: 120,
      lines: [{ html: 'Stocks now $37,600 of $47,600: 79%, inside a 75–85% band', at: [1, .3] }, { html: 'The same stocks in a 3× daily fund: ≈ −18%, <b style="color:var(--down)">−$7,200</b>', at: [2, .3] }],
      beats: ['Fighting breaks out near a major oil route. Your stock fund falls six percent: a twenty-four hundred dollar paper loss. Oil is up a lot, so inflation could rise and rates stay higher. That argues for caution, not panic.', 'Stocks are now about seventy-nine percent of the account, still inside your seventy-five to eighty-five percent band. No trade is needed.', 'A friend held the same stocks in a three-times daily fund: roughly eighteen percent down, about seventy-two hundred dollars. A written plan turned a frightening week into a small paper loss.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: 'Selling on the headline', p: 'Most dips recovered within weeks.', col: DN, at: 1 },
        { icon: 'oil', h: '"Every shock is short"', p: 'Oil and inflation shocks last.', col: DN, at: 2 },
        { icon: 'bolt', h: 'Leverage on news', p: 'Gaps, wide spreads, bad fills.', col: DN, at: 3 },
        { icon: 'globe', h: 'Hidden exposure', p: 'Funds with big sales in the region.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Selling everything on the first frightening headline. In LPL\'s study, most geopolitical dips were recovered within weeks.', 'Assuming every shock is short. Oil shocks that push up inflation and rates, like 1973 and 1990, did far more damage.', 'Trading breaking news with leverage or short-dated options: prices gap, spreads widen, and stops can fill far away.', 'And forgetting hidden exposure: international funds, companies with big sales in the region, and fuel costs in your own budget.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE PLAN <span style="color:var(--gold)">BEFORE THE HEADLINE</span>',
      items: [{ icon: 'warn', h: 'Fear moves first: oil, gold, VIX, Treasuries, the dollar', col: GOLD },
        { icon: 'clock', h: '27 events: −4.4% on average, back in about 39 days', col: UP },
        { icon: 'oil', h: 'Lasting shocks change inflation, rates or profits, often via oil', col: DN },
        { icon: 'shield', h: 'Cash buffer, rebalancing rules, smaller size, no leverage on news', col: INFO }],
      beats: ['So, remember. Fear moves first: oil, gold, the VIX, Treasuries and the dollar often jump, while stocks dip.', 'Across twenty-seven geopolitical events since 1941, the S and P 500 fell four point four percent on average, and recovered in about thirty-nine days.', 'The shocks that last change inflation, interest rates or profits, usually through oil.', 'So have the plan before the headline: a cash buffer, rebalancing rules, smaller size, and no leverage on news.'] },
  ],
});
