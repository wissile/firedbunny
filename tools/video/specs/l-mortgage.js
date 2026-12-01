// Mortgage basics (Home and Real Estate · lesson 2). Restates the lesson (Freddie Mac rates on Oct 15, 2026, as the lesson cites
// them). Checked: 336,000 at 7.4%/30y = 2,326, interest 501,503; at 6.71%/15y = 2,966, interest 197,853; +$200 → 23y 4m, saves
// 132,489; refi 380,000 at 7.8%/27y = 2,815 → 6.5%/30y = 2,402, saves 413; 7,600 ÷ 413 = 18.4 months.
VIDEO({
  id: 'l-mortgage', label: 'Home and Real Estate · Lesson 2', url: 'firedbunny.com/lessons/mortgage-basics',
  endLine: 'Try your own loan in the mortgage calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Home and Real Estate · lesson 2', title: ['MORTGAGE ', 'BASICS'], size: 220,
      sub: 'Mostly interest <span style="color:var(--gold)">at first</span>',
      beats: ['A mortgage payment is mostly interest at first.', 'The rate, the term and every extra dollar change what your home really costs.'] },

    { id: 'piti', chap: 'What you pay for', type: 'cards', head: 'P·I·T·I, <span style="color:var(--gold)">PLUS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'house', h: 'Principal', p: 'Paying down the loan.', col: UP, at: [0, 2] },
        { icon: 'percent', h: 'Interest', p: 'Charged on what you still owe.', col: DN, at: [0, 3.4] },
        { icon: 'building', h: 'Taxes', p: 'Property tax, often via escrow.', col: GOLD, at: [0, 4.8] },
        { icon: 'shield', h: 'Insurance', p: 'Plus PMI under 20% down, and HOA dues.', col: INFO, at: [0, 6] }],
      beats: ['Lenders talk about P I T I: principal, interest, property taxes and home insurance, often collected into an escrow account. Add PMI if you put less than twenty percent down, and HOA dues if the home has them.', 'Every payment is the same size, but interest is charged on what you still owe. On a three hundred thirty-six thousand dollar loan at seven point four percent, about eighty-nine percent of year one\'s payments is interest.'] },

    { id: 'term', chap: '15 or 30 years', type: 'versus', kick: 'Borrowing $336,000 · rates on October 15, 2026',
      left: { h: '30 years at 7.40%', icon: 'clock', col: GOLD, at: 0, items: ['$2,326 a month', '≈ $501,500 of interest', 'Breathing room'] },
      right: { h: '15 years at 6.71%', icon: 'bolt', col: UP, at: 1, items: ['$2,966 a month, $639 more', '≈ $197,900 of interest', 'Forces saving'] },
      beats: ['A thirty-year loan of three hundred thirty-six thousand at seven point four percent costs twenty-three twenty-six a month, and about five hundred one thousand dollars of interest: more than you borrowed.', 'A fifteen-year loan at six point seven one percent costs twenty-nine sixty-six, six hundred thirty-nine more, but total interest drops to about one hundred ninety-eight thousand.'] },

    { id: 'extra', chap: 'Extra payments', type: 'formula', kick: 'Every extra dollar goes straight to principal', label: 'The 30-year loan, plus $200 a month',
      formula: 'SAVES ≈ $132,500', fsize: 140,
      lines: [{ html: 'Paid off in 23 years 4 months: <b style="color:var(--gold)">6 years 8 months early</b>', at: [0, 3] }, { html: 'Extra principal saves the most <b>early</b> in the loan', at: [1, .3] }],
      beats: ['Keep the thirty-year loan, and pay two hundred dollars extra every month. It ends in twenty-three years and four months, and saves about one hundred thirty-two thousand five hundred dollars of interest.', 'Because early payments are mostly interest, extra principal early in the loan saves the most.'] },

    { id: 'pmi', chap: 'PMI and points', type: 'cards', head: 'PMI, POINTS <span style="color:var(--gold)">AND ARMS</span>',
      cards: [{ icon: 'shield', h: 'PMI', p: 'Ask to cancel at 80% of the original value. Ends at 78%.', col: INFO, at: [0, .3] },
        { icon: 'coin', h: 'Points', p: '1% of the loan each. Break-even: cost ÷ monthly saving.', col: GOLD, at: [1, .3] },
        { icon: 'sliders', h: 'ARMs', p: 'Start cheaper, then reset within caps.', col: DN, at: [1, 4.4] }],
      beats: ['PMI applies under twenty percent down on a conventional loan. Ask to cancel it at eighty percent of the original value; it ends automatically at seventy-eight.', 'A point costs one percent of the loan and buys a lower rate: divide the cost by the monthly saving to get the break-even. An adjustable-rate mortgage starts cheaper, then resets with a market index, moving the risk of rising rates onto you.'] },

    { id: 'refi', lsize: 36, chap: 'Refinancing', type: 'formula', kick: 'Refinancing is break-even math', label: '$380,000 at 7.8%, 27 years left → a new 30-year at 6.5%',
      formula: '$2,815 → $2,402 A MONTH', fsize: 116,
      lines: [{ html: '$7,600 of closing costs ÷ $413 a month = about <b style="color:var(--gold)">18 months</b> to pay back', at: [0, 3.4] }, { html: 'A fresh 30-year clock can raise total interest', at: [1, .3] }],
      beats: ['Later, rates fall. You owe three hundred eighty thousand at seven point eight percent, with twenty-seven years left: twenty-eight fifteen a month. A new thirty-year loan at six and a half costs twenty-four oh two, saving four hundred thirteen. The closing costs pay back in about eighteen months.', 'But watch the term: restarting a thirty-year clock can raise your total interest, even when the payment drops.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'The loan as afterthought', p: 'Compare three Loan Estimates.', col: DN, at: 1 },
        { icon: 'coin', h: 'Points you won\'t keep', p: 'Sold before break-even.', col: DN, at: 2 },
        { icon: 'warn', h: 'Borrowing the max', p: 'Nothing left for repairs.', col: DN, at: 3 },
        { icon: 'clock', h: 'A fresh 30 years', p: 'Lower payment, more interest.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing the house first and the loan as an afterthought. Compare Loan Estimates from several lenders.', 'Paying points on a loan you will sell or refinance before they break even.', 'Borrowing the most a lender approves, leaving nothing for savings, repairs or a job loss.', 'And refinancing into a fresh thirty-year loan without noticing the total interest goes up.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'RATE, TERM, <span style="color:var(--gold)">EXTRA DOLLARS</span>',
      items: [{ icon: 'percent', h: 'Early payments are mostly interest', col: DN },
        { icon: 'bolt', h: '15 years: higher payment, far less interest', col: UP },
        { icon: 'shield', h: 'PMI under 20% down: drop it at 80%, ends at 78%', col: INFO },
        { icon: 'scale', h: 'Points and refis: cost ÷ monthly saving', col: GOLD }],
      beats: ['So, remember. Early payments are mostly interest, so extra principal early saves the most.', 'A fifteen-year loan has a higher payment and a lower rate, and costs far less interest.', 'PMI applies under twenty percent down. You can drop it at eighty percent of the original value, and it ends at seventy-eight.', 'And points and refinancing are break-even math: up-front cost divided by monthly saving.'] },
  ],
});
