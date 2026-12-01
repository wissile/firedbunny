// Car: pay cash or take the loan? (Debt & Credit · lesson 4). Restates the lesson (rates as of October 2026 / Q2 2026, as the
// lesson cites them; comparison figures from the lesson's tool). Example: $35,000 new car, 22% bracket, no state tax.
// Checked: 3.83% × 0.78 = 2.99%; 60 months at 6.35% on 35,000 = $682.36/month, ≈ $5,940 interest; 35,000 ÷ 60 = 583.33;
// 3,470 − 1,310 = 2,160.
VIDEO({
  id: 'l-car-cash', label: 'Debt & Credit · Lesson 4', url: 'firedbunny.com/lessons/car-pay-cash-or-take-the-loan',
  endLine: 'Run your own car numbers in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Debt & Credit · lesson 4', title: ['CAR: PAY CASH OR ', 'TAKE THE LOAN?'], size: 148,
      sub: 'Borrow only when the rate is below<br>what your cash <span style="color:var(--gold)">earns after tax</span>',
      beats: ['Take the loan only when its rate is below what your cash earns after tax.', 'Otherwise, paying cash wins.'] },

    { id: 'rule', chap: 'The rule', type: 'bars', kick: 'Compare the loan APR with your cash\'s after-tax yield · October 2026 / Q2 2026', max: 14, fmt: (v) => v.toFixed(2) + '%',
      items: [{ label: 'VMFXX, before tax', sub: 'a money market fund', v: 3.83, col: INFO, at: [0, 3.4] }, { label: 'After tax', sub: '22% federal, 5% state', v: 2.92, col: UP, at: [1, .3] }, { label: 'Average new-car loan', sub: 'Q2 2026', v: 6.35, col: GOLD, at: [1, 3.4] }, { label: 'Average used-car loan', sub: 'Q2 2026', v: 11.19, col: DN, at: [1, 5] }],
      beats: ['If you pay cash, you lose the interest that money would have earned. If you borrow, you pay the loan\'s interest. So compare the loan APR with the yield on your cash, after tax.', 'A money market fund yielding three point eight three percent shrinks to about two point nine after tax. The average new-car loan was six point three five percent, and used-car loans eleven point two. At those rates, paying cash wins.'] },

    { id: 'deduct', chap: 'The new deduction', type: 'cards', head: 'THE CAR LOAN INTEREST DEDUCTION · <span style="color:var(--gold)">2025–2028</span>',
      cards: [{ icon: 'receipt', h: 'Up to $10,000 a year', p: 'Of interest, whether or not you itemize.', col: GOLD, at: [0, .3] },
        { icon: 'flag', h: 'New, US-assembled', p: 'First owner, personal use, loan after 2024.', col: INFO, at: [0, 3] },
        { icon: 'percent', h: 'Income limits', p: 'Shrinks above $100,000 single, $200,000 joint.', col: DN, at: [1, .3] }],
      beats: ['A 2025 law lets you deduct up to ten thousand dollars a year of car loan interest, whether or not you itemize, if the car is new, you are its first owner, and its final assembly was in the US.', 'The deduction shrinks above a hundred thousand dollars of income for singles, or two hundred thousand for couples. Used cars and leases do not qualify, and at normal rates it rarely flips the answer.'] },

    { id: 'when', chap: 'When the loan wins', type: 'cards', head: 'WHEN THE LOAN WINS, <span style="color:var(--gold)">AND HIDDEN COSTS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Promo rates', p: '0% to about 2.9% can beat your cash.', col: UP, at: [0, .3] },
        { icon: 'shield', h: 'Keep the cushion', p: 'Pay cash only above your emergency fund.', col: GOLD, at: [0, 3.4] },
        { icon: 'receipt', h: 'Selling winners', p: 'Capital-gains tax is part of the cost.', col: DN, at: [1, .3] },
        { icon: 'warn', h: 'Insurance', p: 'A loan locks in full coverage.', col: INFO, at: [1, 2.6] }],
      beats: ['Dealer promotions at zero to about three percent can beat what your cash earns after tax. Then take the loan, and leave the cash invested. And pay cash only from money above your emergency fund.', 'Two hidden costs: if the cash comes from selling investments that have gone up, the capital-gains tax is part of the cost. And a lender requires full coverage insurance while you owe money.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a $35,000 new car · cash in VMFXX · 22% bracket, no state tax',
      steps: [{ n: 'THE LOAN', h: '$682.36 a month', p: '60 months at 6.35%: ≈ $5,940 of interest.', col: DN, at: [0, .3] },
        { n: 'THE CASH', h: '2.99% after tax', p: 'Five years invested: ≈ $5,630.', col: INFO, at: [1, .3] },
        { n: 'SAME BUDGET', h: 'Cash ≈ $3,470 ahead', p: 'With the deduction: still ≈ $2,160.', col: UP, at: [2, .3] },
        { n: 'A 0% PROMO', h: 'Loan ≈ $2,930 ahead', p: 'Unless a cash rebate is worth more.', col: GOLD, at: [3, .3] }],
      beats: ['A sixty-month loan at six point three five percent is six eighty-two a month: about fifty-nine hundred dollars of interest.', 'Your cash earns two point nine nine percent after tax. Kept invested five years, it earns about fifty-six hundred.', 'With equal monthly budgets, paying cash leaves you about thirty-four hundred dollars ahead. Even with the new interest deduction, cash still wins by about twenty-two hundred.', 'Now the dealer offers zero percent for sixty months. Keeping your cash invested wins by about twenty-nine hundred, unless a rebate for paying up front is worth more.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Pre-tax yields', p: 'Taxes shrink what cash earns.', col: DN, at: 1 },
        { icon: 'shield', h: 'Draining the cushion', p: 'The next repair hits a 22% card.', col: DN, at: 2 },
        { icon: 'cal', h: 'Shopping by payment', p: '72–84 months costs far more.', col: DN, at: 3 },
        { icon: 'receipt', h: 'Forgotten costs', p: 'Capital gains, full coverage.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Comparing the loan APR with your yield before tax. Taxes shrink what your cash really earns.', 'Draining the emergency fund to avoid a loan, then putting the next repair on a twenty-two percent card.', 'Shopping by monthly payment. A seventy-two or eighty-four month loan makes any car look affordable, and costs far more interest.', 'And selling appreciated stocks to pay cash, forgetting the capital-gains tax, or forgetting that a loan locks you into full coverage.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE HIGHER <span style="color:var(--gold)">NUMBER DECIDES</span>',
      items: [{ icon: 'scale', h: 'Loan APR vs your cash\'s after-tax yield', col: GOLD },
        { icon: 'cash', h: 'At average 2026 rates, paying cash usually wins', col: UP },
        { icon: 'percent', h: 'Promo loans near 0% can beat cash: keep it invested', col: INFO },
        { icon: 'shield', h: 'Never pay cash with your emergency fund', col: DN }],
      beats: ['So, remember. Compare the loan APR with your cash\'s after-tax yield. The higher number decides.', 'At average 2026 rates, six point three five percent new and eleven point two used, paying cash usually wins.', 'Promo loans near zero percent can beat cash: keep the cash invested, and untouched. The new deduction helps, but rarely changes the answer.', 'And never pay cash with your emergency fund.'] },
  ],
});
