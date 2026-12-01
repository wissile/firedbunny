// Private client perks and their real cost (Banking & Cards · lesson 2). Restates the lesson (Chase's 2026 perk list, as the
// lesson cites it). Example: Leo, $30,000 cash + $150,000 index funds. Checked: 80 + 60 = 140; 5,000 × 3% = 150; 3 × 25 = 75;
// 140 + 150 + 75 = 365; 30,000 × 3.79% = 1,137; 5,000 × 3.79% ≈ 190; 365 − 1,137 = −772; 365 − 190 = +175.
VIDEO({
  id: 'l-private-client', label: 'Banking & Cards · Lesson 2', url: 'firedbunny.com/lessons/private-client-perks-and-their-real-cost',
  endLine: 'Tally your own perks in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Banking & Cards · lesson 2', title: ['PRIVATE CLIENT PERKS ', 'AND THEIR REAL COST'], size: 115,
      sub: 'Almost every fee waived.<br>The price: <span style="color:var(--gold)">interest your cash could earn</span>.',
      beats: ['Private Client waives almost every bank fee, at home and abroad.', 'Its real price is the interest your cash could have earned.'] },

    { id: 'perks', chap: 'The perks', type: 'cards', head: 'THE PERKS · <span style="color:var(--gold)">$35 A MONTH, WAIVED AT $150,000</span>', perRow: 4, height: 420,
      cards: [{ icon: 'cash', h: 'ATMs worldwide', p: 'No Chase fee, and the owner\'s fee refunded.', col: UP, at: [0, 3] },
        { icon: 'globe', h: 'No FX fee', p: 'On cash and debit purchases abroad.', col: INFO, at: [1, .3] },
        { icon: 'plug', h: 'Free wires', p: 'Incoming and outgoing. The other bank may charge.', col: GOLD, at: [2, .3] },
        { icon: 'user', h: 'A banker', p: 'And a J.P. Morgan advisor, 24/7 service.', col: VIOLET, at: [2, 3] }],
      beats: ['The checking account costs thirty-five dollars a month, unless your linked deposits and qualifying investments average a hundred fifty thousand or more. It has no ATM fees worldwide: Chase charges nothing, and refunds the owner\'s fee.', 'And no foreign exchange fee on cash or debit purchases.', 'No Chase fee on wires, a dedicated banker, and a J P Morgan advisor. No airport lounges or travel credits come with the bank account: those belong to credit cards.'] },

    { id: 'cost', chap: 'The real cost', type: 'cards', head: 'THE <span style="color:var(--down)">REAL COST</span>',
      cards: [{ icon: 'percent', h: 'Interest given up', p: '0.01% instead of ≈ 3.8% to 4.3%. Usually the biggest.', col: DN, at: [0, .3] },
        { icon: 'receipt', h: 'Advisory fees', p: 'Get every fee in writing. Compare with index funds.', col: GOLD, at: [0, 3.4] },
        { icon: 'warn', h: 'Product pressure', p: 'Annuities and managed accounts can be costly.', col: DN, at: [1, .3] }],
      beats: ['The real cost is the interest given up on cash kept at one hundredth of a percent, instead of nearly four percent elsewhere. Plus advisory fees, if an advisor manages your money: ask for every fee in writing.', 'And product pressure: a dedicated banker also sells. Annuities, managed accounts and insurance can carry high fees. A fee-only fiduciary can give a second opinion.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · is it worth it for Leo? · a year of perks vs interest given up', max: 1500, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Perks he uses', sub: 'ATMs, FX, debit, 3 wires', v: 365, col: UP, at: [0, 4] }, { label: '$30,000 idle', sub: '0.01% vs ≈ 3.8%', v: 1137, col: DN, at: [1, .3] }, { label: '$5,000 idle', sub: 'the rest invested', v: 190, col: GOLD, at: [2, .3] }],
      notes: [{ html: '$30,000 idle: about <b style="color:var(--down)">−$772</b> a year · $5,000 idle: about <b style="color:var(--up)">+$175</b>', at: [2, 3], top: 250 }],
      beats: ['Leo takes ten ATM withdrawals abroad a year, spends five thousand abroad on his debit card, and sends three wires. Those perks are worth about three hundred sixty-five dollars a year.', 'But his thirty thousand of cash earns one hundredth of a percent instead of three point eight: about eleven hundred thirty-seven dollars of interest given up.', 'If he keeps only five thousand in cash and invests the rest at J P Morgan, that drops to about a hundred ninety. Then the account is worth about a hundred seventy-five dollars a year to him.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'book', h: 'The perk list', p: 'Count what you actually use.', col: DN, at: 1 },
        { icon: 'bank', h: 'Big idle cash', p: 'Investments count just as well.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Yes to managed accounts', p: 'Without fees in writing.', col: DN, at: 3 },
        { icon: 'house', h: '"The mortgage discount"', p: 'Any customer with the balance gets it.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Judging the tier by its perk list, instead of what you actually use in a year.', 'Keeping big cash balances at one hundredth of a percent to stay qualified, when investments count just as well.', 'Saying yes to managed accounts or annuities without asking for every fee in writing.', 'And thinking the mortgage discount is a Private Client perk. Any Chase customer with the same balances gets it.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'KEEP THE CASH <span style="color:var(--gold)">PART SMALL</span>',
      items: [{ icon: 'globe', h: 'No ATM fees worldwide, no FX on debit, free wires', col: UP },
        { icon: 'cash', h: '$35 a month, waived at $150,000, investments included', col: GOLD },
        { icon: 'percent', h: 'The real cost: interest on bank cash, plus advisory fees', col: DN },
        { icon: 'plug', h: 'Worth it for travelers and wire senders with little idle cash', col: INFO }],
      beats: ['So, remember. Private Client waives ATM fees worldwide, with refunds, foreign exchange fees on debit and cash, and wire fees.', 'The thirty-five dollar monthly fee is waived at a hundred fifty thousand dollar average balance, investments included.', 'Its real cost is the interest your bank cash could have earned, plus any advisory fees you accept.', 'So it is worth it for travelers and frequent wire senders who keep the cash part small.'] },
  ],
});
