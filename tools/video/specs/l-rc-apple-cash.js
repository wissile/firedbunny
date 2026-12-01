// Apple's cash flow: where the money went (Read a Real Company · lesson 4). Restates the lesson (Apple fiscal 2026 cash flow
// statement as the lesson cites it). Checked: Hoppy 3,040 + 200 − 300 + 100 = 3,040; − 600 = 2,440. Apple 132.2 + 27.8 − 14.9
// = 145.1; 13.4 + 13.8 + 0.6 = 27.8; 145.1 − 9.0 = 136.1; 86.4 + 15.7 = 102.1 = 75% of 136.1; 145.1 − 17.3 − 127.4 = 0.4;
// 35.9 + 0.4 = 36.3.
VIDEO({
  id: 'l-rc-apple-cash', label: 'Read a Real Company · Lesson 4', url: 'firedbunny.com/lessons/apples-cash-flow-where-the-money-went',
  endLine: 'Follow every line of the cash in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 4', title: ['APPLE\'S CASH FLOW: ', 'WHERE THE MONEY WENT'], size: 130,
      sub: 'Profit is an accounting number.<br>Cash is what <span style="color:var(--gold)">lands in the bank</span>.',
      beats: ['Profit is an accounting number. Cash is what actually lands in the bank.', 'So follow Apple\'s cash, from the register to shareholders.'] },

    { id: 'hoppy', chap: 'Profit vs cash', type: 'formula', kick: 'Hoppy\'s Coffee Cart, a made-up business, in June', label: 'Profit: $3,040',
      formula: 'PROFIT → CASH', fsize: 120,
      lines: [{ html: '+$200 wear on the machine · −$300 extra beans · +$100 bill not yet paid', at: [0, 2] }, { html: '= <b>$3,040</b> operating cash · − $600 grinder = <b style="color:var(--up)">$2,440</b> free cash', at: [1, .3] }, { html: 'The owner takes a <b style="color:var(--gold)">$1,000</b> dividend', at: [1, 4.6] }],
      beats: ['At Hoppy\'s Coffee Cart, June profit was three thousand forty dollars. Add back two hundred of wear on the espresso machine: a cost, but no cash left. Subtract three hundred for extra beans stocked, and add a hundred for a bean bill not yet paid.', 'Operating cash is three thousand forty. A new six hundred dollar grinder leaves two thousand four hundred forty of free cash flow, and the owner takes a thousand dollar dividend. Apple works the same way, only bigger.'] },

    { id: 'sections', chap: 'Three sections', type: 'stack', kick: 'Apple, fiscal 2026 · twelve months to September 26, 2026', unit: 2.9,
      cols: [{ x: 420, w: 380, label: 'Cash in', at: [0, .3], parts: [{ v: 145.1, col: UP, label: 'Operating +$145.1B', at: [0, .6] }] },
        { x: 1120, w: 380, label: 'Cash out', at: [1, .3], parts: [{ v: 17.3, col: INFO, label: 'Investing −$17.3B', at: [1, .6] }, { v: 127.4, col: DN, label: 'Financing −$127.4B', at: [1, 2.6] }] }],
      extra: (t, c) => tag(960, 300, 'cash rose just $0.4B: $35.9B → $36.3B', GOLD, { fs: 24, al: 'c', op: pr(t, at(c, 2) + .3, .5) }),
      beats: ['Apple\'s cash flow statement covers its whole fiscal year. Net income was one hundred thirty-two point two billion. Operating cash, from running the business, was one hundred forty-five point one billion.', 'Investing, in equipment and securities, took seventeen point three billion. Financing, buybacks, dividends and debt, took one hundred twenty-seven point four billion.', 'Add them up, and cash rose just four hundred million dollars. Almost everything the business made went back out, mostly to shareholders.'] },

    { id: 'opcash', chap: 'Profit to operating cash', type: 'stack', kick: 'From net income to operating cash · fiscal 2026', unit: 2.6,
      cols: [{ x: 420, w: 380, label: 'Profit + add-backs', at: [0, .3], parts: [{ v: 132.2, col: GOLD, label: 'Net income $132.2B', at: [0, .6] }, { v: 27.8, col: VIOLET, label: '+ Non-cash $27.8B', at: [1, .3] }] },
        { x: 1120, w: 380, label: 'Where it ended up', at: [2, .3], parts: [{ v: 145.1, col: UP, label: 'Operating cash $145.1B', at: [3, .3] }, { v: 14.9, col: DN, label: 'Tied up $14.9B', at: [2, .6] }] }],
      beats: ['Two kinds of corrections turn profit into cash. Start with net income: one hundred thirty-two point two billion.', 'Add back costs that used no cash this year: depreciation of thirteen point four billion, stock pay of thirteen point eight billion, and other items: twenty-seven point eight billion in all.', 'Then the day-to-day loop of customers, inventory and suppliers tied up fourteen point nine billion. Apple stocked up on parts, and was owed more, while owing its own suppliers more.', 'So operating cash was one hundred forty-five point one billion.'] },

    { id: 'fcf', chap: 'Free cash flow', type: 'formula', kick: 'Free cash flow = operating cash − capex', label: 'Fiscal 2026',
      formula: '$145.1B − $9.0B = $136.1B', fsize: 116,
      lines: [{ html: 'Depreciation <b>$13.4B</b> vs capex <b>$9.0B</b>', at: [0, 3.4] }, { html: 'September quarter alone: about <b style="color:var(--gold)">$25.9B</b> (our math)', at: [1, .3] }],
      beats: ['Subtract capex, nine billion dollars of spending on equipment, and free cash flow was one hundred thirty-six point one billion for the year.', 'In the September quarter alone, it was about twenty-five point nine billion, by FiredBunny\'s math.'] },

    { id: 'payout', chap: 'Where it went', type: 'bars', kick: 'Where Apple\'s cash went · fiscal 2026', max: 120, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Buybacks', sub: 'the biggest use', v: 86.4, col: GOLD, at: [0, .4] }, { label: 'Debt repaid', sub: '', v: 18.3, col: INFO, at: [0, 3] }, { label: 'Dividends', sub: '$0.27 a quarter', v: 15.7, col: UP, at: [0, 5] }, { label: 'Stock-pay taxes', sub: 'for employees', v: 6.8, col: '#56627e', at: [1, 3] }, { label: 'Securities', sub: 'still Apple\'s money', v: 5.9, col: '#3a4766', at: [1, 4.4] }],
      notes: [{ html: 'Buybacks + dividends: <b style="color:var(--gold)">$102.1B</b>, or 75% of free cash flow', at: [1, .3], top: 250 }],
      beats: ['Buybacks of eighty-six point four billion were the biggest use of cash, then debt repayment of eighteen point three billion, and dividends of fifteen point seven billion.', 'Buybacks and dividends together came to one hundred two point one billion: seventy-five percent of free cash flow. The rest went to taxes on employee stock, other items, and securities, which are still Apple\'s money in another pocket.'] },

    { id: 'eps', chap: 'Buybacks and EPS', type: 'formula', kick: 'September quarter', label: 'Why EPS grew faster than profit',
      formula: 'PROFIT +11.8% · SHARES −1.6% · EPS +13.5%', fsize: 82,
      lines: [{ html: 'Stock pay of <b>$13.8B</b> creates new shares that buybacks must soak up', at: [1, .3] }],
      beats: ['In the September quarter, net income rose eleven point eight percent, and the share count fell one point six percent, so EPS rose thirteen and a half percent. The buybacks turned profit growth into faster EPS growth.', 'But stock pay is a real cost to shareholders. It creates new shares, and part of every buyback just soaks them up. So check how much the share count actually falls.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Net income as cash', p: 'Check operating and free cash flow every time.', col: DN, at: 1 },
        { icon: 'building', h: 'Forgetting capex', p: 'Some companies must spend heavily just to keep going.', col: DN, at: 2 },
        { icon: 'lock', h: 'Securities as "spent"', p: 'It is still the company\'s money.', col: DN, at: 3 },
        { icon: 'cal', h: 'Q4 as one quarter', p: 'Apple shows the full year. Subtract nine months.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating net income as cash. Check operating cash flow and free cash flow every time.', 'Forgetting capex. Operating cash looks great at companies that must spend heavily just to keep going.', 'Counting cash parked in securities as spent. It is still the company\'s money, in another pocket.', 'And reading a fourth-quarter cash flow statement as one quarter. Apple shows the full year, so subtract the first nine months to get the quarter.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FOLLOW <span style="color:var(--gold)">THE CASH</span>',
      items: [{ icon: 'cash', h: 'Operating cash = profit + non-cash costs ± working capital', p: '$145.1B against $132.2B of profit.', col: UP },
        { icon: 'building', h: 'Free cash flow = operating cash − capex: $136.1B', col: GOLD },
        { icon: 'coin', h: 'Buybacks were the biggest use, then debt and dividends', col: INFO },
        { icon: 'down', h: 'A shrinking share count lifts EPS faster than net income', col: VIOLET }],
      beats: ['So, remember. Operating cash is profit, plus non-cash costs, plus or minus working capital: one hundred forty-five billion against one hundred thirty-two billion of profit.', 'Free cash flow is operating cash minus capex: one hundred thirty-six billion for the year.', 'Buybacks were the biggest use of cash, then debt repayment, and dividends.', 'And a shrinking share count makes EPS grow faster than net income.'] },
  ],
});
