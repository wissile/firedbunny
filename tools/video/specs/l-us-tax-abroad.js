// US taxes follow you abroad (Retiring Abroad · lesson 1). Restates the lesson (2026 US rules). Checked: 30,000 + 40,000 + 19,000
// = 89,000 > 44,000 → 85% × 38,000 = 32,300; 30,000 + 40,000 + 32,300 = 102,300; − 32,200 = 70,100; ordinary 30,100 → 2,480 +
// 12% × 5,300 = 3,116; gains under 98,900 at 0%.
VIDEO({
  id: 'l-us-tax-abroad', label: 'Retiring Abroad · Lesson 1', url: 'firedbunny.com/lessons/us-taxes-follow-you-abroad',
  endLine: 'Compare the exclusion and the credit in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retiring Abroad · lesson 1', title: ['U.S. TAXES FOLLOW ', 'YOU ABROAD'], size: 150,
      sub: 'The filing <span style="color:var(--gold)">never stops</span>',
      beats: ['The U S taxes its citizens on worldwide income, wherever they live.', 'Exclusions and credits stop most double tax, but the filing never stops.'] },

    { id: 'tools', chap: 'Two tools', type: 'versus', kick: 'Two ways to avoid double tax',
      left: { h: 'Foreign earned income exclusion', icon: 'cash', col: GOLD, at: 0, items: ['Up to $132,900 per person, 2026', 'Wages and self-employment only', 'Nothing for retirees\' income'] },
      right: { h: 'Foreign tax credit', icon: 'scale', col: UP, at: 2, items: ['Dollar for dollar, tax paid abroad', 'Best in high-tax countries', 'Needs U.S. tax to cancel'] },
      beats: ['The foreign earned income exclusion leaves up to one hundred thirty-two thousand nine hundred dollars of foreign earned income off your return.', 'But earned means wages and self-employment. It does nothing for dividends, gains, IRA withdrawals or Social Security.', 'The foreign tax credit is a dollar-for-dollar credit for income tax you pay abroad. It is the main tool for retirees, and works best in high-tax countries.'] },

    { id: 'treaty', chap: 'Treaties and reports', type: 'cards', head: 'TREATIES, <span style="color:var(--gold)">AND REPORTS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'book', h: 'The saving clause', p: 'The U.S. keeps taxing citizens.', col: INFO, at: [0, .3] },
        { icon: 'bank', h: 'FBAR', p: 'All foreign accounts over $10,000, at any moment.', col: DN, at: [1, .3] },
        { icon: 'receipt', h: 'Form 8938', p: 'Abroad: $200K year end / $300K any time, single.', col: GOLD, at: [1, 3.4] },
        { icon: 'flag', h: 'Your last state', p: 'Change domicile, license and voting.', col: VIOLET, at: [1, 6] }],
      beats: ['Tax treaties decide which country taxes first, but almost every U S treaty has a saving clause: the U S keeps taxing its citizens as if the treaty did not exist.', 'File an F B A R when all your foreign accounts together top ten thousand dollars at any moment. Form eighty-nine thirty-eight has higher thresholds. And your last state may keep taxing you, unless you prove the move.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a retired couple abroad, both 63 · married filing jointly, 2026 U.S. rules',
      steps: [{ n: 'INCOME', h: '$108,000', p: 'Gains $40K, IRA $30K, Social Security $38K.', col: INFO, at: [0, .3] },
        { n: 'SS', h: '$32,300 taxable', p: '85% of it.', col: GOLD, at: [1, .3] },
        { n: 'TAXABLE', h: '$70,100', p: 'After the $32,200 deduction.', col: INFO, at: [2, .3] },
        { n: 'TAX', h: '≈ $3,100', p: 'Gains at 0%. Plus an FBAR.', col: UP, at: [3, .3] }],
      beats: ['They live on forty thousand of dividends and gains, thirty thousand of IRA withdrawals, and thirty-eight thousand of Social Security. None of it is earned, so the exclusion is zero.', 'Their provisional income is well over the line, so eighty-five percent of Social Security is taxable.', 'After the standard deduction, taxable income is seventy thousand one hundred.', 'The ordinary part costs about thirty-one hundred dollars, and the gains sit in the zero percent band. They also file an F B A R, and a tax return in their new country.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: '"No more U.S. filing"', p: 'Citizens file every year.', col: DN, at: 1 },
        { icon: 'cash', h: 'Exclusion for retirees', p: 'Earned income only.', col: DN, at: 2 },
        { icon: 'bank', h: 'Forgetting the FBAR', p: 'A separate online filing.', col: DN, at: 3 },
        { icon: 'scale', h: 'Exclusion by habit', p: 'In a high-tax country, credit.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking you stop filing U S taxes once you move.', 'Expecting the earned income exclusion to shelter retirement income.', 'Forgetting the F B A R. It is a separate online filing.', 'And claiming the exclusion by habit in a high-tax country, where the foreign tax credit can leave less U S tax.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TWO <span style="color:var(--gold)">RETURNS</span>',
      items: [{ icon: 'globe', h: 'File a 1040 wherever you live, plus the host return', col: INFO },
        { icon: 'cash', h: 'The exclusion: earned income only, $132,900', col: GOLD },
        { icon: 'scale', h: 'The credit: the main tool for retirees', col: UP },
        { icon: 'bank', h: 'FBAR over $10,000; Form 8938 above higher lines', col: DN }],
      beats: ['So, remember. U S citizens file a ten forty wherever they live, and usually a return in their new country too.', 'The earned income exclusion covers wages and self-employment only.', 'The foreign tax credit is the main tool for retirees, and the saving clause keeps your U S return.', 'And file an F B A R above ten thousand dollars in foreign accounts.'] },
  ],
});
