// Travel money with no foreign fees (Banking & Cards · lesson 3). Restates the lesson. Example: Sam, two weeks in Lisbon.
// Checked: 3,500 × 3% = 105; 1,050 × 5% ≈ 53; 6 × (5 + 4) = 54; 800 × 3% = 24; 105 + 53 + 54 + 24 = 236; 3 × 4 = 12.
VIDEO({
  id: 'l-travel-money', label: 'Banking & Cards · Lesson 3', url: 'firedbunny.com/lessons/travel-money-with-no-foreign-fees',
  endLine: 'Set up your travel cards with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Banking & Cards · lesson 3', title: ['TRAVEL MONEY WITH ', 'NO FOREIGN FEES'], size: 139,
      sub: 'Two cards and one word: <span style="color:var(--gold)">"local"</span>',
      beats: ['Travel fees hide in three places: the card, the ATM, and the exchange rate.', 'A two-card setup and one word, local, removes almost all of them.'] },

    { id: 'three', chap: 'Three fees', type: 'cards', head: 'WHERE THE <span style="color:var(--down)">FEES HIDE</span>',
      cards: [{ icon: 'card', h: 'The card', p: 'A foreign transaction fee of about 3%. Many cards charge none.', col: DN, at: [0, .3] },
        { icon: 'cash', h: '"Pay in dollars?"', p: 'Dynamic currency conversion: a worse rate. Say no.', col: DN, at: [1, .3] },
        { icon: 'bank', h: 'The ATM', p: 'Bank fee, FX fee, owner\'s fee, its own conversion.', col: DN, at: [2, .3] }],
      beats: ['Many credit cards add a foreign transaction fee, typically about three percent, to every purchase in another currency. On a thirty-five hundred dollar trip, that is a hundred five dollars. Plenty of cards charge none.', 'Shops and ATMs abroad often offer to charge you in US dollars. That is dynamic currency conversion, and its rate is usually considerably worse. Always choose the local currency.', 'And ATMs: your bank may charge a fee per withdrawal, plus a foreign exchange fee, the ATM owner may add a surcharge, and the machine may offer its own conversion. Decline it.'] },

    { id: 'setup', chap: 'A simple setup', type: 'timeline', kick: 'A simple setup', head: 'TWO CARDS, <span style="color:var(--gold)">PLUS A BACKUP</span>',
      steps: [{ n: 'PURCHASES', h: 'A credit card', p: 'No foreign transaction fee.', col: UP, at: [0, .3] },
        { n: 'CASH', h: 'A debit card', p: 'Low or no ATM and FX fees. Fewer, larger withdrawals.', col: INFO, at: [0, 2.4] },
        { n: 'BACKUP', h: 'A second card', p: 'Kept in a different place.', col: GOLD, at: [0, 4.6] },
        { n: 'HOME', h: 'Pay in full', p: 'No interest on the trip.', col: VIOLET, at: [1, .3] }],
      beats: ['A credit card with no foreign transaction fee for purchases. A debit card with low or no ATM and foreign fees, for cash, used for fewer, larger withdrawals. And a backup card kept in a different place, in case one is lost or blocked.', 'Then pay the card in full when you get home. And skip airport currency counters.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Sam\'s two weeks in Lisbon · $3,500 by card, $800 in cash', max: 300, fmt: (v) => '$' + Math.round(v),
      items: [{ label: '3% card fee', sub: 'on $3,500', v: 105, col: DN, at: [0, .4] }, { label: '"Dollars, please"', sub: '≈ 5% on $1,050', v: 53, col: FLAME, at: [1, .3] }, { label: '6 ATM visits', sub: '$5 bank + $4 owner', v: 54, col: DN, at: [2, .3] }, { label: '3% on cash', sub: 'on $800', v: 24, col: '#a8505a', at: [2, 3] }],
      notes: [{ html: 'Total: <b style="color:var(--down)">$236</b> · next trip, the right cards: <b style="color:var(--up)">$12</b>', at: [3, .3], top: 250 }],
      beats: ['Sam\'s card charges three percent on foreign purchases: a hundred five dollars.', 'He says dollars for about a thousand fifty of payments, and the worse rate costs about fifty-three more.', 'His bank charges five dollars per withdrawal, the ATM owner four, over six withdrawals: fifty-four dollars. Plus three percent on his cash: twenty-four.', 'Total fees: two hundred thirty-six dollars. Next trip, with a no-fee card, always paying in euros, and three fee-free withdrawals, only the owners\' fees are left: twelve dollars.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cash', h: '"Pay in dollars"', p: 'It feels familiar. The rate is worse.', col: DN, at: 1 },
        { icon: 'card', h: 'A 3% card', p: 'On every foreign purchase.', col: DN, at: 2 },
        { icon: 'bank', h: 'Many small withdrawals', p: 'Fixed fees every time.', col: DN, at: 3 },
        { icon: 'lock', h: 'One card only', p: 'Lost or frozen: no money.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing pay in dollars because it feels familiar. The exchange rate is usually considerably worse.', 'Packing only a card that charges three percent on every foreign purchase.', 'Taking many small ATM withdrawals, and paying the fixed fees every time.', 'And traveling with one card. If it is lost or frozen, you have no money.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ALWAYS <span style="color:var(--gold)">LOCAL</span>',
      items: [{ icon: 'card', h: 'A credit card with no foreign transaction fee', col: UP },
        { icon: 'globe', h: 'Pay in the local currency. Decline conversion.', col: GOLD },
        { icon: 'bank', h: 'A no-fee debit card, fewer larger withdrawals', col: INFO },
        { icon: 'lock', h: 'A backup card, kept somewhere else', col: VIOLET }],
      beats: ['So, remember. Use a credit card with no foreign transaction fee for purchases.', 'Always pay in the local currency, and decline dynamic currency conversion at shops and ATMs.', 'Use a debit card with no foreign ATM or exchange fees, and take fewer, larger withdrawals.', 'And carry a backup card, kept somewhere else.'] },
  ],
});
