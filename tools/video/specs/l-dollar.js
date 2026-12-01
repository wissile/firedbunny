// The dollar and global money (Oil, Metals & Geopolitics · lesson 5). Restates the lesson (DXY levels as the lesson cites
// them). Made-up example: $100B sales ($60B US, $40B abroad), 20% margin, dollar +10%, half of foreign costs abroad.
// Checked: 1 ÷ 1.10 = 0.909; 40 × 0.909 = 36.4; 96.4 (−3.6%); costs 80 = 64 US + 16 foreign; 16 × 0.909 = 14.5;
// 60 + 36.4 − 64 − 14.5 = 17.8 (−10.9%).
VIDEO({
  id: 'l-dollar', label: 'Oil, Metals & Geopolitics · Lesson 5', url: 'firedbunny.com/lessons/dollar-and-global-money',
  endLine: 'Try the currency math in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Oil, Metals & Geopolitics · lesson 5', title: ['THE DOLLAR AND ', 'GLOBAL MONEY'], size: 160,
      sub: 'A strong dollar shrinks<br>everything <span style="color:var(--gold)">earned abroad</span>',
      beats: ['A stronger dollar shrinks the dollar value of everything earned abroad.', 'A weaker dollar does the opposite.'] },

    { id: 'dxy', chap: 'The dollar index', type: 'formula', kick: 'The dollar against six major currencies · the euro is over half', label: 'The US Dollar Index (DXY)',
      formula: 'DXY ≈ 101.7', fsize: 150,
      lines: [{ html: '2025: about <b style="color:var(--down)">−9.5%</b>, its worst year since 2017', at: [0, 4] }, { html: '2026: a low near 95.3 in January, back above 101 by October', at: [1, .3] }],
      beats: ['The US Dollar Index tracks the dollar against six major currencies. The euro is more than half of it, followed by the yen, the pound, and the Canadian dollar. It was about one hundred one point seven on October twenty-first, 2026. In 2025, it fell about nine and a half percent.', 'In 2026, it bottomed near ninety-five in late January, and climbed back above one hundred one by October, as US yields rose and the Fed raised rates.'] },

    { id: 'why', chap: 'Why it moves', type: 'cards', head: 'WHY THE <span style="color:var(--gold)">DOLLAR MOVES</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Rate gaps', p: 'Higher US rates draw global money.', col: GOLD, at: [0, .3] },
        { icon: 'shield', h: 'Fear', p: 'In a panic, the world wants dollars.', col: INFO, at: [0, 2.6] },
        { icon: 'up', h: 'Growth', p: 'Faster US growth attracts capital.', col: UP, at: [0, 4.6] },
        { icon: 'warn', h: 'Policy doubts', p: 'Can push it down, as in 2025.', col: DN, at: [1, .3] }],
      beats: ['When US rates rise compared with other countries, global money earns more in dollars, so demand rises. In a global panic, investors want dollars and Treasuries. And a faster-growing US economy tends to attract capital.', 'But doubts about US policy can push the dollar down, as in 2025.'] },

    { id: 'strong', chap: 'Winners and losers', type: 'versus', kick: 'A strong dollar: who wins and who loses',
      left: { h: 'Hurt', icon: 'down', col: DN, at: 0, items: ['US companies\' foreign sales', 'Commodities priced in dollars, like gold', 'Emerging markets that borrowed in dollars'] },
      right: { h: 'Helped', icon: 'up', col: UP, at: 2, items: ['Americans buying imports', 'Foreign trips', 'A weak dollar flips each of these'] },
      beats: ['Big US companies sell abroad in euros, yen and pounds, then report in dollars. When the dollar rises, the same foreign sales convert into fewer dollars: a currency headwind.', 'A strong dollar also weighs on gold, and squeezes emerging markets that borrowed in dollars.', 'It makes imports and foreign trips cheaper for Americans. A weak dollar flips each of these.'] },

    { id: 'funds', lsize: 38, chap: 'International funds', type: 'formula', kick: 'An unhedged foreign fund earns two things', label: 'Your return in dollars',
      formula: '(1 + LOCAL) ÷ (1 + DOLLAR CHANGE) − 1', fsize: 92,
      lines: [{ html: 'Hedged funds cancel most of the currency move, for a small cost', at: [1, .3] }],
      beats: ['An unhedged foreign fund earns the return of its stocks in their own currency, plus the change in that currency against the dollar. Your return in dollars is one plus the local return, divided by one plus the dollar\'s change, minus one.', 'Hedged funds use contracts to cancel most of the currency move, for a small cost.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a made-up US multinational · the dollar rises 10% · billions of dollars', max: 45, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Foreign sales', sub: '$40B before', v: 36.4, col: INFO, at: [0, 3], fmt: (v) => '$' + v.toFixed(1) + 'B' }, { label: 'Profit before', sub: '20% of $100B', v: 20, col: '#56627e', at: [0, 0.4] }, { label: 'Profit after', sub: 'about −10.9%', v: 17.8, col: DN, at: [3, 0.3] }],
      notes: [{ html: 'Total sales $96.4B: <b style="color:var(--down)">−3.6%</b>, without losing a customer', at: [2, 0.3], until: [3, 0], top: 250 }, { html: 'Half its foreign costs are paid abroad too: a natural hedge', at: [3, 3], top: 250 }],
      beats: ['The company sells a hundred billion dollars a year, forty of it abroad, with a twenty percent margin.', 'The dollar rises ten percent, so each unit of foreign currency buys about ninety-one cents, and the same foreign sales count as thirty-six point four billion.', 'Total sales fall three point six percent, without losing a single customer.', 'Half the costs of those foreign sales are also paid abroad, which softens the hit. Still, profit falls to about seventeen point eight billion: down about eleven percent, while the business itself did not change.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'Headwind = weak business', p: 'Check constant-currency growth.', col: DN, at: 1 },
        { icon: 'globe', h: 'Unhedged surprises', p: 'A strong dollar can erase a good year.', col: DN, at: 2 },
        { icon: 'shield', h: '"It always rises in a crisis"', p: 'It fell about 9.5% in 2025.', col: DN, at: 3 },
        { icon: 'eye', h: 'Currency bets', p: 'Hard to predict. Diversify.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading a currency headwind as a weaker business. Check constant-currency growth in the earnings report.', 'Forgetting that an unhedged international fund carries currency risk: a strong dollar can turn a good year abroad into a loss for you.', 'Assuming the dollar always rises in a crisis. In 2025 it fell about nine and a half percent.', 'And betting heavily on currency forecasts. Exchange rates are hard to predict, so diversify instead.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'WATCH <span style="color:var(--gold)">THE DOLLAR</span>',
      items: [{ icon: 'cash', h: 'DXY: the dollar vs six currencies, about 101.7 in October 2026', col: GOLD },
        { icon: 'percent', h: 'Higher US rates and fear lift it. Policy doubts can sink it.', col: INFO },
        { icon: 'globe', h: 'A strong dollar shrinks foreign sales and unhedged funds', col: DN },
        { icon: 'gem', h: 'Gold often moves opposite to the dollar', col: UP }],
      beats: ['So, remember. The dollar index tracks the dollar against six major currencies, and was about one hundred one point seven in October 2026.', 'Higher US interest rates and global fear usually lift it. Policy doubts and Fed cuts can push it down.', 'A strong dollar shrinks the dollar value of foreign sales, and of unhedged foreign funds.', 'And commodities priced in dollars, such as gold, often move opposite to the dollar.'] },
  ],
});
