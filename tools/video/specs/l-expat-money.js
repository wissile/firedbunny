// Banks, brokers and PFICs abroad (Retiring Abroad · lesson 3). Restates the lesson (2026 expatriation figures as the lesson cites
// them). Checked: 3,000 × 1.12 = 3,360; × 1.25 = 3,750; × 1.00 = 3,000; 3,360 × 12 = 40,320 = 4.0% of 1M; 15% × 40,320 = 6,048.
VIDEO({
  id: 'l-expat-money', label: 'Retiring Abroad · Lesson 3', url: 'firedbunny.com/lessons/banks-brokers-and-pfics-abroad',
  endLine: 'Set up the boring version in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retiring Abroad · lesson 3', title: ['BANKS, BROKERS ', 'AND PFICS ABROAD'], size: 148,
      sub: 'The wrong local fund <span style="color:var(--down)">costs far more</span><br>than any bank fee',
      beats: ['Sort out your broker, bank and investments before you move.', 'The wrong local fund can cost far more than any bank fee.'] },

    { id: 'setup', chap: 'Broker and bank', type: 'cards', head: 'BEFORE <span style="color:var(--gold)">YOU MOVE</span>',
      cards: [{ icon: 'bank', h: 'Ask your broker', p: 'Some limit fund buys with a foreign address.', col: INFO, at: [0, .3] },
        { icon: 'lock', h: 'No fake address', p: 'It can break the account terms.', col: DN, at: [0, 3.4] },
        { icon: 'globe', h: 'A local bank', p: 'Expect FATCA forms. Watch exchange markups.', col: GOLD, at: [1, .3] }],
      beats: ['Some U S brokers limit what you can do with a foreign address, like buying new funds. Ask before you move. And tell the truth about where you live: a U S address you do not really use can break the account terms.', 'You will need a local bank account. Expect extra forms, and compare exchange rates with the mid-market rate.'] },

    { id: 'pfic', chap: 'The PFIC trap', type: 'versus', kick: 'Most non-U.S. funds are PFICs to U.S. tax law',
      left: { h: 'Local funds', icon: 'x', col: DN, at: 0, items: ['Even European UCITS from U.S. firms', 'A Form 8621 for each one', 'Top rate plus an interest charge'] },
      right: { h: 'U.S.-domiciled', icon: 'check', col: UP, at: 1, items: ['Funds like VT or VTI', 'Or individual stocks and bonds', 'No Form 8621'] },
      beats: ['To U S tax law, most non-U S mutual funds and E T Fs are passive foreign investment companies. Each needs its own form, and the default rules tax gains at the top rate plus an interest charge.', 'The simple rule: keep investing through U S-domiciled funds, or individual stocks and bonds.'] },

    { id: 'fx', chap: 'Currency risk', type: 'bars', kick: '€3,000 a month, paid from dollar savings', max: 5000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: '$1.00 per euro', sub: 'a strong dollar', v: 3000, col: UP, at: [0, 2] }, { label: '$1.12 per euro', sub: 'the example rate', v: 3360, col: INFO, at: [0, .3] }, { label: '$1.25 per euro', sub: 'a weak dollar', v: 3750, col: DN, at: [0, 3.6] }],
      notes: [{ html: 'Keep a buffer of <b style="color:var(--gold)">10–20%</b> of a year\'s spending, or some savings in euros', at: [1, .3], top: 250 }],
      beats: ['At one twelve per euro, three thousand euros a month costs about thirty-three sixty dollars. At one dollar, three thousand. At one twenty-five, thirty-seven fifty.', 'A buffer of ten to twenty percent of a year\'s spending, or some savings in the local currency, softens the swings.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Ana moves to Porto with $1,000,000 at a U.S. broker',
      steps: [{ n: 'BROKER', h: 'One that serves expats', p: 'Hers limited new fund buys.', col: INFO, at: [0, .3] },
        { n: 'FUND', h: 'VT, not a local fund', p: 'No PFIC, no Form 8621.', col: UP, at: [1, .3] },
        { n: 'BANK', h: '€20,000 local', p: 'Over $10,000: an FBAR each year.', col: GOLD, at: [2, .3] },
        { n: 'SPEND', h: '≈ $40,320 a year', p: '4% of $1M, with a euro buffer.', col: UP, at: [3, .3] }],
      beats: ['Her broker limits new fund purchases with a foreign address, so she opens an account with one that serves Americans abroad.', 'She keeps her money in a U S-domiciled world fund, and says no to the local bank\'s European fund.', 'She keeps twenty thousand euros in a Portuguese bank, so she files an F B A R each year.', 'She needs three thousand euros a month: a four percent withdrawal. And she keeps a fifteen percent buffer in euros.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'The bank\'s fund', p: 'Almost always a PFIC.', col: DN, at: 1 },
        { icon: 'lock', h: 'A fake U.S. address', p: 'To hide the move.', col: DN, at: 2 },
        { icon: 'cash', h: 'Ignoring currency', p: 'Moving day isn\'t forever.', col: DN, at: 3 },
        { icon: 'heart', h: 'Skipping Part B', p: 'Without knowing the penalty.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Buying a local fund because the bank suggests it.', 'Keeping a fake U S address, so the broker does not notice the move.', 'Ignoring currency risk because the rate looks fine on moving day.', 'And skipping Medicare Part B at sixty-five, without knowing the penalty if you return. And never renounce citizenship without a specialist.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">BORING SETUP</span>',
      items: [{ icon: 'bank', h: 'Ask your broker before you move', col: INFO },
        { icon: 'check', h: 'U.S.-domiciled funds: no PFICs', col: UP },
        { icon: 'receipt', h: 'FATCA forms, and an FBAR over $10,000', col: GOLD },
        { icon: 'cash', h: 'A 10–20% currency buffer', col: VIOLET }],
      beats: ['So, remember. Ask your broker about foreign addresses before you move.', 'Stick to U S-domiciled funds, or individual stocks and bonds: most foreign funds are PFICs.', 'Expect FATCA forms at local banks, and file an F B A R when foreign accounts top ten thousand dollars.', 'And keep a currency buffer of ten to twenty percent of a year\'s spending.'] },
  ],
});
