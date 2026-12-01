// Your home and taxes (Home and Real Estate · lesson 3). Restates the lesson (Section 121, 2026 rules). Checked: 12/24 × 250,000
// = 125,000; 1,050,000 × 6% = 63,000 → 987,000; 350,000 + 60,000 = 410,000; 987,000 − 410,000 = 577,000; − 500,000 = 77,000;
// × 15% = 11,550; 27,000 × 3.8% = 1,026; without receipts 137,000 − 77,000 = 60,000 × 15% = 9,000; 14,000 + 8,000 = 22,000.
VIDEO({
  id: 'l-home-taxes', label: 'Home and Real Estate · Lesson 3', url: 'firedbunny.com/lessons/your-home-and-taxes',
  endLine: 'Check your own deduction in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Home and Real Estate · lesson 3', title: ['YOUR HOME ', 'AND TAXES'], size: 200,
      sub: 'Up to <span style="color:var(--gold)">$500,000</span> of profit, tax-free',
      beats: ['Up to two hundred fifty thousand dollars of profit on your home, five hundred thousand for a married couple, can be tax-free.', 'The yearly deductions help fewer people than you think.'] },

    { id: 'exclusion', lsize: 34, chap: 'The home-sale exclusion', type: 'formula', kick: 'Section 121 · your main home', label: 'Gain excluded from tax',
      formula: '$250,000 · $500,000 JOINT', fsize: 116,
      lines: [{ html: 'Owned and lived in it 24 months of the last 5 years · once every 2 years', at: [0, 3.4] }, { html: 'Moved early for work or health? 12 of 24 months = <b style="color:var(--gold)">$125,000</b>', at: [1, .3] }],
      beats: ['Sell your main home at a profit, and you can exclude up to two hundred fifty thousand dollars of gain, or five hundred thousand married filing jointly. You must have owned and lived in it at least twenty-four months of the five years before the sale.', 'Sell early because of a new job, health or an unforeseeable event, and you get a share: twelve months out of twenty-four excludes up to one hundred twenty-five thousand.'] },

    { id: 'basis', chap: 'Your cost basis', type: 'versus', kick: 'Gain = sale price − selling costs − adjusted basis',
      left: { h: 'Raises your basis', icon: 'check', col: UP, at: 0, items: ['A new roof', 'An addition or a remodel', 'Keep every receipt'] },
      right: { h: 'Does not', icon: 'x', col: DN, at: 1, items: ['Repairs that keep it in shape', 'Depreciation claimed is taxed on sale', 'Even when the rest is excluded'] },
      beats: ['Your adjusted basis is what you paid, plus certain purchase costs, plus capital improvements, like a new roof, an addition or a remodel. Keep the receipts as long as you own the home, and a few years after.', 'Repairs that only keep the home in shape do not count. And depreciation from a home office or rental use is taxed on sale.'] },

    { id: 'deduct', chap: 'Why most get no break', type: 'bars', kick: 'Married, no state income tax · $14,000 mortgage interest + $8,000 property tax · 2026', max: 40000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Itemized', sub: 'interest + property tax', v: 22000, col: GOLD, at: [1, .3] }, { label: 'Standard deduction', sub: 'married filing jointly', v: 32200, col: UP, at: [1, 2.6] }],
      notes: [{ html: 'The mortgage saves them <b style="color:var(--down)">nothing extra</b>', at: [2, .3], top: 250 }],
      beats: ['Mortgage interest is deductible on up to seven hundred fifty thousand dollars of loan, and property tax shares the forty thousand four hundred dollar SALT cap. But all of these are itemized deductions.', 'A couple with fourteen thousand of mortgage interest and eight thousand of property tax has twenty-two thousand of deductions, well under the thirty-two thousand two hundred standard deduction.', 'So the mortgage saves them nothing extra. Only about one in ten households itemized under the 2018 to 2024 rules.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a married couple sells after nine years',
      steps: [{ n: 'BASIS', h: '$410,000', p: '$350,000 + $60,000 kitchen and roof.', col: INFO, at: [0, .3] },
        { n: 'SALE', h: '$987,000', p: '$1,050,000 − 6% selling costs.', col: GOLD, at: [1, .3] },
        { n: 'GAIN', h: '$577,000', p: '$500,000 excluded: $77,000 taxable.', col: UP, at: [2, .3] },
        { n: 'TAX', h: '$12,576', p: '$11,550 at 15% + $1,026 NIIT.', col: DN, at: [3, .3] }],
      beats: ['They bought for three hundred fifty thousand and added a kitchen and a new roof for sixty thousand: a basis of four hundred ten thousand.', 'They sell for one million fifty thousand, and pay six percent in selling costs, receiving nine hundred eighty-seven thousand.', 'The gain is five hundred seventy-seven thousand. Five hundred thousand is excluded, so seventy-seven thousand is taxable.', 'At fifteen percent, that is eleven thousand five fifty, plus ten twenty-six of net investment income tax. Without the receipts, the capital gains tax alone would be nine thousand dollars higher.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Tossing receipts', p: 'Your basis drops to the price.', col: DN, at: 1 },
        { icon: 'cal', h: 'Renting it out too long', p: 'The 2-of-5 window closes.', col: DN, at: 2 },
        { icon: 'house', h: 'Buying "for the deduction"', p: 'When you don\'t itemize.', col: DN, at: 3 },
        { icon: 'card', h: 'HELOC for cards or a car', p: 'That interest isn\'t deductible.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Throwing away receipts for improvements. Without proof, more of the gain is taxed.', 'Moving out and renting the home for years, then selling after the two-of-five-year window has closed.', 'Buying a bigger home or taking a bigger loan for the deduction, when you do not even itemize.', 'And using a HELOC to pay off cards or buy a car, and expecting to deduct the interest.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'KEEP <span style="color:var(--gold)">THE RECEIPTS</span>',
      items: [{ icon: 'house', h: '$250,000 ($500,000 married) tax-free after 2 of 5 years', col: UP },
        { icon: 'receipt', h: 'Improvements raise your basis; repairs don\'t', col: GOLD },
        { icon: 'scale', h: 'Deductions help only if itemizing beats $16,100 / $32,200', col: INFO },
        { icon: 'heart', h: 'Heirs get a step-up in basis. A gift does not.', col: VIOLET }],
      beats: ['So, remember. Up to two hundred fifty thousand dollars of home-sale gain, five hundred thousand married, is tax-free after two years of owning and living there.', 'Capital improvements raise your basis; repairs do not. Keep the receipts.', 'Mortgage interest and property tax only help if itemizing beats the standard deduction.', 'And heirs get a step-up in basis. A gift during your life passes on your old basis.'] },
  ],
});
