// The three statements (Company Fundamentals · lesson 1). Example from the lesson (DEMO Corp, made up, one year): revenue $500M −
// costs $440M = net income $60M, margin 12%; cash flow: $60M + $25M depreciation = $85M from operations; − $50M capex = $35M
// free cash flow; balance sheet: assets $900M − debt $400M = equity $500M; debt to equity 0.8.
VIDEO({
  id: 'l-statements', label: 'Company Fundamentals · Lesson 1', url: 'firedbunny.com/lessons/three-statements',
  endLine: 'Read all three reports in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Fundamentals · lesson 1', title: ['THE THREE ', 'STATEMENTS'], size: 180,
      sub: 'Income, balance sheet and cash flow:<br>what each report <span style="color:var(--gold)">tells you</span>',
      beats: ['Every public company publishes three financial statements each quarter.', 'They answer three questions. Did it make money? What does it own and owe? And where did the cash go?'] },

    { id: 'income', chap: 'Income statement', type: 'stack', kick: 'Income statement · DEMO Corp, a made-up company, one year', unit: .9,
      cols: [{ x: 420, w: 380, label: 'Revenue', at: [0, .3], parts: [{ v: 500, col: INFO, label: 'Sales $500M', at: [0, 2] }] },
        { x: 1120, w: 380, label: 'Where it went', at: [1, .3], sign: '=', parts: [{ v: 440, col: '#3a4766', label: 'All costs $440M', at: [1, .6] }, { v: 60, col: UP, label: 'Net income $60M', at: [1, 3] }] }],
      extra: (t, c) => tag(1310, 280, 'profit margin: $60M ÷ $500M = 12%', GOLD, { fs: 24, al: 'c', op: pr(t, at(c, 2) + .3, .5) }),
      beats: ['The income statement shows sales, called revenue, minus costs. What is left is profit, also called net income, or earnings.', 'DEMO Corp had revenue of five hundred million dollars. All its costs came to four hundred forty million, leaving net income of sixty million.', 'Its profit margin is sixty divided by five hundred: twelve percent.'] },

    { id: 'cash', chap: 'Cash flow statement', type: 'stack', kick: 'Cash flow statement · real money in and out', unit: 3.6,
      cols: [{ x: 420, w: 380, label: 'Cash from operations $85M', at: [1, .3], parts: [{ v: 60, col: UP, label: 'Profit $60M', at: [1, .6] }, { v: 25, col: GOLD, label: '+ Depreciation $25M', at: [1, 3] }] },
        { x: 1120, w: 380, label: 'Where the cash went', at: [2, .3], parts: [{ v: 50, col: '#3a4766', label: 'Capex $50M', at: [2, .6] }, { v: 35, col: UP, label: 'Free cash flow $35M', at: [2, 3.6] }] }],
      beats: ['The cash flow statement tracks real money moving in and out. Accounting choices can shape profit, but cash is much harder to fake.', 'It starts from DEMO\'s sixty million of profit, and adds back twenty-five million of depreciation: a cost that used no cash this year. Cash from operations is eighty-five million.', 'Subtract fifty million of capex, the spending on new equipment and buildings. Free cash flow is thirty-five million.'] },

    { id: 'balance', chap: 'Balance sheet', type: 'stack', kick: 'Balance sheet · a snapshot of what it owns and owes', unit: .5,
      cols: [{ x: 420, w: 380, label: 'Assets', at: [0, 2], parts: [{ v: 900, col: INFO, label: 'Owns $900M', at: [0, 2.4] }] },
        { x: 1120, w: 380, label: 'Debt + equity', at: [0, 4], sign: '=', parts: [{ v: 400, col: DN, label: 'Debt $400M', at: [0, 4.4] }, { v: 500, col: UP, label: 'Equity $500M', at: [1, .3] }] }],
      extra: (t, c) => tag(1310, 300, 'debt to equity: $400M ÷ $500M = 0.8', GOLD, { fs: 24, al: 'c', op: pr(t, at(c, 2) + .3, .5) }),
      beats: ['The balance sheet is a snapshot of what the company owns, its assets, and what it owes, its debt.', 'Whatever is left belongs to shareholders. That part is called equity. DEMO has assets of nine hundred million, and debt of four hundred, leaving equity of five hundred million.', 'Debt to equity is four hundred divided by five hundred: point eight.'] },

    { id: 'connect', chap: 'How they connect', type: 'cards', head: 'THE REPORTS <span style="color:var(--gold)">CONNECT</span>',
      cards: [{ icon: 'receipt', h: 'Profit adds to equity', p: 'On the balance sheet.', col: UP, at: [0, 1] },
        { icon: 'cash', h: 'Profit starts the cash flow', p: 'It is the first line of the cash flow statement.', col: GOLD, at: [0, 3.4] },
        { icon: 'check', h: 'DEMO\'s picture', p: 'Profitable, cash positive, moderate debt.', col: INFO, at: [1, .3] }],
      beats: ['The three reports connect. Profit adds to equity on the balance sheet, and it is the starting line of the cash flow statement.', 'Put together, DEMO is profitable, cash positive, and carries moderate debt: a healthy picture, worth a closer look.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'receipt', h: 'Profit alone', p: 'A company can report profits for years with negative free cash flow.', col: DN, at: 1 },
        { icon: 'cal', h: 'One quarter', p: 'Compare at least four, and the same quarter last year.', col: DN, at: 2 },
        { icon: 'scale', h: 'Skipping the balance sheet', p: 'Debt far above equity gets dangerous when sales slow.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Judging a company by profit alone. A business can report a profit for years, while its free cash flow stays negative.', 'Reading one quarter in isolation. Compare at least four quarters, and the same quarter last year, to see the trend.', 'And skipping the balance sheet. A company with debt far above its equity can get into trouble fast, when sales slow or rates rise.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THREE <span style="color:var(--gold)">QUESTIONS</span>',
      items: [{ icon: 'receipt', h: 'Income statement: sales minus costs equals profit', col: UP },
        { icon: 'scale', h: 'Balance sheet: assets equal debt plus equity', col: INFO },
        { icon: 'cash', h: 'Cash flow: profit plus non-cash costs, minus capex, equals free cash flow', col: GOLD },
        { icon: 'check', h: 'Healthy companies grow sales, keep debt in check and produce free cash', col: UP }],
      beats: ['So, remember. The income statement: sales minus costs equals profit.', 'The balance sheet: assets equal debt plus equity.', 'The cash flow statement: profit, plus non-cash costs, minus capex, equals free cash flow.', 'And healthy companies grow sales, keep debt in check, and produce free cash.'] },
  ],
});
