// Apple's balance sheet, line by line (Read a Real Company · lesson 3). Restates the lesson (Apple's September 26, 2026 balance
// sheet as the lesson cites it). Checked: 292,455 + 112,093 = 404,548; Hoppy 6,000 + 1,000 + 800 + 12,000 = 19,800 =
// 6,000 + 13,800; 173.9 ÷ 169.9 = 1.02; 36.3 + 100.6 = 136.9; 2.0 + 78.1 = 80.1; 136.9 − 80.1 = 56.8; 80.1 ÷ 112.1 = 0.71;
// 112.1 ÷ 14.53 = $7.71; 338.32 ÷ 7.71 ≈ 44.
VIDEO({
  id: 'l-rc-apple-balance', label: 'Read a Real Company · Lesson 3', url: 'firedbunny.com/lessons/apples-balance-sheet-line-by-line',
  endLine: 'Tap every line of the balance sheet in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 3', title: ['APPLE\'S BALANCE SHEET, ', 'LINE BY LINE'], size: 130,
      sub: 'What it owns, what it owes,<br>and what is left for <span style="color:var(--gold)">shareholders</span>',
      beats: ['A balance sheet is a snapshot: what a company owns, what it owes, and what is left for shareholders.', 'And it always balances.'] },

    { id: 'equation', chap: 'One equation', type: 'formula', kick: 'A photo of a single day · Apple: September 26, 2026', label: 'Every balance sheet',
      formula: 'ASSETS = LIABILITIES + EQUITY', fsize: 104,
      lines: [{ html: 'Hoppy\'s cart: $19,800 = $6,000 + $13,800', at: [2, .3] }, { html: 'Apple: <b style="color:var(--gold)">$404,548M</b> = $292,455M + $112,093M', at: [2, 3.6] }],
      beats: ['A balance sheet is a photo of a single day. Apple\'s latest is from September twenty-sixth, 2026, the last day of its fiscal year. Every balance sheet obeys one rule: assets equal liabilities plus shareholders\' equity.', 'Everything the company owns was paid for with other people\'s money, liabilities, or with the owners\' money, equity.', 'At Hoppy\'s Coffee Cart, nineteen thousand eight hundred equals six thousand plus thirteen thousand eight hundred. At Apple, about four hundred four and a half billion dollars of assets.'] },

    { id: 'sides', chap: 'The big picture', type: 'stack', kick: 'Apple, September 26, 2026 · billions of dollars', unit: 1.05,
      cols: [{ x: 420, w: 380, label: 'What it owns', at: [0, .3], parts: [{ v: 404.5, col: INFO, label: 'Assets $404.5B', at: [0, .6] }] },
        { x: 1120, w: 380, label: 'Who paid for it', at: [1, .3], sign: '=', parts: [{ v: 292.5, col: DN, label: 'Liabilities $292.5B', at: [1, .6] }, { v: 112.1, col: UP, label: 'Equity $112.1B', at: [3, .3] }] }],
      beats: ['Total assets were four hundred four and a half billion dollars, up forty-five billion in a year. A hundred thirty-seven billion of it is cash and securities.', 'Total liabilities were two hundred ninety-two and a half billion: everything Apple owes to suppliers, lenders, customers who paid in advance, and tax offices.', 'Debt fell eighteen and a half billion in the year, while bills owed to suppliers rose.', 'What is left is shareholders\' equity, or book value: one hundred twelve billion, up thirty-eight billion, because a full year of profit was more than Apple paid out in buybacks and dividends.'] },

    { id: 'current', chap: 'The 1-year line', type: 'formula', kick: 'Current means within a year', label: 'Current ratio',
      formula: '$173.9B ÷ $169.9B = 1.02', fsize: 116,
      lines: [{ html: 'Current assets should turn into cash within 12 months', at: [0, .3] }, { html: 'A year earlier <b>0.89</b> · in June <b>1.00</b> · now <b style="color:var(--gold)">1.02</b>', at: [1, .3] }],
      beats: ['Each side is split by time. Current assets should turn into cash within twelve months. Current liabilities are due within twelve months. Apple\'s are almost level: a current ratio of one point oh two.', 'A year earlier it was point eight nine. Next year\'s bills are just covered, and the thin cushion is backed by long-term securities Apple can sell any day.'] },

    { id: 'netcash', chap: 'Net cash', type: 'bars', kick: 'Cash and securities, minus debt', max: 200, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Cash + securities', sub: '$36.3B + $100.6B', v: 136.9, col: INFO, at: [0, .4] }, { label: 'Debt', sub: 'paper $2.0B + term $78.1B', v: 80.1, col: DN, at: [0, 3.4] }, { label: 'Net cash', sub: 'what is left', v: 56.8, col: UP, at: [1, .3] }],
      notes: [{ html: 'Net cash: <b style="color:var(--up)">$56.8B</b>, up from $33.8B a year earlier, down from $62.2B in June', at: [1, 2.6], top: 250 }],
      beats: ['Net cash is cash and securities, minus debt. Apple held thirty-six point three billion in cash, and one hundred point six billion in securities: one hundred thirty-six point nine billion. Its debt, commercial paper plus term debt, was eighty point one billion.', 'That leaves net cash of fifty-six point eight billion: up from thirty-three point eight a year earlier, but down from sixty-two point two in June.'] },

    { id: 'book', chap: 'Debt and book value', type: 'formula', kick: 'Two more ratios', label: 'Book value per share',
      formula: '$112.1B ÷ 14.53B = $7.71', fsize: 116,
      lines: [{ html: 'Debt to equity: $80.1B ÷ $112.1B = <b style="color:var(--gold)">0.71</b>', at: [0, .3] }, { html: 'At the $338.32 close, price to book ≈ <b style="color:var(--gold)">44</b>', at: [1, .3] }],
      beats: ['Debt to equity is eighty point one billion, divided by one hundred twelve point one billion: point seven one.', 'Book value per share is one hundred twelve point one billion, divided by fourteen point five three billion shares: seven seventy-one. At the November second close of three thirty-eight thirty-two, price to book is about forty-four.', 'Apple\'s brand, software and loyal customers are not on the balance sheet, so at Apple, equity tells you more about payouts than about worth.'] },

    { id: 'lines', chap: 'Lines that moved', type: 'cards', head: 'LINES <span style="color:var(--gold)">THAT MOVED</span>',
      cards: [{ icon: 'up', h: 'Retained earnings turned positive', p: '+$13.7B, as a year of profit beat dividends and buybacks.', col: UP, at: [0, .3] },
        { icon: 'layers', h: 'Inventory about 2.5×', p: 'To $14.5B, stocking parts while chips and memory were tight.', col: GOLD, at: [1, .3] },
        { icon: 'down', h: 'Debt down $18.5B', p: 'While bills owed to suppliers rose $12.4B.', col: INFO, at: [2, .3] }],
      beats: ['A few lines moved a lot. Retained earnings turned positive, at plus thirteen point seven billion, as a year of profit beat dividends and buybacks.', 'And inventory grew about two and a half times in a year, to fourteen and a half billion, as Apple stocked parts while chips and memory were tight and getting pricier.', 'Debt fell eighteen and a half billion, while bills owed to suppliers rose twelve point four billion.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: '"Negative retained earnings = losses"', p: 'At Apple it came from years of big payouts.', col: DN, at: 1 },
        { icon: 'warn', h: 'Panicking at a ratio near 1', p: 'Check the securities it can sell any day.', col: DN, at: 2 },
        { icon: 'search', h: 'Counting only cash', p: 'Add securities. Add commercial paper to debt.', col: DN, at: 3 },
        { icon: 'cal', h: 'September vs June', p: 'Receivables and payables swell every September.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading negative retained earnings as Apple lost money. It came from years of buybacks and dividends larger than all the profit it had ever earned.', 'Panicking at a current ratio near one, without checking the long-term securities a company can sell any day.', 'Counting only cash, and forgetting marketable securities, or forgetting commercial paper when you add up debt.', 'And comparing a September balance sheet with a June one, without allowing for the season: receivables and payables swell every September, as the new iPhones ship.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'IT ALWAYS <span style="color:var(--gold)">BALANCES</span>',
      items: [{ icon: 'scale', h: 'Assets = liabilities + equity, always', p: 'Apple: $404,548M = $292,455M + $112,093M.', col: GOLD },
        { icon: 'cal', h: 'Current means within a year. Apple\'s current ratio is 1.02.', col: INFO },
        { icon: 'cash', h: 'Net cash: $56.8B, up from $33.8B a year earlier', col: UP },
        { icon: 'receipt', h: 'Book value is about $7.71 a share, far below the price', col: VIOLET }],
      beats: ['So, remember. Assets equal liabilities plus equity, always.', 'Current means within a year, and Apple\'s current ratio is one point oh two.', 'Net cash, cash and securities minus debt, is fifty-six point eight billion, up from thirty-three point eight a year earlier.', 'And book value is about seven seventy-one a share, far below the share price.'] },
  ],
});
