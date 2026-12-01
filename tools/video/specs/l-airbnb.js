// Airbnb: gross vs real revenue (Home and Real Estate · lesson 6). Restates the lesson (made-up beach house; Airbnb fee and AirDNA
// occupancy as the lesson cites them). Checked: 220 × 300 = 66,000 + 55 × 125 = 6,875 → 72,875; × 12% = 8,745 → 81,620; × 15.5%
// = 11,296; 55 × 110 = 6,050; 66,000 × 20% = 13,200; 72,875 − 11,296 − 6,050 − 13,200 = 42,329; − 19,050 = 23,279; 262,500 at
// 7.4% = 21,810/yr → 1,469; interest 19,342; 280,000 ÷ 27.5 = 10,182; 23,279 − 19,342 − 10,182 = −6,245; 1,469 ÷ 81,620 = 1.8%.
VIDEO({
  id: 'l-airbnb', label: 'Home and Real Estate · Lesson 6', url: 'firedbunny.com/lessons/airbnb-gross-vs-real-revenue',
  endLine: 'Follow your own listing\'s money in the Airbnb calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Home and Real Estate · lesson 6', title: ['AIRBNB: GROSS ', 'VS REAL REVENUE'], size: 140,
      sub: 'Gross bookings are <span style="color:var(--down)">not income</span>',
      beats: ['Gross bookings are not income.', 'Fees, cleaning, management and the mortgage can eat most of it before tax.'] },

    { id: 'mislead', chap: 'Why gross misleads', type: 'cards', head: 'WHY GROSS <span style="color:var(--gold)">MISLEADS</span>',
      cards: [{ icon: 'building', h: 'Occupancy taxes', p: 'Paid by guests, passed on to the city.', col: DN, at: [0, .3] },
        { icon: 'drop', h: 'Cleaning fees', p: 'Mostly pay the cleaner.', col: DN, at: [0, 3] },
        { icon: 'percent', h: 'Host-only fee', p: 'About 15.5% of the subtotal since late 2025.', col: GOLD, at: [1, .3] }],
      beats: ['Occupancy taxes are paid by guests and passed on to the city or state. Cleaning fees mostly pay the cleaner.', 'And since late 2025, Airbnb has moved U S hosts to a host-only fee of about fifteen and a half percent of the booking subtotal. Guests then pay no separate service fee.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a $350,000 beach house, 220 nights at $300 · made-up · first year', max: 100000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Guests pay', sub: 'with 12% occupancy tax', v: 81620, col: '#56627e', at: [0, .3] }, { label: 'After fees, cleaning, co-host', sub: '15.5% fee, $110 a stay, 20%', v: 42329, col: INFO, at: [1, .3] }, { label: 'Operating profit', sub: 'after supplies, utilities, tax, upkeep', v: 23279, col: GOLD, at: [2, .3] }, { label: 'Cash you keep', sub: 'after the $21,810 mortgage', v: 1469, col: UP, at: [3, .3] }],
      notes: [{ html: 'Less than <b style="color:var(--up)">$2 of every $100</b> booked', at: [3, 3], top: 250 }],
      beats: ['Two hundred twenty nights at three hundred dollars, plus cleaning fees and twelve percent occupancy tax: guests pay about eighty-one thousand six hundred dollars.', 'Take off the tax you pass on, Airbnb\'s host fee, cleaning at a hundred ten a stay, and the co-host\'s twenty percent. About forty-two thousand three hundred is left.', 'Supplies, utilities and internet, insurance, property tax, maintenance and a furniture reserve leave an operating profit of about twenty-three thousand three hundred.', 'Then the mortgage: twenty-one thousand eight hundred a year. You keep about fourteen hundred seventy dollars: less than two dollars of every hundred booked.'] },

    { id: 'seasons', chap: 'Seasons and rules', type: 'cards', head: 'SEASONS <span style="color:var(--gold)">AND RULES</span>',
      cards: [{ icon: 'cal', h: 'Occupancy ≈ 57%', p: 'AirDNA, mid-2026. Beach and ski swing hard.', col: GOLD, at: [0, .3] },
        { icon: 'clock', h: 'Fixed costs monthly', p: 'Plan for the slow season, not the average.', col: DN, at: [0, 3.4] },
        { icon: 'lock', h: 'Check the rules', p: 'Permits, night caps, HOA bans. NYC: Local Law 18.', col: DN, at: [1, .3] }],
      beats: ['AirDNA\'s mid-2026 outlook put average U S occupancy near fifty-seven percent. Beach and ski homes swing hard by season, while the mortgage and bills arrive every month.', 'And check the rules before you buy. Cities and HOAs can require permits, cap nights, or ban whole-home rentals. New York City\'s Local Law eighteen made most of its listings disappear.'] },

    { id: 'tax', chap: 'How it is taxed', type: 'cards', head: 'SHORT-TERM RENTALS: <span style="color:var(--gold)">THEIR OWN TAX RULES</span>', perRow: 4, height: 420,
      cards: [{ icon: 'check', h: 'Under 15 days', p: 'Rent your home 14 days or fewer: tax-free.', col: UP, at: [0, .3] },
        { icon: 'user', h: '7-day average stay', p: 'Not passive if you materially participate.', col: GOLD, at: [0, 3.6] },
        { icon: 'layers', h: 'Cost segregation', p: 'Bonus depreciation: a deferral, recaptured later.', col: INFO, at: [1, .3] },
        { icon: 'receipt', h: 'Hotel-like services', p: 'Schedule C, and 15.3% self-employment tax.', col: DN, at: [1, 3.4] }],
      beats: ['Rent a home you use for fewer than fifteen days a year, and you report no rent. If guests stay seven days or less on average, and you materially participate, losses can offset your pay. Keep a dated hours log.', 'Cost segregation speeds up depreciation, but it is a deferral, recaptured when you sell. And hotel-like services add self-employment tax.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Gross as income', p: 'Taxes and cleaning aren\'t yours.', col: DN, at: 1 },
        { icon: 'user', h: 'The "loophole"', p: 'While a manager works more hours.', col: DN, at: 2 },
        { icon: 'lock', h: 'Rules unchecked', p: 'A ban: an empty second home.', col: DN, at: 3 },
        { icon: 'hourglass', h: 'Cost seg as free', p: 'It comes back as recapture.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating gross bookings, including occupancy taxes and cleaning fees, as your income.', 'Counting on the short-term rental loophole while a manager or cleaner works more hours than you do.', 'Buying before checking permits, HOA rules and local caps. A ban can turn a rental into an empty second home.', 'And forgetting cost segregation is a deferral. The early deductions come back when you sell.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FOLLOW <span style="color:var(--gold)">THE MONEY</span>',
      items: [{ icon: 'receipt', h: 'Taxes and cleaning fees are not yours', col: DN },
        { icon: 'percent', h: 'Fees, cleaning and management can take half', col: GOLD },
        { icon: 'cal', h: 'Plan for the slow season', col: INFO },
        { icon: 'check', h: '14 nights or fewer: tax-free', col: UP }],
      beats: ['So, remember. Follow the money from what guests pay down to what you keep. Taxes and cleaning fees are not yours.', 'A fifteen and a half percent host fee, cleaning and management can take half of revenue before the mortgage.', 'Fixed costs run every month, so plan for the slow season, not the yearly average.', 'And rent your own home for fourteen nights or fewer, and the income is tax-free.'] },
  ],
});
