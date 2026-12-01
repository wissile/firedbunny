// Tax treaties: the France example (Retiring Abroad · lesson 2). Restates the lesson (2026 French rates; the lesson's "Couple at
// 62" estimate at 1.12 USD/EUR). Checked: 10,000 × 18.6% = 1,860; 1,260 + 2,290 + 3,320 + 2,490 = 9,360 EUR; 3,320 + 2,490 =
// 5,810; 9,360 × 1.12 = 10,483; 2,330 − 1,259 = 1,071; 10,483 + 1,071 = 11,554 = 12.2% of 95,000.
VIDEO({
  id: 'l-treaty-france', label: 'Retiring Abroad · Lesson 2', url: 'firedbunny.com/lessons/tax-treaties-the-france-example',
  endLine: 'Try both French options in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retiring Abroad · lesson 2', title: ['TAX TREATIES: ', 'THE FRANCE EXAMPLE'], size: 140,
      sub: 'The treaty decides who gives the credit,<br><span style="color:var(--gold)">not whether you file</span>',
      beats: ['France taxes you because you live there. The U S taxes you because you are a citizen.', 'The treaty decides who gives the credit, not whether you file.'] },

    { id: 'who', chap: 'Who taxes what', type: 'cards', head: 'WHO TAXES <span style="color:var(--gold)">WHAT</span>', perRow: 4, height: 420,
      cards: [{ icon: 'shield', h: 'U.S. Social Security', p: 'Taxed only by the U.S.', col: UP, at: [0, .3] },
        { icon: 'receipt', h: '401(k) and IRA', p: 'France first; the U.S. credits it.', col: GOLD, at: [0, 3] },
        { icon: 'coin', h: 'U.S. dividends', p: 'A French credit removes the income tax.', col: INFO, at: [1, .3] },
        { icon: 'warn', h: 'Roth IRA', p: 'French treatment uncertain.', col: DN, at: [1, 3] }],
      beats: ['Under the U S-France treaty, U S Social Security paid to a French resident is taxed only by the U S. Four oh one K and IRA withdrawals are taxed by France first, and the U S gives a credit.', 'U S citizens get a French credit that removes French income tax on U S dividends. And a Roth IRA is a question mark in France.'] },

    { id: 'charges', lsize: 35, lsize: 38, chap: 'Social charges', type: 'formula', kick: 'The part people forget · 2026', label: 'French flat tax on dividends and gains',
      formula: '12.8% + 18.6% = 31.4%', fsize: 120,
      lines: [{ html: 'Income tax + social charges, from the first euro by default', at: [0, 4] }, { html: '€10,000 of dividends or gains: <b style="color:var(--down)">€1,860</b> of charges, even at 0% income tax', at: [1, .3] }],
      beats: ['On top of income tax, France levies social charges on investment income: eighteen point six percent in 2026. So the flat tax on dividends and gains is thirty-one point four percent.', 'Social charges start at the first euro. Ten thousand euros of dividends or gains can cost eighteen hundred sixty, even when income tax is zero.'] },

    { id: 'example', chap: 'Example', type: 'stack', kick: 'Example · a couple of 62 in Bordeaux · $95,000 a year · tax in dollars, 1.12 per euro', unit: 0.034,
      cols: [{ x: 420, w: 380, label: 'In France', at: [0, .3], parts: [{ v: 1411, col: GOLD, label: 'Income tax on the 401(k)', at: [0, .6] }, { v: 2565, col: INFO, label: 'Flat tax on gains', at: [1, .3] }, { v: 6507, col: DN, label: 'Social charges ≈ $6,500', at: [1, 2] }] },
        { x: 1120, w: 380, label: 'In the U.S.', at: [2, .3], parts: [{ v: 1071, col: VIOLET, label: 'On Social Security $1,071', at: [2, .6] }] }],
      extra: (t, c) => tag(960, 300, '≈ $11,550 in all: 12.2% of income', GOLD, { fs: 24, al: 'c', op: pr(t, at(c, 3) + .3, .5) }),
      beats: ['They take dividends and gains, a four oh one K withdrawal, and Social Security. France taxes the four oh one K money: about twelve hundred sixty euros.', 'The gains pay the flat tax, and social charges hit both gains and dividends: about fifty-eight hundred euros, the biggest piece.', 'The U S taxes everything, credits the French tax on the four oh one K part, and keeps about ten seventy on Social Security.', 'In all, about eleven thousand five hundred fifty dollars: twelve point two percent. In a U S state with no income tax, it would have been about twenty-three hundred.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'flag', h: 'Dual citizenship helps', p: 'You get both.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Only income tax', p: '18.6% social charges.', col: DN, at: 2 },
        { icon: 'percent', h: '"0% covers my gains"', p: 'Flat tax by default.', col: DN, at: 3 },
        { icon: 'warn', h: 'Roth stays tax-free', p: 'Uncertain in France.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Believing dual citizenship removes a tax. A dual citizen living in France gets both.', 'Looking only at income tax. Social charges hit most investment income from the first euro.', 'Assuming the zero percent band covers your gains. By default they pay the flat tax, unless you elect the scale for all your investment income.', 'And assuming a Roth IRA stays tax-free in France.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BOTH <span style="color:var(--gold)">COUNTRIES</span>',
      items: [{ icon: 'globe', h: 'France taxes residents; the U.S. taxes citizens', col: INFO },
        { icon: 'shield', h: 'Social Security: U.S. only. 401(k): France first.', col: UP },
        { icon: 'percent', h: 'Investments: 12.8% flat tax unless you elect the scale', col: GOLD },
        { icon: 'receipt', h: '18.6% social charges from the first euro', col: DN }],
      beats: ['So, remember. France taxes residents on worldwide income, and the U S taxes citizens. A dual citizen in France files in both.', 'U S Social Security is taxed only by the U S. Four oh one K and IRA withdrawals are taxed by France first.', 'Investment income pays the twelve point eight percent flat tax, unless you elect the scale for all of it.', 'And social charges of eighteen point six percent apply from the first euro. Have a U S-French tax professional check your numbers.'] },
  ],
});
