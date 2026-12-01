// Where your money goes furthest (Where Will You Live? · lesson 1). Restates the lesson (Numbeo/Expatistan ranges and 2026 ACA
// figures as the lesson cites them). Checked: 1,000 × 12 × 25 = 300,000; 11,350 × 12 = 136,200 → 3.405M; 6,400 × 12 = 76,800 →
// 1.92M; (6,400 − 2,000 + 230) × 12 × 25 = 1.389M; 3,760 × 12 = 45,120 → 1.128M; 4,610 × 12 × 25 = 1.383M; 1 ÷ 0.8 = 1.25.
VIDEO({
  id: 'l-geo-arbitrage', label: 'Where Will You Live? · Lesson 1', url: 'firedbunny.com/lessons/where-your-money-goes-furthest',
  endLine: 'Compare cities and costs in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Where Will You Live? · lesson 1', title: ['WHERE YOUR MONEY ', 'GOES FURTHEST'], size: 140,
      sub: 'A cheaper place <span style="color:var(--gold)">shrinks your FIRE number</span>',
      beats: ['The same savings buy a very different life in different places.', 'A cheaper place shrinks your FIRE number.'] },

    { id: 'drives', chap: 'What drives the bill', type: 'cards', head: 'EVERY $1,000 A MONTH = <span style="color:var(--gold)">≈ $300,000</span>', perRow: 4, height: 420,
      cards: [{ icon: 'house', h: 'Housing', p: 'The biggest line, and the one that changes most.', col: GOLD, at: [0, 4] },
        { icon: 'heart', h: 'Health cover', p: 'Before 65: up to ≈ $2,000 a month for two.', col: DN, at: [1, .3] },
        { icon: 'globe', h: 'Flights and visas', p: 'Trips home, renewals, translations.', col: INFO, at: [1, 3.4] },
        { icon: 'cash', h: 'Currency', p: 'Dollar −20%: costs +25% in dollars.', col: VIOLET, at: [1, 5.4] }],
      beats: ['Your FIRE number is about twenty-five times your yearly spending, so every thousand dollars a month you cut lowers it by about three hundred thousand. Housing is the biggest line almost everywhere.', 'Health cover is the American wildcard before sixty-five. Then flights home, visas, and currency: if the dollar falls twenty percent, a life priced in euros costs twenty-five percent more.'] },

    { id: 'cities', chap: 'Rough couple budgets', type: 'bars', kick: 'A couple a month, with one-bedroom rent, before health, visas, travel and tax · Oct 2026, midpoints', max: 9500, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'), vfs: 32,
      items: [{ label: 'Chiang Mai', sub: 'Thailand', v: 1475, col: UP, at: [0, .3] }, { label: 'Mérida', sub: 'Mexico', v: 1975, col: UP, at: [0, 1.6] }, { label: 'Medellín', sub: 'Colombia', v: 2525, col: INFO, at: [0, 2.8] }, { label: 'Valencia', sub: 'Spain', v: 2875, col: INFO, at: [0, 4] }, { label: 'Paris', sub: 'France', v: 3725, col: GOLD, at: [1, .3] }, { label: 'Indianapolis', sub: 'U.S., + health', v: 3925, col: GOLD, at: [1, 1.6] }, { label: 'San Francisco', sub: 'U.S., estimated', v: 8750, col: DN, at: [1, 3] }],
      beats: ['What a couple spends a month, including rent: about fourteen to fifteen hundred dollars in Chiang Mai, about two thousand in Mérida, about twenty-five hundred in Medellín, and twenty-nine hundred in Valencia.', 'About thirty-seven hundred in Paris, about thirty-nine hundred in Indianapolis plus health insurance, and an estimated eight to nine and a half thousand in San Francisco. Add ten to twenty-five percent for the extras.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a couple in their early 50s, the same comfortable life · FIRE number at 4%, before tax', max: 5000000, fmt: (v) => '$' + (v / 1e6).toFixed(2) + 'M',
      items: [{ label: 'U.S. big city', sub: '$11,350 a month', v: 3405000, col: DN, at: [0, .3] }, { label: 'Midwest city', sub: '$6,400 a month', v: 1920000, col: GOLD, at: [1, .3] }, { label: 'Midwest, subsidized', sub: 'MAGI near $42,300', v: 1389000, col: INFO, at: [1, 3.4] }, { label: 'Valencia', sub: '$3,760, before Spanish tax', v: 1128000, col: UP, at: [2, .3] }],
      notes: [{ html: 'Dollar −20%: Valencia ≈ $4,610 a month, <b style="color:var(--gold)">≈ $1.38M</b> · plus Spanish tax', at: [3, .3], top: 250 }],
      beats: ['In a U S big city, the life costs about eleven thousand three hundred fifty a month, with full-price health insurance: about three point four million invested.', 'In a Midwest city, sixty-four hundred a month: one point nine two million. Keep their income near forty-two thousand three hundred, and a marketplace subsidy cuts it to about one point three nine million.', 'In Valencia, with Spanish private insurance and flights home: about thirty-seven sixty a month, one point one three million before Spanish tax.', 'But if the dollar falls twenty percent, that becomes about one point three eight million. And Spain taxes residents on worldwide income, so they add a tax line, plan a trial stay, and save one more year.'] },

    { id: 'taxes', chap: 'Taxes and trials', type: 'cards', head: 'TAXES TRAVEL. <span style="color:var(--gold)">TRY FIRST.</span>',
      cards: [{ icon: 'receipt', h: 'Taxes travel with you', p: 'U.S. citizens file everywhere; the host taxes residents too.', col: DN, at: [0, .3] },
        { icon: 'house', h: 'Rent first', p: 'Many countries limit foreign ownership.', col: GOLD, at: [1, .3] },
        { icon: 'cal', h: 'A trial stay', p: '1 to 3 months, in the worse season.', col: UP, at: [1, 3] }],
      beats: ['Moving abroad does not end U S taxes, and your new country will usually tax you as a resident too, often on worldwide dividends and gains.', 'Rent first, for at least a year: many countries limit what foreigners can own. And try a one to three month stay first, ideally in the less pleasant season.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: 'A holiday budget', p: 'Tourist prices, short rentals.', col: DN, at: 1 },
        { icon: 'search', h: 'Skipped lines', p: 'Health, flights, visas, currency.', col: DN, at: 2 },
        { icon: 'receipt', h: '"Cheaper means lower tax"', p: 'Usually not.', col: DN, at: 3 },
        { icon: 'x', h: 'Selling everything first', p: 'Many go home within years.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Budgeting from a two-week holiday. Tourist prices and short-term rentals cost far more.', 'Leaving out health insurance, flights home, visa renewals and a buffer for currency swings.', 'Assuming a cheaper country means lower taxes.', 'And selling everything before a trial stay. Family, health care, language and loneliness send many people home.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE SAME <span style="color:var(--gold)">SAVINGS</span>',
      items: [{ icon: 'target', h: '$1,000 a month less ≈ $300,000 off the number', col: GOLD },
        { icon: 'house', h: 'Housing and health cover decide most of the gap', col: INFO },
        { icon: 'cash', h: 'A 10–20% cushion for currency, plus flights and visas', col: VIOLET },
        { icon: 'receipt', h: 'Add a host-country tax line. Rent first.', col: DN }],
      beats: ['So, remember. Every thousand dollars a month you cut lowers your FIRE number by about three hundred thousand.', 'Housing and health cover decide most of the gap between places.', 'Keep a cushion of ten to twenty percent for currency moves, and budget flights home and visa costs.', 'And add a host-country tax line, and rent first, for a few months, before you commit.'] },
  ],
});
