// Is a house an investment? (Home and Real Estate · lesson 4). Restates the lesson (Shiller data as the lesson cites it). Checked:
// 400,000 × 4% = 16,000 = 20% of 80,000; × 10% = 40,000 = half; 320,000 at 7.4% year-1 interest 23,579; 16,000 − 23,579 −
// 10,000 + 25,200 = 7,621 = 8.3% of 92,000; −40,000 − 23,579 − 10,000 + 25,200 = −48,379 = 53%; 92,000 × 10% = 9,200.
VIDEO({
  id: 'l-house-invest', label: 'Home and Real Estate · Lesson 4', url: 'firedbunny.com/lessons/is-a-house-an-investment',
  endLine: 'See the whole picture in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Home and Real Estate · lesson 4', title: ['IS A HOUSE ', 'AN INVESTMENT?'], size: 160,
      sub: 'First, <span style="color:var(--gold)">a place to live</span>',
      beats: ['Your home is first a place to live.', 'Leverage makes small price moves big in both directions, and costs eat most of the price gain.'] },

    { id: 'history', chap: 'What history says', type: 'versus', kick: 'Long run, above inflation',
      left: { h: 'U.S. home prices', icon: 'house', col: GOLD, at: 0, items: ['≈ 0.6% a year above inflation', '1890 to 2022, Shiller\'s data', 'Faster since 1989'] },
      right: { h: 'Stocks', icon: 'up', col: UP, at: 0, items: ['≈ 6 to 7% a year above inflation', 'But no roof over your head', 'The rent you save is the real return'] },
      beats: ['Over the long run, U S home prices have grown only a little faster than inflation: about point six percent a year above it, in Robert Shiller\'s data. Stocks have returned roughly six to seven.', 'But a price chart leaves out two big things: the costs of owning, and the rent you no longer pay, which is most of a home\'s real return.'] },

    { id: 'leverage', chap: 'Leverage cuts both ways', type: 'bars', kick: 'A $400,000 home, $80,000 down · what a price move does to your equity', max: 60, fmt: (v) => '+' + v + '%',
      items: [{ label: 'Prices +4%', sub: '+$16,000', v: 20, col: UP, at: [0, 3] }, { label: 'Prices −10%', sub: '−$40,000', v: 50, fmt: (v) => '−' + v + '%', col: DN, at: [0, 6] }],
      notes: [{ html: 'With 5% down, a 5% dip leaves you owing <b style="color:var(--down)">what the home is worth</b>', at: [1, .3], top: 250 }],
      beats: ['With twenty percent down, you control a home five times your cash. A four percent rise on a four hundred thousand dollar home is a twenty percent gain on your equity. A ten percent fall wipes out half of it.', 'With five percent down, a five percent dip leaves you owing as much as the home is worth. That is what happened to many owners after the 2006 peak.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · the $400,000 home, one year later · $92,000 of your cash, 7.4% loan',
      steps: [{ n: 'PRICE', h: '+$16,000', p: 'Up 4%.', col: UP, at: [0, .3] },
        { n: 'COSTS', h: '−$33,579', p: 'Interest + tax, insurance, upkeep.', col: DN, at: [1, .3] },
        { n: 'RENT', h: '+$25,200', p: 'No longer paid.', col: UP, at: [2, .3] },
        { n: 'NET', h: '+$7,621', p: 'About 8.3% on your cash.', col: GOLD, at: [2, 3.4] },
        { n: 'IF −10%', h: '−$48,379', p: 'About 53% of your cash.', col: DN, at: [3, .3] }],
      beats: ['Prices rise four percent: the home gains sixteen thousand dollars.', 'But year one also brings about twenty-three thousand six hundred of interest, and ten thousand of property tax, insurance and upkeep: more than double the price rise.', 'You no longer pay twenty-one hundred a month of rent. Net, the home earns about seventy-six hundred dollars: about eight percent on your cash.', 'Had prices fallen ten percent, the same math loses about forty-eight thousand: more than half your cash. The same money in an index fund that fell ten percent would lose ninety-two hundred.'] },

    { id: 'trade', chap: 'Trade-offs', type: 'cards', head: 'THE <span style="color:var(--gold)">TRADE-OFFS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'lock', h: 'Illiquid', p: 'Selling takes months, and 5–6% of the price.', col: DN, at: [0, .3] },
        { icon: 'target', h: 'Concentrated', p: 'One building, often where your job is.', col: DN, at: [0, 3] },
        { icon: 'cash', h: 'Forced saving', p: 'Principal paid down builds wealth.', col: UP, at: [0, 5.4] },
        { icon: 'user', h: 'House hacking', p: 'FHA: 1–4 units, 3.5% down, live in one.', col: GOLD, at: [1, .3] }],
      beats: ['A home is illiquid and concentrated: one building in one town, often where your job is. The good side is forced saving: paying down principal builds wealth, even for people who would never invest.', 'And house hacking: live in one unit of a two to four unit building, and tenants cover part of the mortgage. FHA loans allow three and a half percent down, if you live there.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'The price chart', p: 'Forgetting costs and selling fees.', col: DN, at: 1 },
        { icon: 'down', h: 'Almost nothing down', p: 'A dip leaves you underwater.', col: DN, at: 2 },
        { icon: 'card', h: 'A cash machine', p: 'A HELOC for vacations or cars.', col: DN, at: 3 },
        { icon: 'clock', h: 'Home = retirement', p: 'You still need somewhere to live.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Judging a home by its price chart, and forgetting interest, taxes, upkeep and selling costs.', 'Putting almost nothing down in a hot market, so a small dip leaves you underwater.', 'Treating home equity as a cash machine, with a HELOC for vacations or cars.', 'And counting your home as retirement savings, when you will still need somewhere to live.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A PLACE <span style="color:var(--gold)">TO LIVE</span>',
      items: [{ icon: 'house', h: 'Most of the return is the rent you don\'t pay', col: GOLD },
        { icon: 'layers', h: '20% down: a 4% move is a 20% move in your equity', col: INFO },
        { icon: 'receipt', h: 'Owning costs can beat the price gain in any year', col: DN },
        { icon: 'scale', h: 'Forced saving helps. HELOCs and thin equity hurt.', col: UP }],
      beats: ['So, remember. Long-run home prices beat inflation only slightly. Most of the return is the rent you do not pay.', 'Leverage multiplies price moves: with twenty percent down, a four percent move is a twenty percent move in your equity.', 'Owning costs can be bigger than the price gain in any single year.', 'And house hacking and forced saving are real advantages. HELOCs and thin equity are real risks.'] },
  ],
});
