// Insurance you actually need (Protect What You Build · lesson 1). Restates the lesson (made-up family). Checked: 20,000 + 5,000 =
// 25,000; 85,000 × 15 = 1,275,000; 60,000 × 2 = 120,000; 25,000 + 1,275,000 + 300,000 + 120,000 = 1,720,000; − 70,000 = 1,650,000.
VIDEO({
  id: 'l-insurance', label: 'Protect What You Build · Lesson 1', url: 'firedbunny.com/lessons/insurance-you-actually-need',
  endLine: 'Size your own cover in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Protect What You Build · lesson 1', title: ['INSURANCE YOU ', 'ACTUALLY NEED'], size: 160,
      sub: 'It protects the plan, <span style="color:var(--gold)">not your returns</span>',
      beats: ['Insurance protects the plan, not your returns.', 'Buy cheap cover for disasters you could never pay for, and self-insure the small stuff.'] },

    { id: 'what', chap: 'What insurance is for', type: 'versus', kick: 'Move the risk you could not survive',
      left: { h: 'Insure', icon: 'shield', col: UP, at: 0, items: ['An early death', 'Years without income', 'A lawsuit, a house fire'] },
      right: { h: 'Self-insure', icon: 'cash', col: GOLD, at: 1, items: ['Small repairs and costs', 'An emergency fund', 'Higher deductibles'] },
      beats: ['Insurance moves a risk you could not survive onto a company that pools it with thousands of others. Use it for the big, rare disasters: an early death, years without income, a lawsuit, a house fire.', 'For small costs, an emergency fund and higher deductibles are cheaper than paying premiums every year.'] },

    { id: 'life', chap: 'Life insurance', type: 'versus', kick: 'If anyone depends on your income, or your unpaid work',
      left: { h: 'Term', icon: 'check', col: UP, at: 0, items: ['A fixed premium for 10 to 30 years', 'Pays only if you die in that window', 'Cheap: most policies never pay'] },
      right: { h: 'Whole life', icon: 'x', col: DN, at: 1, items: ['Insurance bundled with savings', 'Several times the cost', 'Commissions, surrender charges'] },
      beats: ['For most families, the right kind of life insurance is term: a fixed premium for ten to thirty years, and a payout only if you die in that window. It is cheap because most policies never pay.', 'Whole life bundles insurance with a savings account, at several times the cost. For most people, buying term and investing the difference leaves more money.'] },

    { id: 'dime', chap: 'How much: DIME', type: 'timeline', kick: 'Example · Sam earns $85,000, two kids, a mortgage · made-up', head: 'D·I·M·E',
      steps: [{ n: 'D', h: 'Debts $25,000', p: 'Car loan and cards.', col: DN, at: [0, .3] },
        { n: 'I', h: 'Income $1,275,000', p: '$85,000 × 15 years.', col: GOLD, at: [0, 3] },
        { n: 'M', h: 'Mortgage $300,000', p: 'So the family keeps the home.', col: INFO, at: [1, .3] },
        { n: 'E', h: 'Education $120,000', p: '$60,000 for each of two kids.', col: VIOLET, at: [1, 3] },
        { n: 'GAP', h: '$1,650,000', p: '$1,720,000 − $70,000 of savings.', col: UP, at: [2, .3] }],
      beats: ['Debts: a car loan and cards, twenty-five thousand. Income: eighty-five thousand a year for fifteen years, until the youngest finishes school.', 'Mortgage: three hundred thousand left. Education: sixty thousand for each of two kids.', 'Subtract seventy thousand of savings. Sam leaves out his group life through work, because it ends with the job. The gap is one point six five million: a fifteen-year term policy. His partner, who handles childcare, gets one too.'] },

    { id: 'disab', chap: 'Disability insurance', type: 'cards', head: 'PROTECT <span style="color:var(--gold)">THE PAYCHECK</span>', perRow: 4, height: 420,
      cards: [{ icon: 'percent', h: 'The cap', p: 'Group plans pay a share of base pay, up to a max.', col: GOLD, at: [0, .3] },
        { icon: 'user', h: 'Own occupation', p: 'Pays if you can\'t do your job. Better.', col: UP, at: [0, 3.6] },
        { icon: 'clock', h: 'Waiting period', p: '30 to 180 days. Your emergency fund covers it.', col: INFO, at: [1, .3] },
        { icon: 'receipt', h: 'Taxes', p: 'Employer-paid: taxable. You paid: tax-free.', col: VIOLET, at: [1, 3] }],
      beats: ['Early in your career, future paychecks are worth more than everything you own, and a long illness is more likely than an early death. Check the cap, and whether it pays if you cannot do your own job.', 'Checks start after a waiting period. And if your employer pays the premium, the benefit is taxable.'] },

    { id: 'liab', chap: 'Lawsuits and the rest', type: 'cards', head: 'LAWSUITS, AND <span style="color:var(--down)">WHAT TO SKIP</span>',
      cards: [{ icon: 'shield', h: 'Umbrella', p: '$1 million layers over car and home liability.', col: UP, at: [0, .3] },
        { icon: 'house', h: 'Home and renters', p: 'Insure the cost to rebuild. Flood is separate.', col: INFO, at: [0, 4] },
        { icon: 'x', h: 'Usually skip', p: 'Credit life, cancer-only, extended warranties.', col: DN, at: [1, .3] }],
      beats: ['As your savings grow, raise car and home liability limits, and add an umbrella policy on top, usually sold in million dollar layers. Insure your home for the cost to rebuild, not the market price.', 'Usually skip credit life and mortgage life insurance, accident-only and cancer-only cover, and extended warranties.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'building', h: 'Only life through work', p: 'Small, and ends with the job.', col: DN, at: 1 },
        { icon: 'coin', h: 'Whole life to invest', p: 'Compare with term + a 401(k).', col: DN, at: 2 },
        { icon: 'user', h: 'Skipping disability', p: 'Or never reading the plan.', col: DN, at: 3 },
        { icon: 'warn', h: 'Minimum car liability', p: 'One accident reaches your savings.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Relying only on life insurance through work. It is usually small, and ends when the job does.', 'Buying whole life as an investment, without comparing it with term plus a four oh one K or IRA.', 'Skipping disability insurance, or never reading what the group plan covers.', 'And keeping state-minimum car liability while your savings grow.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PROTECT <span style="color:var(--gold)">THE PLAN</span>',
      items: [{ icon: 'shield', h: 'Insure disasters; self-insure the small stuff', col: GOLD },
        { icon: 'heart', h: 'Term life, sized with DIME', col: UP },
        { icon: 'cash', h: 'Disability cover protects your future paychecks', col: INFO },
        { icon: 'scale', h: 'Real savings? Raise liability, add an umbrella', col: VIOLET }],
      beats: ['So, remember. Insure the disasters you cannot afford, and self-insure the small stuff with an emergency fund.', 'Most families need term life insurance, sized with DIME, for as long as others depend on them.', 'Disability cover protects your biggest early asset: your future paychecks.', 'And raise car and home liability limits, and add an umbrella, once you have real savings.'] },
  ],
});
