// How the wheel is taxed (Smart Taxes · lesson 5). Restates the lesson (IRS Pub. 550 rules as the lesson cites them; made-up
// stock). Checked: 48 − 1.20 = 46.80 → 4,680; call 100 − 30 = 70; 5,000 + 90 = 5,090 − 4,680 = 410; 150 + 70 + 410 = 630;
// 2027: 70 + 410 = 480.
VIDEO({
  id: 'l-wheel-tax', label: 'Smart Taxes · Lesson 5', url: 'firedbunny.com/lessons/how-the-wheel-is-taxed',
  endLine: 'All six rules, in detail, in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Smart Taxes · lesson 5', title: ['HOW THE WHEEL ', 'IS TAXED'], size: 180,
      sub: 'Premium is taxed when the option <span style="color:var(--gold)">ends</span>,<br>not when you collect it',
      beats: ['Option premium is taxed when the option ends, not when you collect it.', 'And assignment folds it into the share price.'] },

    { id: 'ends', chap: 'Rule 1', type: 'cards', head: 'RULE 1: TAXED WHEN <span style="color:var(--gold)">THE OPTION ENDS</span>',
      cards: [{ icon: 'clock', h: 'Expires worthless', p: 'Short-term gain on the expiration date.', col: UP, at: [0, 2] },
        { icon: 'receipt', h: 'Bought back', p: 'The difference: a short-term gain or loss.', col: INFO, at: [0, 5] },
        { icon: 'layers', h: 'Assigned', p: 'Folded into the stock trade.', col: GOLD, at: [1, .3] }],
      beats: ['When you sell an option, the premium is not income yet. If it expires worthless, the premium is a short-term gain on that date. If you buy it back, the difference is a short-term gain or loss.', 'If you are assigned, the premium is folded into the stock trade. So a put sold in December that expires in January is taxed in January\'s tax year.'] },

    { id: 'basis', chap: 'Rules 2 and 3', type: 'versus', kick: 'Assignment changes the share price',
      left: { h: 'Assigned put', icon: 'down', col: GOLD, at: 0, items: ['Premium lowers your cost basis', '$48 strike − $1.20 = $46.80 basis', 'Holding period starts the next day'] },
      right: { h: 'Called away', icon: 'up', col: UP, at: 1, items: ['Premium raises your sale price', 'Term follows the shares, not the call', 'A roll is two trades'] },
      beats: ['An assigned put\'s premium is not taxed separately: it lowers the shares\' cost. Sell a forty-eight dollar put for one twenty, and your basis is forty-six eighty.', 'When you are called away, the call premium is added to the sale price, and whether the gain is short- or long-term depends on how long you held the shares.'] },

    { id: 'holding', chap: 'Rule 4', type: 'cards', head: 'RULE 4: CALLS CAN TOUCH <span style="color:var(--down)">YOUR HOLDING PERIOD</span>',
      cards: [{ icon: 'check', h: 'Out of the money', p: 'Qualified: the clock keeps running.', col: UP, at: [0, .3] },
        { icon: 'clock', h: 'In the money', p: 'Under a year held: the call\'s days don\'t count.', col: GOLD, at: [0, 3] },
        { icon: 'warn', h: 'Deep ITM or ≤ 30 days', p: 'A straddle: the clock can reset.', col: DN, at: [1, .3] }],
      beats: ['A qualified covered call that is out of the money changes nothing. One that is in the money stops the clock: for shares held a year or less, those days do not count toward long-term.', 'A deep in-the-money call, or one with thirty days or less, can form a tax straddle that wipes out the holding period. Hold shares thirteen months, and still pay short-term tax.'] },

    { id: 'more', chap: 'Rules 5 and 6', type: 'versus', kick: 'Wash sales, and index options',
      left: { h: 'Wash sales apply', icon: 'warn', col: DN, at: 0, items: ['Sell at a loss, then a put is assigned', 'Within 30 days: a wash sale', 'Deep ITM puts can count too'] },
      right: { h: 'SPX and XSP: Section 1256', icon: 'percent', col: INFO, at: 1, items: ['60% long-term, 40% short-term', 'Marked to market at year end', 'SPY, QQQ options: ordinary rules'] },
      beats: ['Wash sales apply to options too. Sell a stock at a loss, and get assigned on a put on it within thirty days: that is a wash sale.', 'Broad index options like S P X and X S P are Section twelve fifty-six contracts, taxed sixty percent long-term and forty short-term. Options on E T Fs like S P Y follow the ordinary rules.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · one wheel across New Year · made-up stock, one contract, taxable account',
      steps: [{ n: 'DEC 18', h: '+$150', p: 'Put expires: taxed in 2026.', col: UP, at: [0, .3] },
        { n: 'DEC 21', h: '$120 collected', p: 'Jan 15 put: nothing taxed in 2026.', col: GOLD, at: [1, .3] },
        { n: 'JAN 15', h: 'Basis $4,680', p: 'Assigned at $48 − $1.20.', col: INFO, at: [2, .3] },
        { n: 'CALLS', h: '+$70', p: 'Sold $100, bought back $30.', col: UP, at: [3, .3] },
        { n: 'APR 16', h: '+$410', p: '$5,000 + $90 − $4,680.', col: UP, at: [4, .3] }],
      beats: ['In November 2026, sell a fifty dollar put for one fifty. It expires December eighteenth: a one hundred fifty dollar short-term gain for 2026.', 'On December twenty-first, sell a forty-eight dollar put expiring in January, for one twenty. The cash arrives in 2026, but nothing is taxed for 2026.', 'Assigned on January fifteenth, 2027. Your basis is forty-six eighty a share. The one twenty is never taxed on its own.', 'Sell a call for a hundred, and buy it back for thirty: a seventy dollar gain. Then sell a new call for ninety.', 'Called away in April: five thousand ninety of proceeds, minus forty-six eighty, is a four hundred ten dollar gain. Six hundred thirty in all, all short-term.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: 'Taxing it when paid', p: 'It is taxed when the option ends.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Counting it twice', p: 'An assigned put\'s premium belongs in basis, once.', col: DN, at: 2 },
        { icon: 'clock', h: 'Deep ITM calls', p: 'Reset the holding period.', col: DN, at: 3 },
        { icon: 'warn', h: 'Loss, then assigned', p: 'Within 30 days: a wash sale.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Counting premium as income in the year the cash arrived. It is taxed when the option ends.', 'Paying tax on an assigned put\'s premium and also using the full strike as your basis.', 'Selling deep in-the-money calls on shares held under a year, which turns a long-term gain short-term.', 'And selling shares at a loss, then getting assigned on a put on the same stock within thirty days.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TAXED WHEN <span style="color:var(--gold)">IT ENDS</span>',
      items: [{ icon: 'clock', h: 'Sold options are taxed when they end, not when paid', col: GOLD },
        { icon: 'layers', h: 'Puts lower your basis; calls raise your sale price', col: UP },
        { icon: 'warn', h: 'ITM covered calls can stop or reset the holding period', col: DN },
        { icon: 'percent', h: 'SPX and XSP: 60/40. SPY and QQQ options: not.', col: INFO }],
      beats: ['So, remember. Sold options are taxed when they expire, are bought back or are assigned, not when you collect the premium.', 'An assigned put\'s premium lowers your basis, and a called-away call\'s premium raises your sale price.', 'In-the-money covered calls can suspend or reset your holding period.', 'And S P X and X S P options get sixty forty treatment. S P Y and Q Q Q options do not.'] },
  ],
});
