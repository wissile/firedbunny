// The backdoor Roth IRA, step by step (Retirement Accounts · lesson 3). Restates the lesson (2026 limits). Example: Priya,
// $45,000 rollover IRA, 24% bracket. Checked: 7,500 + 1,100 = 8,600; 7,500 ÷ 52,500 = 14.3%; 85.7% × 7,500 = 6,429; × 24% =
// 1,543; 92,500 ÷ 100,000 = 92.5%; 2 × 7,500 = 15,000.
VIDEO({
  id: 'l-backdoor-roth', label: 'Retirement Accounts · Lesson 3', url: 'firedbunny.com/lessons/backdoor-roth-ira-step-by-step',
  endLine: 'Walk through Form 8606 in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retirement Accounts · lesson 3', title: ['THE BACKDOOR ', 'ROTH IRA'], size: 190,
      sub: 'Contribute after tax, convert,<br>report it on <span style="color:var(--gold)">Form 8606</span>',
      beats: ['High earners can still fund a Roth IRA.', 'Put after-tax money in a traditional IRA, convert it, and report it on Form 8606.'] },

    { id: 'gap', chap: 'Who it is for', type: 'versus', kick: 'Roth IRA contributions phase out at higher incomes · 2026',
      left: { h: 'Roth contributions', icon: 'x', col: DN, at: 0, items: ['Phase out at $153–168K single', '$242–252K married, joint'] },
      right: { h: 'Roth conversions', icon: 'check', col: UP, at: 1, items: ['No income limit at all', 'Legal, widely used', 'The normal IRS forms'] },
      beats: ['Roth IRA contributions phase out at higher incomes.', 'But there is no income limit on converting a traditional IRA to a Roth. The backdoor uses that gap. It is legal, widely used, and follows the normal IRS forms.'] },

    { id: 'steps', chap: 'The steps', type: 'timeline', kick: 'The steps · you can\'t undo a conversion', head: 'FIVE <span style="color:var(--gold)">STEPS</span>',
      steps: [{ n: '01', h: 'Two accounts', p: 'A traditional and a Roth IRA, same broker.', col: INFO, at: [0, .3] },
        { n: '02', h: 'Contribute', p: '$7,500 ($8,600 at 50+). No deduction.', col: GOLD, at: [0, 2.6] },
        { n: '03', h: 'Convert', p: 'Within days, so earnings are tiny.', col: UP, at: [1, .3] },
        { n: '04', h: 'Invest', p: 'Inside the Roth.', col: UP, at: [1, 2.2] },
        { n: '05', h: 'Form 8606', p: 'With your tax return.', col: VIOLET, at: [1, 3.6] }],
      beats: ['Open both accounts at the same broker. Contribute up to seventy-five hundred dollars to the traditional IRA, and take no deduction. This after-tax money is your basis.', 'Convert it to your Roth IRA, many people within days, so there are few earnings to tax. Invest inside the Roth. And file Form 8606 with your tax return.'] },

    { id: 'prorata', lsize: 36, chap: 'The pro-rata rule', type: 'formula', kick: 'All your traditional, rollover, SEP and SIMPLE IRAs count as one pot, on December 31', label: '$7,500 of basis + $92,500 of old pre-tax money',
      formula: '92.5% OF THE CONVERSION IS TAXABLE', fsize: 96,
      lines: [{ html: 'The fix: roll pre-tax IRA money into your 401(k) before December 31', at: [2, .3] }, { html: '401(k)s and Roth IRAs don\'t count. Each spouse is checked separately.', at: [2, 4] }],
      beats: ['Here is the trap. The IRS treats all your traditional, rollover, SEP and SIMPLE IRAs as one pot, on December thirty-first. Each converted dollar carries the same mix as the whole pot.', 'With seventy-five hundred of basis and ninety-two thousand of old pre-tax money, ninety-two and a half percent of the conversion is taxable.', 'The fix: roll the pre-tax IRA money into your current four oh one K, if the plan accepts roll-ins, before December thirty-first.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Priya and Sam earn $310,000, 24% bracket · Priya has a $45,000 rollover IRA', max: 2500, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Convert as is', sub: '85.7% of $7,500 taxable', v: 1543, col: DN, at: [1, .3] }, { label: 'Roll to the 401(k) first', sub: 'pre-tax IRA balance: $0', v: 0, col: UP, at: [2, .3] }],
      notes: [{ html: 'They move <b style="color:var(--up)">$15,000</b> into Roth IRAs with almost no tax, and file Form 8606', at: [3, .3], top: 250 }],
      beats: ['If Priya contributes seventy-five hundred after tax and converts it, her pot on December thirty-first is fifty-two thousand five hundred. Only about fourteen percent of it is after-tax.', 'So about eighty-six percent of the conversion is taxable: about fifteen hundred forty dollars of tax.', 'Instead, in October, she rolls the forty-five thousand into her current four oh one K, which accepts roll-ins. Her pre-tax IRA balance is now zero.', 'In November she contributes seventy-five hundred, converts it a week later, and files Form 8606. Sam does the same with his own IRAs, which are checked separately.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'A forgotten IRA', p: 'Rollover, SEP, SIMPLE: all count.', col: DN, at: 1 },
        { icon: 'receipt', h: 'No Form 8606', p: 'Basis taxed twice.', col: DN, at: 2 },
        { icon: 'x', h: 'Taking a deduction', p: 'It must be nondeductible.', col: DN, at: 3 },
        { icon: 'clock', h: 'The five-year clock', p: 'On partly taxable conversions.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Forgetting an old rollover, SEP or SIMPLE IRA. The pro-rata rule counts every one of them on December thirty-first.', 'Not filing Form 8606. Without it, the IRS can treat your after-tax contribution as pre-tax, and tax it twice.', 'Taking a deduction for the traditional IRA contribution. A backdoor contribution must be nondeductible.', 'And forgetting the five-year clock on a conversion that was partly taxable. Withdrawing the taxed part early can cost a ten percent penalty.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">BACKDOOR</span>',
      items: [{ icon: 'check', h: 'No income limit on conversions: contribute after tax, convert', col: UP },
        { icon: 'cal', h: 'Pro-rata looks at all pre-tax IRA money on December 31', col: DN },
        { icon: 'building', h: 'Roll pre-tax IRAs into a 401(k) first', col: GOLD },
        { icon: 'receipt', h: 'File Form 8606 every year you do it', col: INFO }],
      beats: ['So, remember. No income limit applies to Roth conversions, so high earners can contribute after tax, and convert.', 'The pro-rata rule looks at all your pre-tax IRA money on December thirty-first of the conversion year.', 'Rolling pre-tax IRA money into a four oh one K first makes the conversion almost tax-free.', 'And file Form 8606 every year you do it.'] },
  ],
});
