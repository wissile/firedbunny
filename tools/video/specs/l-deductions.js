// Deductions and credits worth knowing (Smart Taxes · lesson 2). Restates the lesson (2026 rules). Example: married, $180,000,
// one child. Checked: 180,000 − 20,000 = 160,000 (20,000 × 22% = 4,400); 14,000 + 9,500 + 3,000 − 800 = 25,700; 32,200 −
// 25,700 = 6,500; 160,000 − 32,200 − 2,000 = 125,800; 2,480 + 9,120 + 5,500 = 17,100; − 2,200 = 14,900 (8.3%).
VIDEO({
  id: 'l-deductions', label: 'Smart Taxes · Lesson 2', url: 'firedbunny.com/lessons/deductions-and-credits-worth-knowing',
  endLine: 'Check every break that fits you in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Smart Taxes · lesson 2', title: ['DEDUCTIONS AND ', 'CREDITS WORTH KNOWING'], size: 128,
      sub: 'Know which fit your life,<br>and <span style="color:var(--gold)">claim every one</span>',
      beats: ['A deduction shrinks the income you are taxed on. A credit shrinks the tax itself.', 'Know which ones fit your life, and claim every one.'] },

    { id: 'vs', chap: 'Deduction or credit', type: 'versus', kick: 'Which is worth more?',
      left: { h: 'A $1,000 deduction', icon: 'percent', col: GOLD, at: 0, items: ['Lowers taxable income', 'Saves your marginal rate', '$220 in the 22% bracket'] },
      right: { h: 'A $1,000 credit', icon: 'check', col: UP, at: 1, items: ['Comes off the tax itself', 'Saves $1,000', 'Some are refundable'] },
      beats: ['A deduction lowers taxable income, so it saves your marginal rate: a thousand dollar deduction in the twenty-two percent bracket saves two hundred twenty.', 'A credit comes off the tax bill itself: a thousand dollar credit saves a thousand dollars. Some are even refundable.'] },

    { id: 'standard', lsize: 35, chap: 'Standard or itemize', type: 'formula', kick: 'You take whichever is bigger · 2026', label: 'The standard deduction',
      formula: '$16,100 SINGLE · $32,200 JOINT', fsize: 110,
      lines: [{ html: 'Itemized: SALT (capped at $40,400), mortgage interest, charity, medical', at: [0, 4] }, { html: 'Close? <b style="color:var(--gold)">Bunch</b> two years of giving into one', at: [1, .3] }],
      beats: ['You take whichever is bigger: the standard deduction, or your itemized total. Itemized deductions are mainly state and local taxes, capped at forty thousand four hundred, mortgage interest, charity, and big medical costs.', 'Most people take the standard deduction. If you are close, bunch: give two years of donations in one year, itemize that year, and take the standard the next.'] },

    { id: 'new', chap: 'New deductions', type: 'cards', head: 'NO ITEMIZING NEEDED · <span style="color:var(--gold)">2025–2028</span>', perRow: 4, height: 420,
      cards: [{ icon: 'user', h: 'Seniors', p: '+$6,000 per person 65+, phasing out above $75,000.', col: INFO, at: [0, .3] },
        { icon: 'cash', h: 'Tips', p: 'Up to $25,000 of qualified tips.', col: GOLD, at: [0, 3] },
        { icon: 'clock', h: 'Overtime', p: 'The extra "half", up to $12,500 ($25,000 joint).', col: UP, at: [0, 5] },
        { icon: 'heart', h: 'Charity (2026 on)', p: '$1,000 of cash gifts, $2,000 joint.', col: VIOLET, at: [1, .3] }],
      beats: ['New deductions that work without itemizing: an extra six thousand dollars per person sixty-five and over, up to twenty-five thousand of qualified tips, and the extra half of overtime pay, up to twelve thousand five hundred.', 'And from 2026, permanently, up to a thousand dollars of cash charity gifts, two thousand for couples, even with the standard deduction.'] },

    { id: 'credits', chap: 'Credits', type: 'cards', head: 'CREDITS: WORTH MORE <span style="color:var(--gold)">PER DOLLAR</span>', perRow: 4, height: 420,
      cards: [{ icon: 'user', h: 'Child tax credit', p: '$2,200 per child under 17, up to $1,700 refundable.', col: UP, at: [0, .3] },
        { icon: 'heart', h: 'Dependent care', p: '20% to 50% of up to $3,000 ($6,000 for two+).', col: INFO, at: [0, 3] },
        { icon: 'book', h: 'Education', p: 'Up to $2,500 per student, first four years.', col: GOLD, at: [1, .3] },
        { icon: 'cash', h: 'Saver\'s credit', p: 'Up to 50% of $2,000 saved, at lower incomes.', col: VIOLET, at: [1, 2.6] }],
      beats: ['The child tax credit is twenty-two hundred dollars per child under seventeen. The child and dependent care credit covers twenty to fifty percent of child care costs.', 'Education credits pay up to twenty-five hundred per student for the first four years of college. And the saver\'s credit pays up to half of what lower-income savers put into retirement.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · married filing jointly, two salaries totaling $180,000, one child aged 6 · 2026',
      steps: [{ n: '401(K)', h: '$20,000 saved', p: 'AGI $160,000. Saves $4,400 of tax.', col: UP, at: [0, .3] },
        { n: 'ITEMIZE?', h: '$25,700 vs $32,200', p: 'The standard deduction wins.', col: GOLD, at: [1, .3] },
        { n: 'TAX', h: '$17,100', p: 'On $125,800, after $2,000 of gifts.', col: INFO, at: [2, .3] },
        { n: 'CREDIT', h: '$14,900', p: 'After the $2,200 child credit: 8.3% of pay.', col: UP, at: [3, .3] }],
      beats: ['They put twenty thousand into their four oh one Ks. At twenty-two percent, that alone saves forty-four hundred dollars of tax.', 'Their itemized total, taxes, mortgage interest and charity, comes to twenty-five seven hundred. The standard deduction of thirty-two two hundred is bigger, so they take it.', 'They still deduct two thousand of cash gifts without itemizing. Tax on the rest: seventeen thousand one hundred.', 'And the twenty-two hundred dollar child tax credit comes straight off the bill: fourteen thousand nine hundred, about eight percent of their pay.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Itemizing by habit', p: 'The standard often wins.', col: DN, at: 1 },
        { icon: 'search', h: 'Missing new deductions', p: 'They don\'t need itemizing.', col: DN, at: 2 },
        { icon: 'scale', h: 'Deduction = credit', p: '$1,000 deducted saves $220.', col: DN, at: 3 },
        { icon: 'heart', h: 'DAF gifts, double-dipping', p: 'Know the rules.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Itemizing out of habit. With today\'s standard deduction, most households are better off with it.', 'Missing the new senior, tips, overtime, car loan or charity deductions because you do not itemize. They do not require it.', 'Treating a deduction like a credit. A thousand dollar deduction at twenty-two percent saves two hundred twenty.', 'And expecting the non-itemizer charity deduction for donor-advised fund gifts, or claiming child care with both FSA dollars and the credit.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CLAIM <span style="color:var(--gold)">EVERY ONE</span>',
      items: [{ icon: 'check', h: 'Credits beat deductions dollar for dollar', col: UP },
        { icon: 'scale', h: 'The bigger of standard or itemized. Bunch if close.', col: GOLD },
        { icon: 'cash', h: 'Pre-tax 401(k), HSA and IRA: the deduction you control', col: INFO },
        { icon: 'cal', h: 'Senior, tips, overtime, car loan: 2025–2028, no itemizing', col: VIOLET }],
      beats: ['So, remember. Credits beat deductions, dollar for dollar.', 'Take the bigger of the standard deduction or your itemized total, and bunch if you are close.', 'Pre-tax four oh one K, HSA and IRA money is the deduction you control most.', 'And the senior, tips, overtime and car loan deductions run from 2025 to 2028, and work without itemizing. Check every credit that fits.'] },
  ],
});
