// Stock options: ISOs and NSOs (Company Benefits · lesson 7). Restates the lesson (AMT and NSO tax figures are the lesson's
// simplified estimates). Example: Lee, 4,000 ISOs, $5 strike, $30 valuation. Checked: 4,000 × 5 = 20,000; (30 − 5) × 4,000 =
// 100,000; (40 − 5) × 4,000 = 140,000.
VIDEO({
  id: 'l-stock-options', label: 'Company Benefits · Lesson 7', url: 'firedbunny.com/lessons/stock-options-isos-and-nsos',
  endLine: 'Talk through your own grant with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 7', title: ['STOCK OPTIONS: ', 'ISOS AND NSOS'], size: 164,
      sub: 'When and how you exercise<br>decides <span style="color:var(--gold)">most of the tax</span>',
      beats: ['An employee stock option lets you buy shares at a fixed strike price.', 'When and how you exercise decides most of the tax.'] },

    { id: 'what', chap: 'What you get', type: 'formula', kick: 'The right to buy shares at a fixed strike, usually vesting over time, often expiring after 10 years', label: 'At exercise',
      formula: 'SPREAD = (PRICE − STRIKE) × SHARES', fsize: 100,
      lines: [{ html: 'Worth something only when the price is above the strike', at: [0, 4] }],
      beats: ['An employee stock option is the right to buy company shares at a fixed strike price, usually the share value on the grant date. Options vest over time and typically expire ten years after grant. To own the shares, you exercise: pay the strike for each share. The gap to the market price is the spread.'] },

    { id: 'types', chap: 'NSOs and ISOs', type: 'versus', kick: 'Two kinds of employee stock option',
      left: { h: 'NSOs', icon: 'receipt', col: GOLD, at: 0, items: ['The spread is taxed as pay at exercise', 'With Social Security and Medicare', 'Often only 22% withheld'] },
      right: { h: 'ISOs', icon: 'clock', col: INFO, at: 1, items: ['No regular tax at exercise', 'But the spread counts for AMT', 'Hold 2 yrs from grant, 1 from exercise: all long-term'] },
      beats: ['With a non-qualified stock option, the spread at exercise is taxed as pay, with Social Security and Medicare. Employers usually withhold a flat twenty-two percent, so at higher incomes, NSOs leave the same April gap as RSUs.', 'Exercising an incentive stock option creates no regular income tax, but the spread counts for the alternative minimum tax, even if you cannot sell the shares yet. Sell at least two years after grant and one year after exercise, and the whole gain is long-term.'] },

    { id: 'ways', chap: 'Ways to exercise', type: 'cards', head: 'WAYS TO <span style="color:var(--gold)">EXERCISE</span>',
      cards: [{ icon: 'cash', h: 'Exercise and sell', p: 'Cashless, at a public company. Taxed as pay, no stock risk.', col: UP, at: [0, .3] },
        { icon: 'lock', h: 'Exercise and hold', p: 'Cash for the strike and the tax, plus the stock risk.', col: GOLD, at: [0, 3] },
        { icon: 'cal', h: 'Early, with an 83(b)', p: 'File within 30 days. Miss it and it\'s gone.', col: DN, at: [1, .3] }],
      beats: ['At a public company, you can exercise and sell at once: taxed as pay, with no stock risk. Or exercise and hold, which needs cash for the strike and any tax, and carries the stock risk.', 'Some startups let you exercise before vesting. Filing an eighty-three b election within thirty days taxes today\'s spread, often zero, instead of a bigger one later. At private companies, exercise only what you can afford to lose.'] },

    { id: 'leave', chap: 'When you leave', type: 'formula', kick: 'Most plans give a short window to exercise vested options after you leave', label: 'Check before you resign',
      formula: 'OFTEN 90 DAYS', fsize: 150,
      lines: [{ html: 'ISOs exercised over 3 months after leaving are taxed as NSOs', at: [0, 4] }, { html: 'Unexercised options that are worth something <b style="color:var(--down)">disappear</b>', at: [0, 7] }],
      beats: ['Most plans give you a short window, often ninety days, to exercise vested options after you leave. ISOs exercised more than three months after you leave are taxed as NSOs. And unexercised options that are worth something simply disappear when the window closes.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Lee, single, $160,000 salary · 4,000 vested ISOs at a $5 strike · shares valued at $30',
      steps: [{ n: 'CASH', h: '$20,000', p: '4,000 × $5 to exercise.', col: INFO, at: [0, .3] },
        { n: 'SPREAD', h: '$100,000', p: 'Not regular income for an ISO.', col: GOLD, at: [1, .3] },
        { n: 'AMT', h: '≈ $17,000', p: 'As NSOs: ≈ $27,400 tax + ≈ $3,500 payroll.', col: DN, at: [2, .3] },
        { n: 'QUALIFYING', h: 'Sold at $40', p: '$140,000 over the strike: all long-term.', col: UP, at: [3, .3] }],
      beats: ['Exercising costs four thousand times five dollars: twenty thousand dollars of cash.', 'The spread is twenty-five dollars times four thousand: a hundred thousand dollars. For an ISO, that is not regular income.', 'But for the alternative minimum tax, it is added to income. On these numbers, the simplified estimate is about seventeen thousand dollars of AMT. With NSOs instead, it would be about twenty-seven thousand of income tax, plus payroll tax.', 'Lee holds the required time, then sells at forty dollars: the whole hundred forty thousand dollar gain over the strike is long-term. But it took twenty thousand plus the AMT in cash, and a year of single-stock risk.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: 'ISOs without an AMT check', p: 'Tax on gains you can\'t sell.', col: DN, at: 1 },
        { icon: 'cal', h: 'Missing the window', p: 'Options in the money, expired.', col: DN, at: 2 },
        { icon: 'clock', h: 'A late 83(b)', p: '30 days, no exceptions.', col: DN, at: 3 },
        { icon: 'down', h: 'Holding for the rate', p: 'While the value falls.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Exercising a large batch of ISOs without checking AMT, then owing tax on paper gains you cannot sell.', 'Letting vested, in-the-money options expire after leaving the job, because the ninety-day window passed.', 'Missing the thirty-day deadline for an eighty-three b election after an early exercise.', 'And holding a startup\'s shares for the long-term rate while its value falls, so the tax saved is far smaller than the loss.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'EXERCISE <span style="color:var(--gold)">WITH A PLAN</span>',
      items: [{ icon: 'receipt', h: 'NSO spread: taxed as pay. ISO spread: can trigger AMT.', col: GOLD },
        { icon: 'clock', h: 'ISOs: 2 years from grant, 1 from exercise, all long-term', col: INFO },
        { icon: 'cash', h: 'Plan the cash for the strike and the tax first', col: UP },
        { icon: 'cal', h: 'Know your post-termination window, often 90 days', col: DN }],
      beats: ['So, remember. An NSO\'s spread at exercise is taxed as pay. An ISO\'s spread can trigger AMT instead.', 'ISOs held two years from grant and one year from exercise give an all long-term gain.', 'Plan the cash for the strike and the tax, before you exercise.', 'And know your post-termination window, often ninety days.'] },
  ],
});
