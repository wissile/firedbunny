// 0% APR and balance transfers (Debt & Credit · lesson 3). Restates the lesson. Example: $8,000 at 22.36% to 0% for 18
// months, 3% fee. Checked: 8,000 × 3% = 240; 8,240 ÷ 18 = 457.78; 8,000 × 22.36% ÷ 12 ≈ 149 in month one; 1,770 − 240 = 1,530;
// 350 × 18 = 6,300; 8,240 − 6,300 = 1,940.
VIDEO({
  id: 'l-balance-transfer', label: 'Debt & Credit · Lesson 3', url: 'firedbunny.com/lessons/0-percent-apr-and-balance-transfers',
  endLine: 'Check your own transfer in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Debt & Credit · lesson 3', title: ['0% APR AND ', 'BALANCE TRANSFERS'], size: 160,
      sub: 'High interest for a one-time fee,<br>if you <span style="color:var(--gold)">beat the clock</span>',
      beats: ['A zero percent transfer swaps high interest for a one-time fee.', 'It only works if you clear the balance before the clock runs out.'] },

    { id: 'how', chap: 'How it works', type: 'formula', kick: 'A new card pays off the old one · best offers in October 2026: 15 to 21 months at 0%', label: 'The fee, paid once',
      formula: '3% OF $8,000 = $240', fsize: 130,
      lines: [{ html: 'Usually 3% to 5%, added to the balance on day one', at: [0, 4] }, { html: 'Staying at 22%: about <b style="color:var(--down)">$150</b> of interest in month one alone', at: [1, .3] }],
      beats: ['You open a card with a zero percent intro APR on balance transfers, and it pays off your old card. You pay a fee, usually three to five percent of the amount moved, added to the balance on day one.', 'On eight thousand dollars, a three percent fee is two hundred forty, paid once. Staying at twenty-two percent would cost about a hundred fifty in the first month alone.'] },

    { id: 'number', chap: 'The one number', type: 'formula', kick: 'The monthly payment that clears it in time', label: '(Balance + fee) ÷ months at 0%',
      formula: '$8,240 ÷ 18 = $458 A MONTH', fsize: 110,
      lines: [{ html: 'Set it up as an <b style="color:var(--gold)">automatic payment</b>', at: [0, 4] }, { html: 'Whatever is left at the end starts charging the regular rate', at: [0, 6.4] }],
      beats: ['Divide the balance plus the fee by the months at zero percent. For eight thousand with a two hundred forty dollar fee and eighteen months, that is four fifty-eight a month. Set it up as an automatic payment, because whatever is left when the promo ends starts charging the regular rate.'] },

    { id: 'fine', chap: 'The fine print', type: 'cards', head: 'THE <span style="color:var(--gold)">FINE PRINT</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bank', h: 'Not the same bank', p: 'Transfers between one issuer\'s cards usually fail.', col: INFO, at: [0, .3] },
        { icon: 'cal', h: 'A deadline', p: 'Transfers within the first 60–120 days.', col: GOLD, at: [0, 2.6] },
        { icon: 'card', h: 'No shopping on it', p: 'Purchases may charge interest.', col: DN, at: [0, 4.6] },
        { icon: 'sliders', h: 'A lower limit', p: 'Move the highest-rate debt first.', col: VIOLET, at: [1, .3] }],
      beats: ['You generally cannot transfer between two cards from the same issuer. The zero percent usually applies only to transfers made in the first sixty to a hundred twenty days. And on some cards, new purchases charge interest, so do not shop on the transfer card.', 'The limit you get may be lower than your balance, so move the highest-rate debt first. A second transfer is a backup, not the plan: another fee, approval and inquiry.'] },

    { id: 'deferred', chap: 'Deferred interest', type: 'versus', kick: '$5,000 financed, $1,000 left at the end of the promo',
      left: { h: 'Deferred interest', icon: 'warn', col: DN, at: 0, items: ['"No interest if paid in full in 12 months"', 'Store cards and medical financing', 'Charges a year of interest on $5,000'] },
      right: { h: 'A true 0% intro APR', icon: 'check', col: UP, at: 1, items: ['Only what remains starts charging', 'Interest on the $1,000 left'] },
      beats: ['Store cards and medical financing often say no interest if paid in full in twelve months. That is deferred interest: if even a dollar is left at the deadline, they charge all the interest back to day one, on the original amount.', 'A true zero percent intro APR only charges interest on what remains after the promo ends.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $8,000 at 22.36%, paying $458 a month · what it costs', max: 2500, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Stay put', sub: '22 months of interest', v: 1770, col: DN, at: [0, .4] }, { label: 'Transfer', sub: 'the 3% fee', v: 240, col: UP, at: [0, 2.6] }],
      notes: [{ html: 'You save about <b style="color:var(--up)">$1,530</b>. At only $350 a month, $1,940 would be left at month 18.', at: [1, .3], top: 250 }],
      beats: ['Staying put and paying four fifty-eight a month at twenty-two percent takes twenty-two months, and about seventeen seventy in interest. With the transfer, you pay two hundred forty in total.', 'You save about fifteen hundred thirty dollars. But if you could only pay three fifty a month, nineteen forty would be left at month eighteen, and start charging the regular rate.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'card', h: 'Refilling the old card', p: 'Now you have two balances.', col: DN, at: 1 },
        { icon: 'clock', h: 'Minimums only', p: 'Most is left when the promo ends.', col: DN, at: 2 },
        { icon: 'basket', h: 'Shopping on it', p: 'Interest from day one.', col: DN, at: 3 },
        { icon: 'warn', h: 'Deferred = 0%', p: 'It charges everything back.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Moving the balance, then running the old card back up. Now you have two balances.', 'Paying only the minimum on the new card, and hitting the end of the promo with most of the balance left.', 'Using the transfer card for new purchases that charge interest from day one.', 'And treating a store card\'s deferred-interest promo like a true zero percent APR.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BEAT <span style="color:var(--gold)">THE CLOCK</span>',
      items: [{ icon: 'receipt', h: 'High interest for a one-time fee of 3% to 5%', col: GOLD },
        { icon: 'cal', h: '(Balance + fee) ÷ months at 0%. Automate it.', col: UP },
        { icon: 'bank', h: 'Different bank, within the first months', col: INFO },
        { icon: 'warn', h: 'Deferred interest charges everything back. True 0% doesn\'t.', col: DN }],
      beats: ['So, remember. A transfer trades high interest for a one-time fee of about three to five percent.', 'The payment that clears it in time is the balance plus fee, divided by the months at zero percent. Automate it.', 'Transfers usually cannot go between two cards from the same bank, and must happen within the first months.', 'And deferred interest charges everything back if any balance is left. A true zero percent APR does not.'] },
  ],
});
