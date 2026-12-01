// The HSA: a triple tax break (Company Benefits · lesson 4). Restates the lesson (2026 and 2027 limits). Example: Sam, 35,
// self-only, 22% bracket. Checked: 22% + 7.65% = 29.65%; 4,400 × 29.65% ≈ 1,305; 4,400 × 94.46 ≈ 415,600.
VIDEO({
  id: 'l-hsa', label: 'Company Benefits · Lesson 4', url: 'firedbunny.com/lessons/hsa-a-triple-tax-break',
  endLine: 'See every HSA rule in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 4', title: ['THE HSA: A ', 'TRIPLE TAX BREAK'], size: 170,
      sub: 'In, growing, and out <span style="color:var(--gold)">without tax</span>',
      beats: ['An HSA is the only account where money goes in, grows, and comes out without tax,', 'if you spend it on health care.'] },

    { id: 'triple', chap: 'The triple break', type: 'timeline', kick: 'A health savings account comes with a high-deductible health plan (HDHP)', head: 'THREE <span style="color:var(--gold)">TAX BREAKS</span>',
      steps: [{ n: 'IN', h: 'No tax', p: 'Through payroll, no 7.65% payroll tax either.', col: UP, at: [0, 3] },
        { n: 'GROWING', h: 'No tax', p: 'Invest it like a retirement account.', col: GOLD, at: [0, 5] },
        { n: 'OUT', h: 'No tax', p: 'For qualified medical costs.', col: INFO, at: [0, 6.6] }],
      beats: ['A health savings account comes with a high-deductible health plan. It has the best tax deal in the US system: no tax going in, no tax on growth, and no tax coming out for qualified medical costs.', 'And contributing through payroll also skips Social Security and Medicare tax, which a four oh one K or IRA cannot do.'] },

    { id: 'limits', chap: 'Who and how much', type: 'cards', head: 'WHO AND <span style="color:var(--gold)">HOW MUCH</span>', perRow: 4, height: 400,
      cards: [{ icon: 'shield', h: 'An HDHP', p: '2026 deductible: $1,700 self, $3,400 family.', col: INFO, at: [0, .3] },
        { icon: 'user', h: 'Self-only', p: '$4,400 in 2026, $4,500 in 2027.', col: GOLD, at: [1, .3] },
        { icon: 'heart', h: 'Family', p: '$8,750 in 2026, $9,000 in 2027.', col: UP, at: [1, 2.4] },
        { icon: 'cal', h: '55 and older', p: 'An extra $1,000.', col: VIOLET, at: [1, 4.4] }],
      beats: ['You need HSA-eligible coverage, no other health coverage, and no Medicare. For 2026, the plan\'s deductible must be at least seventeen hundred dollars self-only, or thirty-four hundred for a family.', 'You can contribute forty-four hundred dollars self-only, or eighty-seven fifty for a family, plus a thousand more at fifty-five. Employer deposits count toward the limit. And since 2026, bronze and catastrophic plans count as HSA-compatible.'] },

    { id: 'retire', chap: 'A retirement account', type: 'cards', head: 'TREAT IT LIKE <span style="color:var(--gold)">A RETIREMENT ACCOUNT</span>',
      cards: [{ icon: 'candle', h: 'Invest it', p: 'Many start in cash. Move most to index funds.', col: UP, at: [0, .3] },
        { icon: 'receipt', h: 'Keep every receipt', p: 'Reimburse yourself tax-free, years later.', col: GOLD, at: [0, 2.6] },
        { icon: 'cal', h: 'After 65', p: 'Anything: non-medical is taxed like an IRA.', col: INFO, at: [1, .3] }],
      beats: ['Invest it: many HSAs start in cash. Pay small bills out of pocket if you can, and keep every receipt. There is no deadline: you can reimburse yourself tax-free years later.', 'After sixty-five, you can withdraw for anything: non-medical withdrawals are taxed like a traditional IRA. Before sixty-five, they owe tax plus a twenty percent penalty. And California and New Jersey tax HSAs at the state level.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · Sam, 35, self-only coverage, 22% bracket, maxes $4,400 through payroll', label: 'Tax saved each year: 22% + 7.65%',
      formula: '$4,400 × 29.65% ≈ $1,305', fsize: 120,
      lines: [{ html: 'Pays ≈ $1,000 of bills from cash, and saves the receipts', at: [1, .3] }, { html: '30 years at 7%: about <b style="color:var(--up)">$415,600</b>, for medical costs tax-free', at: [1, 3.4] }],
      beats: ['Sam contributes the maximum through payroll. Twenty-two percent federal, plus seven point six five percent payroll tax, saves about thirteen hundred dollars a year.', 'Sam pays about a thousand dollars of medical bills out of pocket, and saves the receipts. Invested at seven percent for thirty years, forty-four hundred a year grows to about four hundred fifteen thousand dollars.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bank', h: 'Leaving it in cash', p: 'For decades.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Tossing receipts', p: 'You can\'t prove them later.', col: DN, at: 2 },
        { icon: 'shield', h: 'Other coverage', p: 'A spouse\'s PPO, or a health FSA.', col: DN, at: 3 },
        { icon: 'basket', h: 'Non-medical before 65', p: 'Tax plus 20%.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Leaving the HSA in cash for decades, instead of investing it.', 'Throwing away receipts. Without them, you cannot prove tax-free reimbursements later.', 'Contributing while also covered by another plan, such as a spouse\'s PPO, or a general-purpose health FSA.', 'And spending HSA money on non-medical costs before sixty-five, paying tax plus the twenty percent penalty.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'NO TAX, <span style="color:var(--gold)">THREE TIMES</span>',
      items: [{ icon: 'check', h: 'No tax in, on growth, or out for medical costs', col: UP },
        { icon: 'cal', h: '2026: $4,400 self, $8,750 family, +$1,000 at 55', col: GOLD },
        { icon: 'receipt', h: 'Invest it, pay small bills from cash, keep receipts forever', col: INFO },
        { icon: 'clock', h: 'After 65, non-medical is taxed like an IRA', col: VIOLET }],
      beats: ['So, remember. No tax in, no tax on growth, and no tax out for medical costs.', 'The 2026 limits are forty-four hundred self-only, and eighty-seven fifty for a family, plus a thousand at fifty-five.', 'Invest it, pay small bills from cash if you can, and save receipts forever.', 'And after sixty-five, non-medical withdrawals are taxed like a traditional IRA.'] },
  ],
});
