// Traditional or Roth? (Retirement Accounts · lesson 1). Restates the lesson. Example: Maya, 26, $58,000, 12% bracket,
// $6,000 a year for 35 years at 7%. Checked: 12% × 6,000 = 720; 6,000 × ((1.07^35 − 1) ÷ 0.07) × 1.07 ≈ 887,500; × 78% ≈
// 692,200; side account of 720 a year ≈ 106,500, after 15% on gains ≈ 94,300; total ≈ 786,500; 887,500 − 786,500 ≈ 101,000.
VIDEO({
  id: 'l-trad-vs-roth', label: 'Retirement Accounts · Lesson 1', url: 'firedbunny.com/lessons/traditional-or-roth',
  endLine: 'Compare both with your own rates in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retirement Accounts · lesson 1', title: ['TRADITIONAL ', 'OR ROTH?'], size: 200,
      sub: 'Compare your tax rate <span style="color:var(--gold)">now</span><br>with your rate <span style="color:var(--gold)">later</span>',
      beats: ['Traditional skips tax now, and taxes withdrawals. Roth taxes you now, and never again.', 'So compare your tax rate now with later.'] },

    { id: 'two', chap: 'Two flavors', type: 'versus', kick: 'Two ways to get the same tax break',
      left: { h: 'Traditional', icon: 'clock', col: INFO, at: 0, items: ['A deduction today', 'Grows untaxed', 'Every dollar out is taxed as income'] },
      right: { h: 'Roth', icon: 'check', col: UP, at: 1, items: ['Taxed going in', 'Grows untaxed', 'Qualified withdrawals: tax-free'] },
      beats: ['A traditional four oh one K or IRA gives you a deduction today: the money goes in before income tax, grows untaxed, and every dollar you take out later is taxed as income.', 'A Roth works the other way: you pay tax first, it grows, and qualified withdrawals in retirement are tax-free, growth included.'] },

    { id: 'question', lsize: 35, chap: 'The one question', type: 'formula', kick: 'Same rate now and later? A tie: 22% at the start or the end of a multiplication', label: 'The one question',
      formula: 'IS YOUR RATE HIGHER NOW, OR LATER?', fsize: 96,
      lines: [{ html: 'Low rate now: lean <b style="color:var(--up)">Roth</b> · peak earning years: lean <b style="color:var(--gold)">traditional</b>', at: [0, 4] }, { html: 'Social Security and required withdrawals can keep your later rate high', at: [1, .3] }],
      beats: ['If the tax rates are the same, the two end up equal. So it comes down to one guess: is your rate higher now, or in retirement? Lean Roth when your rate is low now, early in your career. Lean traditional in your peak earning years.', 'And your retirement rate depends on Social Security, pensions and required withdrawals. A big traditional balance can push it up.'] },

    { id: 'tilts', chap: 'What tilts to Roth', type: 'cards', head: 'THE FINE PRINT THAT <span style="color:var(--gold)">TILTS TOWARD ROTH</span>', perRow: 4, height: 400,
      cards: [{ icon: 'layers', h: 'Limits per dollar', p: 'At the max, a Roth shelters more.', col: UP, at: [0, .3] },
        { icon: 'cal', h: 'No required withdrawals', p: 'Roth IRAs, and Roth 401(k)s since 2024.', col: GOLD, at: [0, 3] },
        { icon: 'heart', h: 'Heirs', p: 'Inherit Roth money tax-free.', col: INFO, at: [1, .3] },
        { icon: 'cash', h: 'Contributions back', p: 'Any time, tax- and penalty-free.', col: VIOLET, at: [1, 2] }],
      beats: ['Limits are per dollar contributed, so seventy-five hundred in a Roth is worth more than seventy-five hundred in a traditional IRA: none of it belongs to the IRS. Roth IRAs, and now Roth four oh one Ks, have no required withdrawals.', 'Heirs inherit Roth money tax-free. And contributions can come back out of a Roth IRA at any time. Holding some of each gives you a lever in retirement.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Maya, 26, earns $58,000 (12% bracket) · $6,000 a year for 35 years at 7%', max: 1000000, fmt: (v) => '$' + Math.round(v / 1000) + 'K',
      items: [{ label: 'Roth', sub: 'all tax-free', v: 887500, col: UP, at: [1, .3] }, { label: 'Traditional', sub: 'taxed at 22% later', v: 692200, col: INFO, at: [2, .3] }, { label: 'Traditional + invested savings', sub: 'the $720 a year, too', v: 786500, col: GOLD, at: [2, 3] }],
      notes: [{ html: 'Roth leaves her about <b style="color:var(--up)">$101,000 more</b>: 12% going in, not 22% coming out', at: [3, .3], top: 250 }],
      beats: ['After the standard deduction, Maya\'s top federal bracket is twelve percent. Traditional would cut her tax by seven hundred twenty dollars a year.', 'At seven percent for thirty-five years, six thousand a year grows to about eight hundred eighty-seven thousand in either account. In the Roth, all of it is hers, tax-free.', 'In the traditional account, with a twenty-two percent rate in retirement, she keeps about six hundred ninety-two thousand. Even if she invested every tax saving, that adds only about ninety-four thousand.', 'So Roth leaves Maya about a hundred one thousand dollars more, because she paid twelve percent going in, instead of twenty-two coming out.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cash', h: 'Spending the deduction', p: 'It only works if invested.', col: DN, at: 1 },
        { icon: 'down', h: '"I\'ll be in a lower bracket"', p: 'Not always.', col: DN, at: 2 },
        { icon: 'cal', h: 'Traditional in a low year', p: 'Roth costs little then.', col: DN, at: 3 },
        { icon: 'layers', h: 'One bucket only', p: 'Every dollar raises taxable income.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing traditional for the deduction, then spending the tax saving. The comparison only works if the saving is invested.', 'Assuming you will be in a lower bracket in retirement. Social Security and required withdrawals can keep your rate high.', 'Going all traditional in a low-income year, when Roth money costs very little tax.', 'And putting everything in one bucket. With only traditional money, every retirement dollar raises your taxable income.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'NOW <span style="color:var(--gold)">OR LATER</span>',
      items: [{ icon: 'scale', h: 'Same rate: a tie. Lower now: Roth. Higher now: traditional.', col: GOLD },
        { icon: 'heart', h: 'Roth: no required withdrawals, tax-free to heirs', col: UP },
        { icon: 'layers', h: 'At the limit, a Roth shelters more', col: INFO },
        { icon: 'sliders', h: 'Holding both gives control in retirement', col: VIOLET }],
      beats: ['So, remember. The same rate now and later means a tie. A lower rate now favors Roth, and a higher rate now favors traditional.', 'Roth money has no required withdrawals, and passes to heirs tax-free.', 'At the contribution limit, a Roth shelters more, because none of it is owed to the IRS.', 'And holding both gives you control over your taxable income in retirement.'] },
  ],
});
