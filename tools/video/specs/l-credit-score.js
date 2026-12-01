// How credit scores work (Debt & Credit · lesson 1). Restates the lesson (FICO bands and factor weights; Q2 2026 auto rates
// as the lesson cites them). Example: Maya, $4,500 on $10,000 of limits. Checked: 5,000 × 22% = 1,100; 4,500 ÷ 10,000 = 45%;
// 500 ÷ 10,000 = 5%; $30,000 over 60 months: 4.41% → $558/month, $3,484 interest; 6.15% → $582, ≈ $4,925; difference ≈ $1,440.
VIDEO({
  id: 'l-credit-score', label: 'Debt & Credit · Lesson 1', url: 'firedbunny.com/lessons/how-credit-scores-work',
  endLine: 'See how each habit moves the score in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Debt & Credit · lesson 1', title: ['HOW CREDIT ', 'SCORES WORK'], size: 190,
      sub: 'Debt is renting future money.<br>Your score <span style="color:var(--gold)">sets the rent</span>.',
      beats: ['Debt is renting future money.', 'Your credit score sets the rent, and five habits set the score.'] },

    { id: 'rent', chap: 'What debt is', type: 'formula', kick: 'When you borrow, you spend money you have not earned yet', label: 'Interest is the rent',
      formula: '$5,000 AT 22% ≈ $1,100 A YEAR', fsize: 110,
      lines: [{ html: 'High-rate debt for things that lose value keeps people poor', at: [0, 4] }],
      beats: ['When you borrow, you spend money you have not earned yet, and interest is the rent. A five thousand dollar card balance at twenty-two percent costs about eleven hundred dollars a year, and you get nothing for it. High-rate debt for things that lose value is the kind that keeps people poor.'] },

    { id: 'score', chap: 'The score', type: 'timeline', kick: 'FICO, from 300 to 850 · predicts how likely you are to pay a loan back',
      steps: [{ n: '300–579', h: 'Poor', p: '', col: DN, at: [0, 3] },
        { n: '580–669', h: 'Fair', p: '', col: FLAME, at: [0, 3.6] },
        { n: '670–739', h: 'Good', p: '', col: GOLD, at: [0, 4.2] },
        { n: '740–799', h: 'Very good', p: '', col: INFO, at: [0, 4.8] },
        { n: '800–850', h: 'Exceptional', p: '', col: UP, at: [0, 5.4] }],
      beats: ['A credit score is a number from three hundred to eight fifty, that predicts how likely you are to pay a loan back. FICO groups it from poor, through fair, good and very good, to exceptional.', 'Lenders use it to set your rate. In mid-2026, new-car borrowers with the best scores paid about four and a half percent, and subprime borrowers about thirteen and a half.', 'On a thirty thousand dollar loan, that gap is about eight thousand dollars of interest.'] },

    { id: 'factors', chap: 'The five factors', type: 'donut', kick: 'What goes into a FICO score', center: 'FICO',
      parts: [{ label: 'Payment history', v: 35, show: '35%', col: UP, at: [0, .3], p: 'One reported late payment can hurt for years.' },
        { label: 'Amounts owed', v: 30, show: '30%', col: GOLD, at: [0, 3.4], p: 'Mostly utilization: balances ÷ limits. 800+ scores: ≈ 7%.' },
        { label: 'Length of history', v: 15, show: '15%', col: INFO, at: [1, .3], p: 'Time is the only fix.' },
        { label: 'New credit', v: 10, show: '10%', col: VIOLET, at: [1, 2.4], p: 'Each hard inquiry: usually under 5 points.' },
        { label: 'Credit mix', v: 10, show: '10%', col: '#56627e', at: [1, 4.4], p: 'Never borrow just for this.' }],
      beats: ['Payment history is thirty-five percent: did you pay on time? Amounts owed is thirty percent, mostly your utilization: card balances divided by card limits. People with scores above eight hundred used about seven percent of their limits.', 'Length of history is fifteen percent, and time is the only fix. New credit is ten percent: each application adds a hard inquiry. And credit mix is ten percent. Never borrow just for that.'] },

    { id: 'raise', chap: 'How to raise it', type: 'cards', head: 'HOW TO <span style="color:var(--gold)">RAISE IT</span>', perRow: 4, height: 400,
      cards: [{ icon: 'check', h: 'Autopay everything', p: 'At least the minimum. Never late.', col: UP, at: [0, .3] },
        { icon: 'cal', h: 'Pay before the statement', p: 'The statement balance is reported.', col: GOLD, at: [0, 2.6] },
        { icon: 'lock', h: 'Keep old cards open', p: 'Limit and history stay.', col: INFO, at: [0, 5] },
        { icon: 'search', h: 'Free reports', p: 'AnnualCreditReport.com. A freeze is free.', col: VIOLET, at: [1, .3] }],
      beats: ['Set every card and loan to autopay at least the minimum. Pay your card before the statement closes, because the statement balance is what gets reported. Keep old cards open, even if you rarely use them.', 'Apply only when you need credit, and shop for loans within a couple of weeks. Check your reports for free at AnnualCreditReport dot com. Checking your own score does not hurt it, and carrying a balance does not help it.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Maya buys a car in three months · $4,500 on $10,000 of card limits',
      steps: [{ n: 'NOW', h: 'Utilization 45%', p: '$4,500 ÷ $10,000: the biggest drag.', col: DN, at: [0, .3] },
        { n: 'BEFORE STATEMENTS', h: 'Pays $4,000', p: 'Reported balances: $500. Utilization 5%.', col: GOLD, at: [1, .3] },
        { n: 'AUTOPAY', h: 'No new applications', p: 'Full balances, automatically.', col: INFO, at: [2, .3] },
        { n: 'ONE WEEK', h: 'Three quotes', p: 'FICO counts them as one inquiry.', col: UP, at: [2, 3] }],
      beats: ['Maya\'s utilization is forty-five hundred divided by ten thousand: forty-five percent. That is the biggest drag on her score.', 'She pays four thousand before the statement closing dates, so the balances reported are five hundred: five percent utilization.', 'She sets both cards to autopay the full balance, makes no new applications, and gets three loan quotes within one week, which FICO treats as one inquiry.'] },

    { id: 'loan', chap: 'Example', type: 'bars', kick: 'A $30,000 five-year car loan · total interest', max: 7000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'At 4.41%', sub: '$558 a month', v: 3484, col: UP, at: [0, .4] }, { label: 'At 6.15%', sub: '$582 a month', v: 4925, col: DN, at: [0, 2.6] }],
      notes: [{ html: 'Paying down cards first could save about <b style="color:var(--up)">$1,440</b> on one loan', at: [1, .3], top: 250 }],
      beats: ['If her score lands in the best tier, a thirty thousand dollar loan at four point four one percent costs five fifty-eight a month, and about thirty-five hundred in interest. At six point one five percent, it would be about forty-nine hundred.', 'Paying down her cards could save her about fourteen hundred dollars.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Closing the oldest card', p: 'Utilization jumps.', col: DN, at: 1 },
        { icon: 'clock', h: 'No autopay', p: 'Payment history is heaviest.', col: DN, at: 2 },
        { icon: 'card', h: 'Store cards at checkout', p: 'An inquiry and a new account.', col: DN, at: 3 },
        { icon: 'warn', h: 'Paid "credit repair"', p: 'Dispute errors yourself, free.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Closing your oldest card after paying it off. Your total limit shrinks, and utilization jumps.', 'Missing a payment because it was not on autopay. Payment history is the heaviest factor.', 'Opening store cards at checkout for a one-time discount. Each one is a hard inquiry and a new account.', 'And paying a company to fix your credit. You can dispute errors yourself, for free, and nobody can remove accurate late payments.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FIVE HABITS <span style="color:var(--gold)">SET THE SCORE</span>',
      items: [{ icon: 'cash', h: 'Interest is rent on money you haven\'t earned yet', col: GOLD },
        { icon: 'check', h: 'Payment history and amounts owed: two-thirds of FICO', col: UP },
        { icon: 'percent', h: 'Keep utilization low: pay before the statement closes', col: INFO },
        { icon: 'scale', h: 'A better score means thousands saved on loans', col: VIOLET }],
      beats: ['So, remember. Interest is rent on money you have not earned yet, and high-rate debt for things that lose value is the costly kind.', 'Payment history and amounts owed are two-thirds of a FICO score.', 'Keep card utilization low, ideally in the single digits, by paying before the statement closes.', 'And a better score means lower rates: thousands of dollars on a car loan or mortgage.'] },
  ],
});
