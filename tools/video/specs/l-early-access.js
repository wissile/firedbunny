// Money out before 59½ (Taxes in Early Retirement · lesson 3). Restates the lesson. Checked: 50,000 − 32,200 = 17,800 × 10% =
// 1,780; 500,000 × 0.05 ÷ (1 − 1.05^−36.2) = 30,157; Dec 2026 conversion → open Jan 1, 2031.
VIDEO({
  id: 'l-early-access', label: 'Taxes in Early Retirement · Lesson 3', url: 'firedbunny.com/lessons/money-out-before-59-half',
  endLine: 'Build your own bridge in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Taxes in Early Retirement · lesson 3', title: ['MONEY OUT ', 'BEFORE 59½'], size: 200,
      sub: 'Not locked: <span style="color:var(--gold)">build a bridge</span>',
      beats: ['Retirement money is not locked until fifty-nine and a half.', 'Build a bridge, from taxable savings, Roth conversions, seventy-two T payments or the Rule of 55.'] },

    { id: 'open', chap: 'Money always open', type: 'cards', head: 'MONEY <span style="color:var(--up)">ALWAYS OPEN</span>',
      cards: [{ icon: 'bank', h: 'Taxable account', p: 'No age rules. Only the gain is taxed.', col: UP, at: [1, .3] },
        { icon: 'check', h: 'Roth contributions', p: 'What you put in comes out first, any time.', col: GOLD, at: [1, 3] },
        { icon: 'heart', h: 'HSA receipts', p: 'Reimburse old medical bills, tax-free.', col: INFO, at: [1, 5.4] }],
      beats: ['Money from a traditional four oh one K or IRA before fifty-nine and a half is taxed, plus a ten percent penalty, unless an exception applies.', 'But a taxable account has no age rules. Roth IRA contributions come out first, any time, with no tax or penalty. And you can reimburse yourself from an HSA for old medical bills, if you keep the receipts.'] },

    { id: 'ladder', lsize: 38, chap: 'The Roth ladder', type: 'formula', kick: 'Convert each year · each conversion has its own five-year clock, from January 1', label: 'A $40,000 conversion in December 2026',
      formula: 'OPEN FROM JAN 1, 2031', fsize: 116,
      lines: [{ html: 'The converted amount, not its earnings, comes out penalty-free', at: [0, 4] }, { html: 'The catch: <b style="color:var(--gold)">five years of other money</b> while the first rung seasons', at: [1, .3] }],
      beats: ['Each year, convert some traditional IRA money to Roth, ideally taxed at zero to twelve percent. Each conversion then has its own five-year clock, starting January first of the year you convert.', 'The catch: you need five years of other money while the first rung seasons. So start converting the year you stop working, or earlier.'] },

    { id: 'other', chap: '72(t) and the Rule of 55', type: 'versus', kick: 'Two more exits',
      left: { h: '72(t) payments', icon: 'cal', col: GOLD, at: 0, items: ['Fixed yearly payments, any age', '$500K at 50, 5%: ≈ $30,200 a year', 'Until the later of 5 years or 59½'] },
      right: { h: 'The Rule of 55', icon: 'building', col: INFO, at: 1, items: ['Leave in or after the year you turn 55', 'That employer\'s 401(k), no penalty', 'Not IRAs; a rollover loses it'] },
      beats: ['Seventy-two T payments let you take fixed yearly payments at any age, using an IRS formula. Five hundred thousand at fifty pays about thirty thousand two hundred a year. Change them early, and the penalty comes back on every past payment.', 'The Rule of 55: leave your job in or after the year you turn fifty-five, and that employer\'s four oh one K is open, with no penalty. Rolling it to an IRA loses it.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Sam and Ali retire at 45 · spend $50,000 · 4% real · married',
      steps: [{ n: 'HAVE', h: '$1.21M', p: '$250K taxable, $60K Roth basis, $900K IRA.', col: INFO, at: [0, .3] },
        { n: 'EVERY YEAR', h: 'Convert $50,000', p: '$1,780 of federal tax.', col: GOLD, at: [1, .3] },
        { n: '45–49', h: 'Taxable account', p: 'Pays every year.', col: UP, at: [2, .3] },
        { n: '50–51', h: 'Roth basis', p: 'Plus the first seasoned rung.', col: UP, at: [3, .3] },
        { n: '52–59', h: 'The ladder', p: '≈ $580,000 still in the IRA at 59½.', col: UP, at: [4, .3] }],
      beats: ['They have two hundred fifty thousand in a taxable account, sixty thousand of Roth contributions, and nine hundred thousand in IRAs.', 'Each January, they convert fifty thousand to Roth. After the standard deduction, seventeen eight hundred is taxed at ten percent: seventeen eighty a year.', 'Ages forty-five to forty-nine are paid entirely from the taxable account.', 'At fifty and fifty-one, the rest of the taxable account and their Roth contributions pay the year.', 'From fifty-two, each year is paid from conversions made five years earlier. They reach fifty-nine and a half with no penalty, and about five hundred eighty thousand still in the IRA.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'A ladder, no runway', p: 'Rungs need five years.', col: DN, at: 1 },
        { icon: 'warn', h: 'Changing 72(t) early', p: 'The penalty returns, with interest.', col: DN, at: 2 },
        { icon: 'building', h: 'Rolling over at 55', p: 'Loses the Rule of 55.', col: DN, at: 3 },
        { icon: 'heart', h: 'Conversions vs subsidies', p: 'They count as income.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Starting a Roth ladder without five years of other money.', 'Changing seventy-two T payments early. The ten percent comes back on every past payment, plus interest.', 'Rolling your four oh one K into an IRA after leaving at fifty-five.', 'And forgetting that conversions count as income for marketplace health subsidies.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BUILD <span style="color:var(--gold)">THE BRIDGE</span>',
      items: [{ icon: 'bank', h: 'Taxable savings and Roth contributions: any age', col: UP },
        { icon: 'layers', h: 'Each conversion: its own five-year clock', col: GOLD },
        { icon: 'cal', h: '72(t): don\'t change it until 5 years or 59½', col: INFO },
        { icon: 'building', h: 'Rule of 55: the 401(k) of the job you leave', col: VIOLET }],
      beats: ['So, remember. Taxable savings and Roth contributions are open at any age.', 'Each Roth conversion becomes penalty-free after its own five-tax-year clock.', 'Seventy-two T payments avoid the penalty, but must not change until the later of five years or fifty-nine and a half.', 'And the Rule of 55 opens the four oh one K of the job you leave in or after the year you turn fifty-five.'] },
  ],
});
