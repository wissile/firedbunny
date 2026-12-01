// Van, RV, trailer or house? (Where Will You Live? · lesson 2). Restates the lesson (ranges reported by full-timers). Checked:
// 60,000 × 0.9^4 = 39,366; 20,634 ÷ 48 = 430; 10,000 ÷ 17 × 3.30 ÷ 12 = 162; 430 + 160 + 480 + 165 + 175 + 175 = 1,585; 2,225 −
// 1,585 = 640/month (lesson: 7,670 a year); × 25 ≈ 190,000.
VIDEO({
  id: 'l-van-life', label: 'Where Will You Live? · Lesson 2', url: 'firedbunny.com/lessons/van-rv-trailer-or-house',
  endLine: 'Price your own rig in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Where Will You Live? · lesson 2', title: ['VAN, RV, TRAILER ', 'OR HOUSE?'], size: 150,
      sub: 'Cheaper only if you <span style="color:var(--gold)">buy used and drive slowly</span>',
      beats: ['A home on wheels swaps rent for fuel, campsites, repairs and lost value.', 'It is cheaper only if you buy used, and drive slowly.'] },

    { id: 'value', lsize: 38, chap: 'The hidden rent', type: 'formula', kick: 'The hidden rent: lost value', label: 'A $60,000 van losing about 10% a year',
      formula: '$60,000 → $39,400', fsize: 130,
      lines: [{ html: 'After four years: about <b style="color:var(--down)">$430 a month</b>, with no bill', at: [0, 4] }, { html: 'Trailers and motorhomes: often −20% to −30% in the first years', at: [1, .3] }],
      beats: ['A van or motorhome loses value every year you own it: a real cost, even though no bill arrives. A sixty thousand dollar van losing about ten percent a year is worth about thirty-nine thousand four hundred after four years: roughly four hundred thirty a month.', 'Trailers and motorhomes often lose twenty to thirty percent in the first few years, so a lightly used one can be the best buy.'] },

    { id: 'costs', chap: 'Fuel, sleep, home state', type: 'cards', head: 'FUEL, SLEEP, <span style="color:var(--gold)">HOME STATE</span>', perRow: 4, height: 420,
      cards: [{ icon: 'oil', h: 'Fuel', p: '17 mpg, 10,000 miles: ≈ $160 a month.', col: GOLD, at: [0, .3] },
        { icon: 'house', h: 'Campsites', p: 'Monthly rates, or free public land for ≈ 2 weeks.', col: INFO, at: [0, 3.4] },
        { icon: 'flag', h: 'Domicile', p: 'Florida, South Dakota, Texas: no income tax.', col: UP, at: [1, .3] },
        { icon: 'heart', h: 'Health networks', p: 'Local plans may skip routine care elsewhere.', col: DN, at: [1, 3.4] }],
      beats: ['At seventeen miles per gallon, ten thousand miles a year is about one sixty a month of fuel. The cheapest nomads move slowly. Free camping on public land costs little, but stays are usually limited to about two weeks.', 'Full-timers still need a legal home state. And marketplace plans are sold by that state, so a routine checkup far away may not be covered.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · four years in a $60,000 used van · 10,000 miles a year · a month', max: 3000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Small-town rental', sub: 'with one car', v: 2225, col: DN, at: [2, .3] }, { label: 'The van', sub: 'value, fuel, sites, upkeep', v: 1585, col: UP, at: [1, .3] }],
      notes: [{ html: 'About <b style="color:var(--up)">$640 a month</b> saved: ≈ $190,000 off a FIRE number at 4%', at: [2, 3], top: 250 }],
      beats: ['Lost value is about four thirty a month, fuel about one sixty, and paying for a campsite forty percent of nights about four eighty.', 'Insurance, repairs, internet, mail and phone bring the total to about fifteen eighty-five a month.', 'A small-town rental with one car would cost about twenty-two twenty-five. The van saves about six forty a month: roughly one hundred ninety thousand off a FIRE number. It wins because it was bought used, and moves slowly.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: 'Forgetting lost value', p: 'Thousands a year.', col: DN, at: 1 },
        { icon: 'gem', h: 'A new $150K build', p: 'Rent one for weeks first.', col: DN, at: 2 },
        { icon: 'heart', h: 'Domicile, unchecked', p: 'How do its plans travel?', col: DN, at: 3 },
        { icon: 'warn', h: 'No repair fund', p: 'A breakdown, plus a hotel.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Counting fuel and campsites, but forgetting the vehicle loses thousands of dollars of value every year.', 'Buying a new hundred fifty thousand dollar build for a lifestyle you have not tried.', 'Choosing a home state without checking how its health plans work far from home.', 'And no repair fund. A breakdown can cost thousands, and leave you paying for a hotel while you wait.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BUY USED, <span style="color:var(--gold)">GO SLOW</span>',
      items: [{ icon: 'down', h: 'Lost value is the hidden rent: buy used, keep it', col: DN },
        { icon: 'clock', h: 'Drive less, stay longer', col: UP },
        { icon: 'flag', h: 'Your domicile sets taxes, license and health network', col: GOLD },
        { icon: 'shield', h: 'Keep a repair fund, and an exit plan', col: INFO }],
      beats: ['So, remember. Lost value is the hidden rent of a vehicle home: buy used, and keep it longer.', 'Driving less and staying longer in each place are the biggest monthly savings.', 'Your home state decides your taxes, license, insurance and health plan network.', 'And keep a repair fund, and a plan for when you stop.'] },
  ],
});
