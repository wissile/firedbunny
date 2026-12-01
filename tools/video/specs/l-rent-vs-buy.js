// Rent or buy? (Home and Real Estate · lesson 1). Restates the lesson (Freddie Mac 7.40% on Oct 15, 2026, as the lesson cites
// it). Checked: 336,000 at 7.4%/30y = 2,326, at 5% = 1,804; year-1 interest 24,758 of 27,917; 2,326 + 350 + 175 + 350 = 3,201;
// − 2,100 = 1,101; 420,000 ÷ 25,200 = 16.7; 420,000 × 5% ÷ 12 = 1,750; 84,000 + 12,600 = 96,600.
VIDEO({
  id: 'l-rent-vs-buy', label: 'Home and Real Estate · Lesson 1', url: 'firedbunny.com/lessons/rent-or-buy',
  endLine: 'Run your own numbers in the rent or buy calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Home and Real Estate · lesson 1', title: ['RENT ', 'OR BUY?'], size: 230,
      sub: 'Renting is not throwing money away',
      beats: ['Renting is not throwing money away.', 'Compare the money neither path gets back, and how long you will stay.'] },

    { id: 'gone', chap: 'Money you never get back', type: 'versus', kick: 'Both paths have costs you never get back',
      left: { h: 'Renting', icon: 'receipt', col: INFO, at: 0, items: ['Rent', 'That is it'] },
      right: { h: 'Owning', icon: 'house', col: GOLD, at: 1, items: ['Interest, property tax, insurance', 'Upkeep: about 1% a year', 'Buying 2–5%, selling 5–6%, lost returns'] },
      beats: ['Rent is gone once you pay it. So are big parts of owning.', 'Mortgage interest, property tax, insurance, upkeep, buying and selling costs, and the return your down payment could have earned invested. Only principal paid down and price growth build wealth.'] },

    { id: 'tests', chap: 'Two quick tests', type: 'versus', kick: 'Two quick tests',
      left: { h: 'Price-to-rent', icon: 'scale', col: GOLD, at: 0, items: ['Price ÷ a year of rent', 'Under 15 leans buy, over 20 leans rent', 'Nationally ≈ 16 to 18 in 2026'] },
      right: { h: 'The 5% rule', icon: 'percent', col: INFO, at: 1, items: ['Price × 5% ÷ 12', '$420,000 → $1,750 a month', 'A floor, with rates above 7%'] },
      beats: ['Price-to-rent: the home\'s price divided by a year of rent for a similar place. Under about fifteen tends to favor buying, over about twenty favors renting. Nationally, it is roughly sixteen to eighteen.', 'The five percent rule: owning costs about five percent of the value a year, unrecovered. For a four hundred twenty thousand dollar home, that is seventeen fifty a month. If similar rent is less, renting is competitive.'] },

    { id: 'rates', chap: 'Interest rates', type: 'bars', kick: 'A $336,000 30-year loan · principal and interest a month', max: 3000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'At 5%', sub: 'buying pulls ahead after ~6 years', v: 1804, col: UP, at: [0, 4] }, { label: 'At 7.4%', sub: 'Oct 15, 2026 average', v: 2326, col: DN, at: [0, 2] }],
      notes: [{ html: 'Each 1-point rise: about <b style="color:var(--gold)">+$65 a month</b> per $100,000 borrowed', at: [1, .3], top: 250 }],
      beats: ['On October fifteenth, 2026, the average thirty-year rate was seven point four percent. A three hundred thirty-six thousand dollar loan costs twenty-three twenty-six a month at that rate, and eighteen oh four at five percent.', 'Each one-point rise adds about sixty-five dollars a month per hundred thousand borrowed. High rates push the answer toward renting, and do not bank on a refinance.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a $420,000 home at 7.4%, or rent a similar one for $2,100',
      steps: [{ n: 'UP FRONT', h: '$96,600', p: '$84,000 down + $12,600 closing.', col: GOLD, at: [0, .3] },
        { n: 'YEAR 1', h: '$3,158 of equity', p: 'Of $27,917 paid. The rest is interest.', col: DN, at: [1, .3] },
        { n: 'MONTHLY', h: '$3,201', p: '$1,101 more than rent.', col: DN, at: [2, .3] },
        { n: 'TESTS', h: 'Close call', p: 'Price-to-rent 16.7 · 5% rule $1,750.', col: INFO, at: [3, .3] },
        { n: 'YEAR 10', h: 'Renting ahead', p: 'By about $49,000, if invested.', col: UP, at: [4, .3] }],
      beats: ['You can rent for twenty-one hundred a month, or buy a similar home for four hundred twenty thousand, with eighty-four thousand down and about twelve thousand six hundred in closing costs.', 'The loan costs twenty-three twenty-six a month. In year one, only about thirty-one hundred of nearly twenty-eight thousand paid builds equity.', 'Add property tax, insurance and upkeep: owning takes about thirty-two hundred a month, eleven hundred more than rent.', 'Price-to-rent is sixteen point seven, and the five percent rule gives seventeen fifty. Both say: close call.', 'In the full model, the renter invests the difference. Selling in year ten, renting is about forty-nine thousand ahead, and at seven point four percent, buying never catches up.'] },

    { id: 'when', chap: 'When each wins', type: 'versus', kick: 'Rules of thumb',
      left: { h: 'Buying tends to win', icon: 'house', col: GOLD, at: 0, items: ['You stay 5 to 7 years or more', 'Steady income, emergency fund left', 'You value stability, and know its price'] },
      right: { h: 'Renting tends to win', icon: 'receipt', col: INFO, at: 1, items: ['You might move within a few years', 'Price-to-rent above about 20', 'Only if you invest the difference'] },
      beats: ['Buying tends to win when you stay at least five to seven years, long enough to earn back roughly ten percent in buying and selling costs, with steady income and an emergency fund left after closing.', 'Renting tends to win if you might move soon, or prices are high compared with rents. But only if you actually invest the difference.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Rent vs payment', p: 'Forgetting tax, insurance, upkeep, PMI.', col: DN, at: 1 },
        { icon: 'x', h: '"Throwing money away"', p: 'Interest and upkeep are gone too.', col: DN, at: 2 },
        { icon: 'clock', h: 'A 2–3 year stay', p: '10% in costs wipes out gains.', col: DN, at: 3 },
        { icon: 'cash', h: 'Spending the difference', p: 'Renting wins only if invested.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Comparing rent with the mortgage payment alone, and forgetting property tax, insurance, upkeep, HOA dues and PMI.', 'Saying rent is throwing money away, while interest, taxes and upkeep are also gone for good.', 'Buying for a two- or three-year stay, so about ten percent in buying and selling costs wipes out any gain.', 'And renting to invest the difference, then spending it.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'COMPARE THE <span style="color:var(--gold)">MONEY GONE</span>',
      items: [{ icon: 'scale', h: 'Compare unrecoverable costs, both ways', col: GOLD },
        { icon: 'percent', h: 'Price-to-rent under 15 leans buy, over 20 leans rent', col: INFO },
        { icon: 'up', h: 'High rates push toward renting', col: DN },
        { icon: 'clock', h: 'Under about 5 years, renting usually wins', col: UP }],
      beats: ['So, remember. Compare unrecoverable costs: interest, tax, insurance, upkeep and lost returns, against rent.', 'Price-to-rent under about fifteen leans buy, over about twenty leans rent, and the five percent rule is a fast second check.', 'High mortgage rates push the answer toward renting.', 'And under about five years, renting usually wins. Stability is a valid reason to buy. Just know what it costs.'] },
  ],
});
