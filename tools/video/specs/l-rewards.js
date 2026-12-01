// Rewards cards without the trap (Banking & Cards · lesson 4). Restates the lesson (August 2026 average APR). Example: Ana,
// $34,800 a year. Checked: 2,900 × 12 = 34,800; × 2% = 696; dining + gas 6,600 × 3 = 19,800; travel 3,000 × 2 = 6,000;
// rest 25,200 × 1; 51,000 points; at 1¢: 510 − 95 = 415 (696 − 415 = 281); at 1.5¢: 765 − 95 = 670 (696 − 670 = 26);
// 2,500 × 22.4% = 560.
VIDEO({
  id: 'l-rewards', label: 'Banking & Cards · Lesson 4', url: 'firedbunny.com/lessons/rewards-cards-without-the-trap',
  endLine: 'Compare cards with your own spending in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Banking & Cards · lesson 4', title: ['REWARDS CARDS ', 'WITHOUT THE TRAP'], size: 150,
      sub: 'A small rebate on spending<br>you would <span style="color:var(--gold)">do anyway</span>',
      beats: ['Rewards are a small rebate on spending you would do anyway.', 'A year of carried interest wipes out a year of points.'] },

    { id: 'how', chap: 'How rewards work', type: 'cards', head: 'HOW <span style="color:var(--gold)">REWARDS WORK</span>',
      cards: [{ icon: 'percent', h: 'Flat cards', p: 'For example, 2% back on everything, no fee.', col: INFO, at: [0, .3] },
        { icon: 'globe', h: 'Travel cards', p: '3× dining and gas, 2× travel, 1× the rest. $95 a year.', col: GOLD, at: [1, .3] },
        { icon: 'coin', h: 'Point value', p: 'Often 1¢ as cash, sometimes more with partners.', col: UP, at: [2, .3] }],
      beats: ['Cards earn cash back or points on each dollar you spend. A flat card might pay two percent on everything.', 'A travel card pays more in bonus categories: one popular card earns three points per dollar on dining and gas, two on travel and one on everything else, for a ninety-five dollar fee.', 'A point is often worth a cent as cash, and can be worth more when moved to airline or hotel partners. A fee card wins only if you spend a lot in its bonus categories.'] },

    { id: 'trap', chap: 'The trap', type: 'formula', kick: 'Average APR on accounts paying interest, August 2026: about 22.4%', label: 'A $2,500 balance carried for a year',
      formula: '$2,500 × 22.4% ≈ $560', fsize: 130,
      lines: [{ html: 'More than most people earn in rewards', at: [0, 4] }, { html: 'Bonuses: never spend extra to hit the target', at: [1, .3] }],
      beats: ['Carry a twenty-five hundred dollar balance for a year at that rate, and you pay about five hundred sixty dollars: more than most people earn in rewards. Rewards only make sense if you pay the full statement balance every month.', 'Sign-up bonuses can be worth hundreds, but never spend extra just to hit the target. Each application is a hard inquiry, and new cards lower the average age of your accounts.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Ana spends $34,800 a year · rewards minus fees', max: 900, fmt: (v) => '$' + Math.round(v),
      items: [{ label: 'Flat 2% card', sub: 'no fee', v: 696, col: UP, at: [0, .4] }, { label: 'Travel card at 1¢', sub: '51,000 points − $95', v: 415, col: GOLD, at: [1, .3] }, { label: 'Travel card at 1.5¢', sub: 'via partners − $95', v: 670, col: INFO, at: [2, .3] }],
      notes: [{ html: 'A $2,500 balance all year: about <b style="color:var(--down)">$560</b> of interest wipes out most of either', at: [3, .3], top: 250 }],
      beats: ['Ana spends about twenty-nine hundred dollars a month. A flat two percent card earns six hundred ninety-six dollars a year, with no fee.', 'The travel card earns fifty-one thousand points. At a cent each, that is five hundred ten, minus the ninety-five dollar fee: four fifteen. The flat card wins.', 'Moving points to travel partners at a cent and a half makes them worth seven sixty-five, minus the fee: six seventy. Still slightly behind the flat card.', 'And if she carried a twenty-five hundred dollar balance all year, about five hundred sixty of interest would wipe out most of either card\'s rewards.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Carrying a balance', p: '20%+ interest cancels rewards.', col: DN, at: 1 },
        { icon: 'basket', h: 'Spending for points', p: 'Or for a sign-up bonus.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Fees for unused perks', p: 'Count only what you\'d spend anyway.', col: DN, at: 3 },
        { icon: 'coin', h: 'Best-case point values', p: 'When you redeem for cash.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Carrying a balance on a rewards card. Interest above twenty percent cancels the rewards many times over.', 'Spending more to chase points, or a sign-up bonus.', 'Paying an annual fee for credits and perks you would not have used anyway.', 'And valuing points at their best possible rate, when you actually redeem them for cash.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PAY IN FULL, <span style="color:var(--gold)">THEN EARN</span>',
      items: [{ icon: 'percent', h: 'Rewards: about 1% to 3%. Card interest: over 20%.', col: GOLD },
        { icon: 'check', h: 'Pay the full statement balance, or skip rewards cards', col: UP },
        { icon: 'scale', h: 'A fee card needs heavy bonus spending and good point use', col: INFO },
        { icon: 'globe', h: 'For travel: no foreign fee matters more than points', col: VIOLET }],
      beats: ['So, remember. Rewards are a rebate of roughly one to three percent of spending, while card interest averages over twenty percent a year.', 'Pay the full statement balance every month, or skip rewards cards until you can.', 'A fee card wins only with heavy bonus-category spending, and good point use.', 'And for travel, a card with no foreign transaction fee matters more than the points.'] },
  ],
});
