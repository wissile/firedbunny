// How FIRE withdrawals are taxed (Taxes in Early Retirement · lesson 1). Restates the lesson (2026 federal rules). Checked: 98,900
// + 32,200 = 131,100; 49,450 + 16,100 = 65,550; 120,000 − 32,200 = 87,800 → 2,480 + 12% × 63,000 = 10,040 (8.4%); 21,000 + 34,500
// = 55,500 − 32,200 = 23,300; + 29,000 → 52,300 taxable; 9.96% × 84,500 = 8,416 vs 8.8% × 55,500 = 4,884; state 5% × 23,300 =
// 1,165 → 5% × 52,300 = 2,615; 29,000 × 22% = 6,380.
VIDEO({
  id: 'l-fire-tax', label: 'Taxes in Early Retirement · Lesson 1', url: 'firedbunny.com/lessons/how-fire-withdrawals-are-taxed',
  endLine: 'Run your own mix in the withdrawal tax calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Taxes in Early Retirement · lesson 1', title: ['HOW FIRE WITHDRAWALS ', 'ARE TAXED'], size: 130,
      sub: 'About $131,000 of gains, <span style="color:var(--gold)">at 0%</span>',
      beats: ['Only the gain in a taxable sale counts as income.', 'And a couple can realize about one hundred thirty-one thousand dollars of long-term gains at zero percent.'] },

    { id: 'three', chap: 'Three kinds of money', type: 'cards', head: 'THREE KINDS OF <span style="color:var(--gold)">MONEY</span>',
      cards: [{ icon: 'bank', h: 'Taxable account', p: 'Only the gain counts. Sell $10,000 bought for $6,000: $4,000.', col: GOLD, at: [0, .3] },
        { icon: 'receipt', h: 'Traditional 401(k), IRA', p: 'Every dollar is ordinary income.', col: DN, at: [1, .3] },
        { icon: 'check', h: 'Roth, HSA, cash', p: 'Not income at all, if you follow the rules.', col: UP, at: [1, 3] }],
      beats: ['When you sell in a taxable account, only the gain counts as income. Sell ten thousand dollars of shares you bought for six thousand, and four thousand is gain; the rest is your own money coming back.', 'Every dollar from a traditional four oh one K or IRA is ordinary income. And Roth, HSA money for medical bills, and cash are not income at all.'] },

    { id: 'stack', chap: 'Gains stack on top', type: 'stack', kick: 'Married, no other income, 2026 · taxable income', unit: 0.0034,
      cols: [{ x: 420, w: 380, label: 'Taxed at 0%', at: [0, .3], parts: [{ v: 32200, col: INFO, label: 'Standard deduction $32,200', at: [0, .6] }, { v: 98900, col: UP, label: '0% gains band $98,900', at: [1, .3] }] },
        { x: 1120, w: 380, label: 'Add IRA income', at: [2, .3], parts: [{ v: 32200, col: DN, label: 'IRA income fills it first', at: [2, .6] }, { v: 98900, col: GOLD, label: 'Gains pushed up', at: [2, 2.6] }] }],
      extra: (t, c) => tag(960, 300, '$131,100 of long-term gains, no federal income tax', GOLD, { fs: 24, al: 'c', op: pr(t, at(c, 1) + 2, .5) }),
      beats: ['The IRS lines up your income in a set order. Ordinary income fills the standard deduction and the low brackets first.', 'Long-term gains sit on top, and whatever lands below the zero percent line is taxed at zero. A married couple with no other income can realize one hundred thirty-one thousand one hundred dollars of gains, and owe nothing.', 'But every dollar of IRA income you add pushes a dollar of gains up, toward the fifteen percent band.'] },

    { id: 'cost', chap: 'What 4% really costs', type: 'bars', kick: 'Federal tax on a withdrawal · married, no other income, 2026', max: 14000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: '$80,000 taxable', sub: 'half is gain', v: 0, col: UP, at: [0, .3] }, { label: '$120,000 taxable', sub: 'all gain', v: 0, col: UP, at: [0, 3] }, { label: '$120,000 from an IRA', sub: 'all ordinary income: 8.4%', v: 10040, col: DN, at: [1, .3] }, { label: 'Convert $40K + sell $80K', sub: '$40,000 of gain', v: 780, col: GOLD, at: [1, 3.4] }],
      beats: ['Eighty thousand from a taxable account where half is gain: zero federal tax. A hundred twenty thousand that is all gain: still zero.', 'A hundred twenty thousand all from a traditional IRA: about ten thousand dollars. And a forty thousand dollar Roth conversion plus eighty thousand of sales: seven hundred eighty. Your account mix matters more than your portfolio size.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · married, both 48, no paycheck, marketplace health insurance',
      steps: [{ n: 'SPEND', h: '$90,000', p: '$21,000 dividends + $69,000 of sales.', col: INFO, at: [0, .3] },
        { n: 'COUNTS', h: '$55,500', p: 'Half of each sale is gain. Tax: $0.', col: UP, at: [1, .3] },
        { n: 'CONVERT', h: '$29,000', p: 'Gains still inside the 0% band. Tax: $0.', col: UP, at: [2, .3] },
        { n: 'HIDDEN', h: '≈ $4,950', p: '$3,500 of health premium + $1,450 state.', col: DN, at: [3, .3] }],
      beats: ['They hold one point four million in a taxable account. They spend twenty-one thousand of dividends, and sell sixty-nine thousand of shares.', 'Half of each sale is gain, so the IRS counts fifty-five thousand five hundred. After the deduction, it is all inside the zero percent band. Federal tax: zero.', 'They convert twenty-nine thousand from a traditional IRA to Roth. Their gains are pushed up, but still inside the band. Federal tax: still zero.', 'The hidden costs: their marketplace premium rises about thirty-five hundred dollars, and state tax about fourteen fifty. Against an expected twenty-two percent on that money later.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'The whole sale as income', p: 'Only the gain counts.', col: DN, at: 1 },
        { icon: 'clock', h: 'Big IRA withdrawals first', p: 'They push gains out of 0%.', col: DN, at: 2 },
        { icon: 'cal', h: 'Fund payouts', p: 'December gains, reinvested dividends.', col: DN, at: 3 },
        { icon: 'building', h: 'Only federal tax', p: 'State and health subsidies too.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating the whole sale as income. Only the gain part counts.', 'Taking big traditional IRA withdrawals first. They push your gains out of the zero percent band.', 'Ignoring fund payouts. Mutual funds can pay out gains every December, and reinvested dividends still count.', 'And looking only at federal tax. State tax and lost health subsidies can cost more.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'WHAT <span style="color:var(--gold)">COUNTS</span>',
      items: [{ icon: 'bank', h: 'Taxable: the gain. IRA: all of it. Roth: none.', col: GOLD },
        { icon: 'percent', h: '$131,100 of gains at 0% for a couple; $65,550 single', col: UP },
        { icon: 'layers', h: 'Ordinary income first; gains stack on top', col: INFO },
        { icon: 'heart', h: 'State tax and health subsidies often matter more', col: DN }],
      beats: ['So, remember. From taxable sales, only the gain counts. From a traditional IRA, all of it. From a Roth, none.', 'In 2026, a married couple with no other income can realize one hundred thirty-one thousand one hundred dollars of gains at zero percent; a single person, sixty-five thousand five fifty.', 'Ordinary income fills the deduction and brackets first, and gains stack on top.', 'And many FIRE households pay little or no federal tax. State tax and health subsidies often matter more.'] },
  ],
});
