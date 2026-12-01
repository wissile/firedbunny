// Rental property: the real numbers (Home and Real Estate · lesson 5). Restates the lesson (made-up duplex). Checked: 2,600 − 156
// − 244 − 260 − 238 − 133 = 1,568 → 18,815 a year = 7.2% of 260,000; 195,000 at 7.75% = 1,397; 18,815 − 16,764 = 2,051 = 2.8%
// of 72,800; 208,000 ÷ 27.5 = 7,564; interest 15,053; 18,815 − 15,053 − 7,564 = −3,801; 25,000 − 10,000 = 15,000; × 22% = 836;
// principal 1,711.
VIDEO({
  id: 'l-rental', label: 'Home and Real Estate · Lesson 5', url: 'firedbunny.com/lessons/rental-property-the-real-numbers',
  endLine: 'Run any deal in the rental property calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Home and Real Estate · lesson 5', title: ['RENTAL PROPERTY: ', 'THE REAL NUMBERS'], size: 128,
      sub: 'It pays you <span style="color:var(--gold)">only after</span> every cost',
      beats: ['A rental pays you only after vacancy, repairs, management, taxes and the mortgage.', 'Depreciation then changes the tax picture.'] },

    { id: 'four', chap: 'Four numbers', type: 'cards', head: 'FOUR NUMBERS <span style="color:var(--gold)">THAT MATTER</span>', perRow: 4, height: 420,
      cards: [{ icon: 'receipt', h: 'NOI', p: 'Rent collected − operating costs. No mortgage.', col: INFO, at: [0, .3] },
        { icon: 'percent', h: 'Cap rate', p: 'Yearly NOI ÷ price, as if paid in cash.', col: GOLD, at: [0, 4] },
        { icon: 'cash', h: 'Cash flow', p: 'NOI − the mortgage: what reaches your bank.', col: UP, at: [1, .3] },
        { icon: 'target', h: 'Cash-on-cash', p: 'Yearly cash flow ÷ cash you put in.', col: VIOLET, at: [1, 3] }],
      beats: ['Net operating income is rent you actually collect, minus operating costs: vacancy, manager, repairs, property tax, insurance. It leaves out the mortgage. The cap rate is yearly N O I divided by the price.', 'Cash flow is N O I minus the mortgage: what reaches your bank account. And cash-on-cash is yearly cash flow divided by the cash you put in.'] },

    { id: 'costs', chap: 'Costs people forget', type: 'cards', head: 'THE COSTS <span style="color:var(--down)">PEOPLE FORGET</span>', perRow: 4, height: 420,
      cards: [{ icon: 'cal', h: 'Vacancy', p: 'Often 5% to 10% of rent.', col: DN, at: [0, .3] },
        { icon: 'user', h: 'Management', p: '8% to 12% of rent collected.', col: DN, at: [0, 2.6] },
        { icon: 'drop', h: 'Repairs and big items', p: 'Roofs, heating, appliances: 5–10% each.', col: DN, at: [0, 4.6] },
        { icon: 'percent', h: 'The 1% rule', p: 'Rarely works now: typical rent ≈ 0.53% of value.', col: GOLD, at: [1, .3] }],
      beats: ['Vacancy: empty weeks between tenants, often budgeted at five to ten percent of rent. Management: eight to twelve percent of collected rent. And repairs, and big-ticket items like roofs and water heaters.', 'The old one percent rule rarely works now: typical U S rent is about half a percent of value a month.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a $260,000 duplex renting for $2,600 a month · 25% down at 7.75% · made-up',
      steps: [{ n: 'NOI', h: '$1,568 a month', p: 'After vacancy, manager, repairs, tax, insurance. Cap 7.2%.', col: INFO, at: [0, .3] },
        { n: 'CASH', h: '$171 a month', p: 'After the $1,397 mortgage. 2.8% cash-on-cash.', col: UP, at: [1, .3] },
        { n: 'TAX', h: '−$3,801', p: 'After $15,053 interest, $7,564 depreciation.', col: GOLD, at: [2, .3] },
        { n: 'SAVED', h: '≈ $836', p: 'Offsets pay at 22%.', col: UP, at: [3, .3] }],
      beats: ['Take off vacancy, a ten percent manager fee, a ten percent repair reserve, property tax and insurance: N O I is fifteen sixty-eight a month, about eighteen thousand eight hundred a year. A seven point two percent cap rate.', 'The loan costs thirteen ninety-seven a month, so cash flow is one seventy-one. On seventy-two thousand eight hundred put in, that is two point eight percent cash-on-cash.', 'Then the building\'s depreciation, seventy-five sixty-four a year, and fifteen thousand of interest turn it into a tax loss of thirty-eight hundred, while you collected cash.', 'At a hundred twenty thousand of income, the loss offsets your pay, saving about eight hundred thirty-six. Thin, but positive.'] },

    { id: 'deprec', chap: 'Depreciation and passive losses', type: 'cards', head: 'DEPRECIATION AND <span style="color:var(--gold)">PASSIVE LOSSES</span>',
      cards: [{ icon: 'building', h: 'Depreciation', p: 'The building over 27.5 years. Land never.', col: GOLD, at: [0, .3] },
        { icon: 'scale', h: '$25,000 allowance', p: 'Shrinks from $100K to $150K of MAGI.', col: INFO, at: [0, 4] },
        { icon: 'receipt', h: 'At sale', p: 'Recapture up to 25%. A 1031 exchange defers.', col: DN, at: [1, .3] }],
      beats: ['The IRS lets you deduct the building over twenty-seven and a half years. If you actively participate, up to twenty-five thousand dollars of losses can offset your pay, shrinking between one hundred and one hundred fifty thousand of income.', 'At sale, the depreciation is recaptured at up to twenty-five percent. A ten thirty-one exchange into another property defers it all.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Rent as income', p: 'Without vacancy and repairs.', col: DN, at: 1 },
        { icon: 'up', h: 'Gains as cash', p: 'They don\'t pay for the roof.', col: DN, at: 2 },
        { icon: 'scale', h: 'Losses vs a big salary', p: 'Gone above $150,000 of MAGI.', col: DN, at: 3 },
        { icon: 'warn', h: 'Forgetting recapture', p: 'Up to 25% when you sell.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Counting rent as income without vacancy, repairs and big replacements.', 'Treating price gains and loan paydown as cash. They do not pay for the roof when it leaks.', 'Expecting rental losses to cut taxes on a high salary. Above a hundred fifty thousand of income, the allowance is gone.', 'And forgetting recapture. Plan the exit, or a ten thirty-one exchange, before you buy.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'AFTER <span style="color:var(--gold)">EVERY COST</span>',
      items: [{ icon: 'cash', h: 'Judge it by cash flow after every cost and the mortgage', col: UP },
        { icon: 'drop', h: 'Budget vacancy, management, repairs and reserves', col: DN },
        { icon: 'building', h: 'Depreciation can show a loss while you collect cash', col: GOLD },
        { icon: 'receipt', h: 'Recapture at up to 25%; a 1031 defers it', col: INFO }],
      beats: ['So, remember. Judge a rental by cash flow after every cost and the mortgage, plus cap rate and cash-on-cash.', 'Budget vacancy, management, repairs and big-ticket reserves before you trust any deal.', 'Depreciation on the building can create a tax loss while you collect cash.', 'And at sale, depreciation is recaptured at up to twenty-five percent. A ten thirty-one exchange defers the tax.'] },
  ],
});
