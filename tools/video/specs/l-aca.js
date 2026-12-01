// Health insurance before 65 (Health Care and Social Security · lesson 1). Restates the lesson (2026 ACA rules, 2025 poverty
// guidelines). Checked: 21,150 × 4 = 84,600; 15,650 × 4 = 62,600; 80,000 ÷ 21,150 = 378%; 9.96% × 80,000 = 7,968; 28,800 − 7,968
// = 20,832; 85,000 ÷ 21,150 = 402%; 10,000 × 10–18% = 1,000–1,800.
VIDEO({
  id: 'l-aca', label: 'Health Care and Social Security · Lesson 1', url: 'firedbunny.com/lessons/health-insurance-before-65',
  endLine: 'Find your own line in the marketplace calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Health Care and Social Security · lesson 1', title: ['HEALTH INSURANCE ', 'BEFORE 65'], size: 150,
      sub: 'It depends on your income, <span style="color:var(--gold)">not your savings</span>',
      beats: ['Before sixty-five, what you pay for health insurance depends on your income, not your savings.', 'Steer your income, and you steer the premium.'] },

    { id: 'cliff', chap: 'The cliff is back', type: 'formula', kick: '2026 coverage · the 2021–2025 credits expired', label: 'Help stops completely above 400% of the poverty level',
      formula: '$62,600 · $84,600 · $128,600', fsize: 104,
      lines: [{ html: 'One person · a couple · a family of four', at: [0, 4] }, { html: 'Below it: 2.10% to 9.96% of income for the benchmark plan', at: [1, .3] }],
      beats: ['A couple with two million invested and sixty thousand of income is treated as a sixty thousand dollar household. And for 2026, help stops completely above four hundred percent of the poverty level: about sixty-two thousand six hundred for one, eighty-four thousand six hundred for two.', 'Below that line, you pay a set share of income for the benchmark silver plan, from two point one to nine point nine six percent. The credit covers the rest.'] },

    { id: 'magi', chap: 'What counts', type: 'versus', kick: 'Marketplace income (MAGI)',
      left: { h: 'Counts', icon: 'receipt', col: DN, at: 0, items: ['IRA withdrawals, Roth conversions', 'Interest, dividends, realized gains', 'All of your Social Security'] },
      right: { h: 'Doesn\'t count', icon: 'check', col: UP, at: 1, items: ['Your own Roth contributions', 'Cash from savings', 'The basis part of shares you sell'] },
      beats: ['Wages, traditional IRA withdrawals, Roth conversions, interest, dividends, realized gains, and all of your Social Security benefit count.', 'Withdrawals of your own Roth contributions, cash from savings, and the cost-basis part of shares you sell do not. And below the cliff, each extra dollar costs roughly ten to eighteen cents of credit.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a couple at 58 · benchmark plan $28,800 a year · made-up · 2026',
      steps: [{ n: 'PLAN', h: '$80,000', p: '378% of the poverty line.', col: INFO, at: [0, .3] },
        { n: 'PAY', h: '$7,968', p: '9.96% of income. Credit: $20,832.', col: UP, at: [1, .3] },
        { n: 'DECEMBER', h: '+$5,000 gain', p: '$85,000: 402%. No credit.', col: DN, at: [2, .3] },
        { n: 'OWE', h: '$20,832 back', p: 'No repayment cap from 2026.', col: DN, at: [3, .3] }],
      beats: ['They plan eighty thousand of income: three hundred seventy-eight percent of the poverty line.', 'Their share is nine point nine six percent: about eight thousand a year. The credit covers the other twenty thousand eight hundred.', 'In December, a fund pays out a surprise five thousand dollar gain. Income becomes eighty-five thousand, just over the line.', 'No credit at all, and with no repayment cap, they owe back the full twenty thousand eight hundred. Spending from cash and high-basis shares would have kept them under.'] },

    { id: 'steer', chap: 'Steer your MAGI', type: 'cards', head: 'STEER <span style="color:var(--gold)">YOUR INCOME</span>', perRow: 4, height: 420,
      cards: [{ icon: 'layers', h: 'Choose what you sell', p: 'High-basis shares: little gain.', col: GOLD, at: [0, .3] },
        { icon: 'cash', h: 'A cash bucket', p: 'Or Roth contributions, for low years.', col: UP, at: [0, 3] },
        { icon: 'cal', h: 'Check in November', p: 'Before fund payouts surprise you.', col: INFO, at: [1, .3] },
        { icon: 'heart', h: 'Medicaid, carefully', p: 'Work rules from 2027; estate recovery.', col: DN, at: [1, 3] }],
      beats: ['Choose what you sell: high-cost-basis shares create little gain. Keep a cash or Roth-contribution bucket for years when you need low income.', 'Check your total in November. And below about one hundred thirty-eight percent, adults in expansion states usually get Medicaid, but new work rules from 2027 make that much harder.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bank', h: '"My savings rule me out"', p: 'It looks at income.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Forgetting what counts', p: 'Conversions, gains, all of SS.', col: DN, at: 2 },
        { icon: 'down', h: 'Estimating too low', p: 'No repayment cap from 2026.', col: DN, at: 3 },
        { icon: 'cal', h: 'The 2021–2025 credits', p: 'They expired.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Assuming your savings rule you out. The marketplace looks at income, not assets.', 'Forgetting that Roth conversions, realized gains and your whole Social Security benefit count.', 'Estimating income too low. From 2026 there is no cap on paying back extra credit.', 'And planning on the 2021 to 2025 credits. They expired, and the cliff is back.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'STEER <span style="color:var(--gold)">THE PREMIUM</span>',
      items: [{ icon: 'receipt', h: 'Credits depend on MAGI and household size', col: INFO },
        { icon: 'warn', h: 'Above 400%: no help. $84,600 for two in 2026.', col: DN },
        { icon: 'percent', h: 'Below it: 10 to 18 cents a dollar, a hidden tax', col: GOLD },
        { icon: 'layers', h: 'Cash, Roth contributions, high-basis shares', col: UP }],
      beats: ['So, remember. Marketplace credits depend on your income and household size, measured against the poverty level.', 'Help stops above four hundred percent: eighty-four thousand six hundred for two in 2026, eighty-six thousand five sixty in 2027.', 'Below the cliff, each extra dollar costs roughly ten to eighteen cents of credit.', 'And choosing which money you spend, cash, Roth contributions, high-basis shares, is how early retirees control their income.'] },
  ],
});
