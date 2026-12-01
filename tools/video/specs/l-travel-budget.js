// Budget for a life of travel (Where Will You Live? · lesson 3). Restates the lesson (made-up couple). Checked: 3 × 2 × 700 =
// 4,200; 42 × 95 × 0.85 = 3,392; 42 × 2 × 65 = 5,460; ≈ 650 insurance; ≈ 13,700; × 25 = 342,500; one stay ≈ 9,700; ≈ 4,000 ×
// 25 = 100,000.
VIDEO({
  id: 'l-travel-budget', label: 'Where Will You Live? · Lesson 3', url: 'firedbunny.com/lessons/budget-for-a-life-of-travel',
  endLine: 'Plan your own trips in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Where Will You Live? · lesson 3', title: ['BUDGET FOR A ', 'LIFE OF TRAVEL'], size: 160,
      sub: 'Costs fall fast <span style="color:var(--gold)">the longer you stay</span>',
      beats: ['Travel costs fall fast the longer you stay in each place.', 'Budget travel as a yearly line, then multiply it by twenty-five.'] },

    { id: 'two', chap: 'Two ways to travel', type: 'versus', kick: 'Two ways to travel',
      left: { h: 'Trips from home', icon: 'house', col: GOLD, at: 0, items: ['On top of normal costs', 'Rent keeps running while away', 'Trip insurance'] },
      right: { h: 'Full-time travel', icon: 'globe', col: INFO, at: 1, items: ['Replaces housing', 'Compare with the whole home budget', 'Travel medical or international health'] },
      beats: ['Trips from a home base come on top of your normal costs: rent or a mortgage keeps running while you are away.', 'Full-time travel replaces housing, so compare it with your whole home budget instead.'] },

    { id: 'slow', chap: 'Why slow travel is cheaper', type: 'cards', head: 'WHY SLOW IS <span style="color:var(--gold)">CHEAPER</span>',
      cards: [{ icon: 'globe', h: 'Flights spread out', p: 'Stay a month, and the flight almost disappears.', col: UP, at: [0, .3] },
        { icon: 'percent', h: 'Monthly discounts', p: 'Weekly and monthly rental rates.', col: GOLD, at: [0, 4] },
        { icon: 'heart', h: 'Health cover abroad', p: 'Medicare generally doesn\'t cover care abroad.', col: DN, at: [1, .3] }],
      beats: ['Flights are a fixed cost per move. Stay three days, and each day carries a big share of the flight; stay a month, and it almost disappears. Longer stays also unlock monthly rental discounts.', 'And budget health cover: Medicare generally does not cover care outside the U S.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a couple, 42 days away a year · mid-range', max: 18000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Three 2-week trips', sub: '3 sets of flights', v: 13700, col: DN, at: [0, .3] }, { label: 'One 6-week stay', sub: 'one set, ≈ 40% off lodging', v: 9700, col: UP, at: [2, .3] }],
      notes: [{ html: 'About <b style="color:var(--up)">$4,000 a year</b> saved: ≈ $100,000 off the FIRE number', at: [2, 3.4], top: 250 }],
      beats: ['Three two-week trips a year: forty-two hundred of flights, about thirty-four hundred of lodging, fifty-five hundred of food, transport and activities, plus trip insurance. About thirteen thousand seven hundred a year.', 'At four percent, that travel needs about three hundred forty-three thousand dollars invested.', 'The same forty-two days as one six-week stay needs one set of flights, and gets a monthly rate about forty percent off: about ninety-seven hundred a year. That saves about a hundred thousand off the FIRE number.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'No daily budget', p: 'Often the biggest line.', col: DN, at: 1 },
        { icon: 'heart', h: 'Assuming you\'re covered', p: 'Medicare abroad: usually not.', col: DN, at: 2 },
        { icon: 'clock', h: 'Moving every few days', p: 'Costs and fatigue climb.', col: DN, at: 3 },
        { icon: 'house', h: 'Bills back home', p: 'Storage, car insurance, rent.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Budgeting flights and hotels, but not daily spending, which is often the biggest line.', 'Assuming Medicare or a U S health plan covers you abroad.', 'Moving every few days for months. Costs and fatigue both climb.', 'And forgetting the bills at home while you are away: storage, car insurance, or rent you still pay.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'STAY <span style="color:var(--gold)">LONGER</span>',
      items: [{ icon: 'target', h: '$1,000 a year of travel ≈ $25,000 of FIRE number', col: GOLD },
        { icon: 'clock', h: 'Longer stays spread flights, unlock discounts', col: UP },
        { icon: 'house', h: 'Trips add on; full-time travel replaces housing', col: INFO },
        { icon: 'heart', h: 'Budget insurance and flights home', col: DN }],
      beats: ['So, remember. Every thousand dollars a year of travel adds about twenty-five thousand to your FIRE number.', 'Longer stays spread flight costs and unlock monthly discounts.', 'Trips from home add to your budget; full-time travel replaces housing.', 'And budget insurance and flights home as their own lines.'] },
  ],
});
