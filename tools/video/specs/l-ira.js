// When to open an IRA, and in what order to save (Retirement Accounts · lesson 2). Restates the lesson (2026 limits).
// Example: Jordan, 30, $85,000, saves $18,000. Checked: 6% × 85,000 = 5,100; match 50% = 2,550; 18,000 − 5,100 − 4,400 −
// 7,500 = 1,000; 18,000 + 2,550 = 20,550; spousal 2 × 7,500 = 15,000.
VIDEO({
  id: 'l-ira', label: 'Retirement Accounts · Lesson 2', url: 'firedbunny.com/lessons/when-to-open-an-ira-and-in-what-order-to-save',
  endLine: 'Fill your own boxes in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retirement Accounts · lesson 2', title: ['WHEN TO OPEN AN IRA, ', 'AND THE ORDER TO SAVE'], size: 109,
      sub: 'As soon as you have <span style="color:var(--gold)">earned income</span>',
      beats: ['Open an IRA as soon as you have earned income.', 'Then fill accounts in order: cushion, match, debt, emergency fund, HSA and IRA, then the rest.'] },

    { id: 'what', chap: 'What an IRA is', type: 'cards', head: 'AN IRA IS <span style="color:var(--gold)">A CONTAINER</span>',
      cards: [{ icon: 'bank', h: 'Ten minutes', p: 'At any broker, next to any 401(k). Needs earned income.', col: INFO, at: [0, .3] },
        { icon: 'candle', h: 'Buy something', p: 'A target-date or total-market fund. Cash just sits.', col: GOLD, at: [0, 3.4] },
        { icon: 'clock', h: 'Start a Roth early', p: 'Even $100 starts the five-year clock.', col: UP, at: [1, .3] }],
      beats: ['An individual retirement account is one you open yourself, at any broker, in about ten minutes. You need earned income to contribute. And it is a container, not an investment: buy a fund inside it, because money left in cash just sits there.', 'Open a Roth IRA early, even with a small amount. Your first contribution starts the five-year clock that earnings need to come out tax-free later.'] },

    { id: 'limits', chap: 'Limits and deadlines', type: 'cards', head: '2026 <span style="color:var(--gold)">LIMITS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'cash', h: '$7,500 a year', p: 'Across all IRAs. +$1,100 from age 50.', col: GOLD, at: [0, .3] },
        { icon: 'cal', h: 'Until April 15', p: '2026 money can go in until April 15, 2027.', col: INFO, at: [0, 3] },
        { icon: 'up', h: 'Roth income limits', p: 'Phase out at $153–168K single, $242–252K joint.', col: DN, at: [1, .3] },
        { icon: 'heart', h: 'Spousal IRA', p: 'Up to $15,000 for a couple.', col: UP, at: [1, 3.4] }],
      beats: ['You can put in seventy-five hundred dollars a year across all your IRAs, plus eleven hundred from age fifty, and you have until the tax-filing deadline: money for 2026 can go in until April fifteenth, 2027.', 'Roth IRA contributions phase out at higher incomes. Above that, there is the backdoor Roth. And if one spouse earns little, the working spouse\'s income can fund an IRA for both.'] },

    { id: 'order', chap: 'The order to save', type: 'timeline', kick: 'Each step beats the one after it', head: 'THE ORDER <span style="color:var(--gold)">TO SAVE IN</span>',
      steps: [{ n: '1–2', h: 'Cushion, match', p: '$500–1,000, then the full 401(k) match.', col: GOLD, at: [0, .3] },
        { n: '3–4', h: 'Debt, emergency', p: 'High-interest debt, then 3–6 months.', col: DN, at: [0, 3] },
        { n: '5–6', h: 'HSA and Roth IRA', p: 'Side by side.', col: UP, at: [1, .3] },
        { n: '7–8', h: '401(k), mega backdoor', p: 'Up to $24,500, then after-tax.', col: INFO, at: [1, 2.6] },
        { n: '9', h: 'Taxable', p: 'Everything else.', col: VIOLET, at: [1, 4.6] }],
      beats: ['Fill them in order. A starter cushion of five hundred to a thousand dollars. Your four oh one K up to the full match. Then high-interest debt, and a full emergency fund of three to six months.', 'Then an HSA if your plan qualifies, and a Roth IRA, side by side. Then the rest of the four oh one K, up to twenty-four thousand five hundred. Then a mega backdoor, if your plan allows it. And finally a taxable brokerage account.'] },

    { id: 'example', chap: 'Example', type: 'stack', kick: 'Example · Jordan, 30, single, $85,000 · saves $18,000 a year · match 50% of the first 6%', unit: 22,
      cols: [{ x: 420, w: 380, label: 'Jordan saves $18,000', at: [0, .3], parts: [{ v: 5.1, col: INFO, label: '401(k) to the match $5.1K', at: [1, .3] }, { v: 4.4, col: UP, label: 'HSA $4.4K', at: [2, .3] }, { v: 7.5, col: GOLD, label: 'Roth IRA $7.5K', at: [3, .3] }, { v: 1, col: VIOLET, label: '', at: [3, 3] }] },
        { x: 1120, w: 380, label: 'Plus free money', at: [1, 2], parts: [{ v: 2.55, col: UP, label: 'Match $2.55K', at: [1, 2.4] }] }],
      beats: ['Jordan already has a full emergency fund and no card debt.', 'Six percent of eighty-five thousand, fifty-one hundred, goes into the four oh one K, and the employer adds twenty-five fifty of free money.', 'The health plan is HSA-eligible, so forty-four hundred goes into the HSA.', 'Eighty-five thousand is under the Roth line, so seventy-five hundred goes into a Roth IRA, and the last thousand goes into the four oh one K. Eighteen thousand becomes twenty thousand five hundred fifty a year, in tax-advantaged accounts.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'IRA before the match', p: 'The match is the best return.', col: DN, at: 1 },
        { icon: 'bank', h: 'Cash in the IRA', p: 'Buy a fund inside it.', col: DN, at: 2 },
        { icon: 'clock', h: 'Waiting for a good time', p: 'Skipped years never come back.', col: DN, at: 3 },
        { icon: 'warn', h: 'Over the Roth limit', p: '6% a year until fixed.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Skipping the match to fund an IRA first. The match is the best return you will ever get.', 'Opening an IRA and leaving the money in cash. Buy a fund inside it.', 'Waiting for a good time to open one. Each year you skip is a year of tax-free growth you can never contribute again.', 'And contributing to a Roth IRA above the income limit, and not fixing it. An excess contribution costs six percent a year.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FILL THE <span style="color:var(--gold)">BOXES</span>',
      items: [{ icon: 'cash', h: 'Earned income needed. $7,500 in 2026, +$1,100 at 50.', col: GOLD },
        { icon: 'cal', h: 'Contribute for a year until the next April deadline', col: INFO },
        { icon: 'layers', h: 'Cushion, match, debt, emergency, HSA, Roth, 401(k), mega, taxable', col: UP },
        { icon: 'heart', h: 'A spousal IRA for a non-working spouse', col: VIOLET }],
      beats: ['So, remember. You need earned income, or a spouse\'s, to fund an IRA. The 2026 limit is seventy-five hundred, plus eleven hundred from age fifty.', 'You can contribute for a year until the tax-filing deadline the next April.', 'The order: starter cushion, full match, high-interest debt, full emergency fund, HSA, Roth IRA, the rest of the four oh one K, mega backdoor, then taxable.', 'And a spousal IRA lets a working spouse fund an IRA for a non-working one.'] },
  ],
});
