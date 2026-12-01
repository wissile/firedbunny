// Five numbers to check (Company Fundamentals · lesson 3). Example from the lesson (DEMO, made up, $60, 60M shares): $180M ÷ 60M
// = EPS $3; P/E 60 ÷ 3 = 20; sales +12% to $2.0B; margin $180M ÷ $2.0B = 9%; debt to equity 0.6 (under the 2× line); FCF $90M
// ÷ 60M = $1.50 a share; $1.50 ÷ $60 = 2.5% FCF yield.
VIDEO({
  id: 'l-ratios', label: 'Company Fundamentals · Lesson 3', url: 'firedbunny.com/lessons/five-numbers-to-check',
  endLine: 'Check the five numbers yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Fundamentals · lesson 3', title: ['FIVE NUMBERS ', 'TO CHECK'], size: 180,
      sub: 'P/E, growth, margins, debt<br>and <span style="color:var(--gold)">free cash flow</span>, in plain words',
      beats: ['Five quick numbers show whether a company is growing, profitable, and not drowning in debt.', 'And whether it is fairly priced.'] },

    { id: 'pe', chap: 'P/E', type: 'formula', kick: 'How many years of today\'s profit you pay for', label: 'Price to earnings',
      formula: 'P/E = PRICE ÷ EPS', fsize: 140,
      lines: [{ html: 'A P/E of 20 → <b style="color:var(--gold)">$20</b> for each $1 of yearly profit', at: [0, 3.6] }],
      beats: ['P/E is the share price divided by yearly earnings per share. It tells you how many years of today\'s profit you pay for. A P/E of twenty means twenty dollars, for each dollar of yearly profit.'] },

    { id: 'four', chap: 'Four more', type: 'cards', head: 'FOUR <span style="color:var(--gold)">MORE NUMBERS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'Sales growth', p: 'Are customers buying more each year?', col: UP, at: [0, .3] },
        { icon: 'percent', h: 'Profit margin', p: 'The share of each sales dollar kept as profit.', col: GOLD, at: [0, 2.6] },
        { icon: 'scale', h: 'Debt to equity', p: 'What it owes against what shareholders own.', col: DN, at: [1, .3] },
        { icon: 'cash', h: 'Free cash flow yield', p: 'Cash left after running and investing, ÷ the price.', col: INFO, at: [1, 3.4] }],
      beats: ['Sales growth shows whether customers buy more each year. Profit margin is the share of each sales dollar the company keeps as profit.', 'Debt to equity compares what the company owes, with what shareholders own. And free cash flow is the cash left after running and investing in the business. Divide it by the price, and you get the free cash flow yield.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · five numbers for DEMO, a made-up company · $60 a share, 60M shares',
      steps: [{ n: '20', h: 'P/E', p: '$180M ÷ 60M shares = EPS $3. $60 ÷ $3 = 20.', col: GOLD, at: [0, .3] },
        { n: '+12%', h: 'Sales growth', p: 'Sales rose to $2.0B. Customers buy more.', col: UP, at: [1, .3] },
        { n: '9%', h: 'Profit margin', p: '$180M ÷ $2.0B. 9 cents of each sales dollar.', col: UP, at: [2, .3] },
        { n: '0.6', h: 'Debt to equity', p: 'Well under the 2× warning line.', col: INFO, at: [3, .3] },
        { n: '2.5%', h: 'FCF yield', p: '$90M ÷ 60M = $1.50 a share. $1.50 ÷ $60.', col: UP, at: [4, .3] }],
      beats: ['Here is an example. DEMO trades at sixty dollars, with sixty million shares. Net income of one hundred eighty million, divided by sixty million shares, is three dollars of EPS. So the P/E is sixty divided by three: twenty.', 'Sales rose twelve percent, to two billion dollars, so customers are buying more.', 'The margin is one hundred eighty million of profit on two billion of sales: nine percent. DEMO keeps nine cents of each sales dollar.', 'Debt to equity is point six, well under the two times warning line.', 'And free cash flow of ninety million, over sixty million shares, is a dollar fifty a share: a two and a half percent free cash flow yield. Growing, profitable, low debt, and cash positive. The next step is to compare it with its peers.'] },

    { id: 'peers', chap: 'Compare with peers', type: 'versus', kick: 'These are rules of thumb',
      left: { h: 'Industries differ', icon: 'layers', col: GOLD, at: 0, items: ['Fast growers often carry high P/Es', 'Banks normally carry more debt'] },
      right: { h: 'So compare', icon: 'search', col: INFO, at: [0, 3.4], items: ['With the company\'s peers', 'With its own past'] },
      beats: ['These are rules of thumb. Fast growers often carry high P/Es, and banks normally carry more debt.', 'So compare a company with its peers, and with its own past.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '3 MISTAKES <span style="color:var(--down)">TO AVOID</span>',
      cards: [{ icon: 'down', h: '"The P/E is low"', p: 'A shrinking business often looks cheap before profits fall further.', col: DN, at: 1 },
        { icon: 'scale', h: 'P/Es across industries', p: 'A software company and a bank are priced differently.', col: DN, at: 2 },
        { icon: 'cal', h: 'A single year', p: 'Look at 3 to 5 years to see the direction.', col: DN, at: 3 }],
      beats: ['Three mistakes to avoid.', 'Buying because the P/E is low. A shrinking business often looks cheap, right before its profits fall further.', 'Comparing P/Es across industries. A software company and a bank are priced on very different scales.', 'And judging from a single year. Look at three to five years of sales, margins and cash flow, to see the direction.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'FIVE <span style="color:var(--gold)">QUICK CHECKS</span>',
      items: [{ icon: 'scale', h: 'P/E = price ÷ EPS. Cheap can be cheap for a reason.', col: GOLD },
        { icon: 'up', h: 'Look for growing sales and steady margins', col: UP },
        { icon: 'warn', h: 'Debt above 2× equity deserves a closer look', col: DN },
        { icon: 'cash', h: 'Positive, growing free cash flow is a strong sign of a real business', col: INFO }],
      beats: ['So, remember. P/E is price divided by EPS. Lower is cheaper, but cheap can be cheap for a reason.', 'Look for growing sales, and steady margins.', 'Debt above two times equity deserves a closer look.', 'And positive, growing free cash flow is a strong sign of a real business.'] },
  ],
});
