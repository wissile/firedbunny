// Know your net worth (Money Foundations · lesson 5). Restates the lesson. Example: a mid-career snapshot. Checked:
// 25 + 180 + 40 + 450 + 22 = 717K; 717 − 310 = 407K; 450 − 310 = 140K equity; 25 + 180 + 40 = 245K investable;
// 2,000 × 12 = 24,000.
VIDEO({
  id: 'l-net-worth', label: 'Money Foundations · Lesson 5', url: 'firedbunny.com/lessons/know-your-net-worth',
  endLine: 'Start your tracker with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Money Foundations · lesson 5', title: ['KNOW YOUR ', 'NET WORTH'], size: 200,
      sub: 'Your financial scoreboard.<br>The <span style="color:var(--gold)">direction</span> matters more than the size.',
      beats: ['Net worth is your financial scoreboard: everything you own, minus everything you owe.', 'The direction matters more than the size.'] },

    { id: 'own', chap: 'Own and owe', type: 'versus', kick: 'Net worth = what you own − what you owe',
      left: { h: 'What you own', icon: 'up', col: UP, at: 0, items: ['Cash, retirement accounts, investments', 'Your home, at today\'s sale price', 'Cars, at resale value'] },
      right: { h: 'What you owe', icon: 'down', col: DN, at: 1, items: ['Mortgage, car and student loans', 'Cards, medical bills, 401(k) loans', 'Payoff amounts, not payments'] },
      beats: ['What you own: cash and savings, retirement accounts, investments, your home at what it would sell for today, and cars at their resale value. Future paychecks and a hoped-for inheritance do not count.', 'What you owe: your mortgage, car and student loans, credit cards, medical bills, four oh one K loans and buy-now-pay-later balances. Use the payoff amount, not the monthly payment.'] },

    { id: 'three', chap: 'Three numbers', type: 'cards', head: 'THREE NUMBERS <span style="color:var(--gold)">WORTH WATCHING</span>',
      cards: [{ icon: 'scale', h: 'Net worth', p: 'Everything you own minus everything you owe.', col: GOLD, at: [0, .3] },
        { icon: 'candle', h: 'Investable', p: 'Cash and investments. What can pay for retirement.', col: UP, at: [0, 2.6] },
        { icon: 'drop', h: 'Liquid', p: 'What you can reach within days, without penalties.', col: INFO, at: [0, 5.4] }],
      beats: ['Three numbers are worth watching. Net worth. Investable net worth: cash and investments only, what can actually pay for retirement. And liquid net worth: what you could reach within days, without penalties.', 'A paid-off home is valuable, but you cannot buy groceries with it without selling or borrowing. Write the numbers down on one day a month or a quarter, with a note on why they moved.'] },

    { id: 'order', chap: 'The order', type: 'timeline', kick: 'If it is negative, work in this order · common in your twenties', head: 'THE <span style="color:var(--gold)">ORDER</span>',
      steps: [{ n: '01', h: 'Starter cushion', p: '$500 to $1,000.', col: INFO, at: [0, 0.3] },
        { n: '02', h: 'The 401(k) match', p: 'The full employer match.', col: UP, at: [0, 2] },
        { n: '03', h: 'High-interest debt', p: 'Cards averaged about 21%.', col: DN, at: [0, 3.4] },
        { n: '04', h: 'Emergency fund', p: '3 to 6 months.', col: GOLD, at: [2, 0.3] },
        { n: '05', h: 'HSA, Roth IRA', p: 'Then max the 401(k).', col: VIOLET, at: [2, 1.8] },
        { n: '06', h: 'Taxable investing', p: 'A brokerage account.', col: UP, at: [2, 3.4] }],
      beats: ['A negative net worth is common in your twenties, mostly from student loans.', 'The order this site uses: a starter cushion, then enough in the four oh one K to get the full employer match, then pay off high-interest debt, like credit cards at about twenty-one percent.', 'Then the full emergency fund, then an HSA and a Roth IRA, then max out the four oh one K, and then invest in a taxable brokerage account.'] },

    { id: 'example', chap: 'Example', type: 'stack', kick: 'Example · a mid-career snapshot · thousands of dollars', unit: 0.7,
      cols: [{ x: 420, w: 380, label: 'What they own · $717K', at: [0, .3], parts: [{ v: 245, col: UP, label: 'Cash + investments $245K', at: [0, .6] }, { v: 450, col: INFO, label: 'Home $450K', at: [0, 2.6] }, { v: 22, col: '#56627e', label: '', at: [0, 4] }] },
        { x: 1120, w: 380, label: 'Who owns it · $717K', at: [1, .3], sign: '=', parts: [{ v: 310, col: DN, label: 'Mortgage $310K', at: [1, .6] }, { v: 407, col: GOLD, label: 'Net worth $407K', at: [1, 2.6] }] }],
      beats: ['They own twenty-five thousand in cash, a hundred eighty thousand in retirement accounts, forty thousand in a brokerage account, a home worth four fifty, and cars worth twenty-two thousand. Seven hundred seventeen thousand in all.', 'They owe a three hundred ten thousand dollar mortgage, so net worth is four hundred seven thousand.', 'But investable net worth, cash plus investments, is two hundred forty-five thousand. That is what could fund retirement today. They save two thousand a month, and judge the multi-year trend, not one bad quarter.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'house', h: 'Hopeful values', p: 'Home and car at real resale prices.', col: DN, at: 1 },
        { icon: 'clock', h: 'Checking daily', p: 'Monthly or quarterly is enough.', col: DN, at: 2 },
        { icon: 'search', h: 'Hidden debts', p: '401(k) loans, BNPL, medical bills.', col: DN, at: 3 },
        { icon: 'user', h: 'Comparing with friends', p: 'Compare with your own past.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Valuing the home at what you hope it will sell for, or the car at what you paid.', 'Checking daily, and reacting to every market swing. Monthly or quarterly is enough.', 'Forgetting easy-to-miss debts: four oh one K loans, medical bills and buy-now-pay-later plans.', 'And comparing your number with friends, instead of with your own past.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'YOUR <span style="color:var(--gold)">SCOREBOARD</span>',
      items: [{ icon: 'scale', h: 'Own minus owe. Write it down on a schedule.', col: GOLD },
        { icon: 'candle', h: 'Watch investable net worth: a home doesn\'t pay the bills', col: UP },
        { icon: 'layers', h: 'Cushion, match, debt, emergency fund, HSA/Roth, 401(k), taxable', col: INFO },
        { icon: 'up', h: 'The trend over years matters more than any month', col: VIOLET }],
      beats: ['So, remember. Net worth is what you own minus what you owe. Write it down on a schedule.', 'Watch investable net worth: your home and car do not pay the bills.', 'The order: a starter cushion, the full match, high-interest debt, the full emergency fund, an HSA and Roth IRA, max the four oh one K, then taxable investing.', 'And the trend over years matters more than any one month.'] },
  ],
});
