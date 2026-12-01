// Leverage the smart way (Debt & Credit · lesson 5). Restates the lesson. Made-up margin example: $50,000 own + $50,000
// borrowed, 30% maintenance. Checked: home 400K, 80K down: 4% = 16K = 20%; −10% = −40K = half; 80,000 − 50,000 = 30,000
// (−40%); 50,000 ÷ 0.7 = 71,429 (−28.6%); 65,000 − 50,000 = 15,000 = 23%; 30% × 65,000 = 19,500 → call 4,500;
// 15,000 ÷ 50,000 = −70%; 50,000 × 0.65 = 32,500.
VIDEO({
  id: 'l-smart-leverage', label: 'Debt & Credit · Lesson 5', url: 'firedbunny.com/lessons/leverage-the-smart-way',
  endLine: 'Stress-test your own leverage in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Debt & Credit · lesson 5', title: ['LEVERAGE ', 'THE SMART WAY'], size: 190,
      sub: 'Cheap, fixed debt <span style="color:var(--gold)">nobody can call in</span>,<br>for things that last',
      beats: ['Borrowing magnifies results both ways.', 'Use cheap, fixed debt nobody can call in, for things that last, and never borrow to spend.'] },

    { id: 'both', chap: 'Both ways', type: 'formula', kick: 'Leverage: owning more than your own money could buy', label: '$80,000 down on a $400,000 home',
      formula: '+4% PRICE = +20% ON YOUR MONEY', fsize: 104,
      lines: [{ html: 'A 10% price fall wipes out <b style="color:var(--down)">half</b> of it', at: [0, 4] }],
      beats: ['If you put eighty thousand dollars down on a four hundred thousand dollar home, a four percent price rise is sixteen thousand: twenty percent on your money. A ten percent price fall wipes out half of it. The same tool can force you to sell at the worst moment.'] },

    { id: 'checklist', chap: 'The checklist', type: 'timeline', kick: 'A smart-leverage checklist', head: 'SMART <span style="color:var(--gold)">LEVERAGE</span>',
      steps: [{ n: '01', h: 'Cheap after tax', p: 'Below what the asset likely earns.', col: GOLD, at: [0, .3] },
        { n: '02', h: 'Fixed and long', p: 'The rate and the term.', col: INFO, at: [0, 2.6] },
        { n: '03', h: 'Can\'t be called', p: 'Nobody sells you out in a crash.', col: UP, at: [0, 4.4] },
        { n: '04', h: 'Buys what lasts', p: 'A home, skills, a business.', col: VIOLET, at: [1, .3] },
        { n: '05', h: 'Survives a pay cut', p: 'With an emergency fund.', col: DN, at: [1, 2.4] }],
      beats: ['Smart leverage costs less, after tax, than what the asset is likely to earn. The rate is fixed and the term is long. And nobody can call it in, or sell your assets, when prices fall.', 'It buys something that lasts or earns, not a vacation. And you could still make the payment if your income dropped.'] },

    { id: 'kinds', chap: 'Kinds of borrowing', type: 'cards', head: 'KINDS OF <span style="color:var(--gold)">BORROWING</span>', perRow: 4, height: 420,
      cards: [{ icon: 'house', h: 'Fixed mortgage', p: 'Long, fixed, can\'t be called. ≈ 7.40% in Oct 2026.', col: UP, at: [0, .3] },
        { icon: 'lock', h: 'HELOC', p: 'Variable. The line can be frozen or cut.', col: GOLD, at: [0, 3.4] },
        { icon: 'warn', h: 'Margin, SBLOC', p: 'The lender can sell your shares without asking.', col: DN, at: [1, .3] },
        { icon: 'building', h: '401(k) loan', p: 'Leave your job, and it can become taxable.', col: INFO, at: [1, 3.4] }],
      beats: ['A fixed-rate mortgage is the classic good debt: long, fixed, and impossible to call in while you pay. A HELOC is a variable-rate line on your home, and the lender can freeze or cut it if your home value drops.', 'A margin loan, or a securities-based line of credit, lets the lender sell your shares without asking, and you can lose more than you put in. A four oh one K loan can become a taxable distribution if you leave your job. And never borrow at card rates to invest.'] },

    { id: 'etf', chap: 'Leveraged ETFs', type: 'formula', kick: 'A 2× or 3× fund resets every day, and drifts over months', label: 'An SEC and FINRA example, over four months',
      formula: 'INDEX +2% · 2× FUND −6%', fsize: 130,
      lines: [{ html: 'Most of all in choppy markets', at: [0, 4] }],
      beats: ['A two-times or three-times fund aims to double or triple an index\'s move for one day. Over months, the daily reset makes it drift away, most of all in choppy markets. In one regulators\' example, an index rose two percent over four months, while a two-times fund on it fell six percent.'] },

    { id: 'prepay', chap: 'Prepay the mortgage?', type: 'versus', kick: 'Every extra dollar earns the mortgage rate, guaranteed · 3-month T-bill ≈ 3.3% after federal tax',
      left: { h: 'A 3% mortgage', icon: 'check', col: UP, at: 0, items: ['Cheap to keep', 'Safe money earns more after tax'] },
      right: { h: 'A 7.4% mortgage', icon: 'warn', col: DN, at: 0, items: ['Expensive to keep', 'Prepaying beats safe yields', 'After the match, card debt and cushion'] },
      beats: ['Every extra dollar you pay on a mortgage earns a guaranteed return equal to its rate. Compare that with safe money: a three-month T-bill paid about three point three percent after federal tax.', 'A three percent mortgage is cheap to keep. A seven point four percent mortgage is expensive to keep.', 'Do it in order: the full match, high-interest debt and a full emergency fund come first. Money paid into a house is hard to get back out.'] },

    { id: 'margin', chap: 'Example', type: 'bars', kick: 'Example · a margin call · $50,000 of your own + $50,000 borrowed · 30% maintenance · made-up numbers', max: 60000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Your money', sub: 'at the start', v: 50000, col: '#56627e', at: [0, .4] }, { label: 'Market −20%', sub: 'you: −40%', v: 30000, col: GOLD, at: [0, 3] }, { label: 'Market −35%', sub: 'called, sold: −70%', v: 15000, col: DN, at: [2, .3] }, { label: 'No margin, −35%', sub: 'nobody forces a sale', v: 32500, col: UP, at: [3, .3] }],
      notes: [{ html: 'The call comes below $71,429 in the account: a 28.6% market drop', at: [1, .3], until: [2, 0], top: 250 }],
      beats: ['Fifty thousand of your own money, plus fifty thousand borrowed, buys a hundred thousand of stock. The market falls twenty percent: your equity is thirty thousand. Your own money is down forty percent, twice the market\'s fall.', 'The broker calls when your equity drops below thirty percent of the account: below seventy-one thousand four hundred, a twenty-eight and a half percent market drop.', 'The market falls thirty-five percent. Your equity is fifteen thousand, and the broker calls for forty-five hundred. You cannot add cash in time, so it sells near the low: a seventy percent loss, locked in.', 'Without margin, the same drop takes fifty thousand to thirty-two thousand five hundred. Painful, but nobody can force you to sell.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'warn', h: 'Margin for the long run', p: 'Called at the bottom.', col: DN, at: 1 },
        { icon: 'house', h: 'Cards to a HELOC', p: 'Then the cards again. Now the house backs it.', col: DN, at: 2 },
        { icon: 'bolt', h: 'Holding 3× for months', p: 'It drifts from 3×.', col: DN, at: 3 },
        { icon: 'clock', h: 'Prepaying too early', p: 'Before the match, cards, cushion.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using margin or a securities-based line for a long-term bet. The lender can call the loan, or sell your shares at the bottom.', 'Moving card debt to a HELOC, then running the cards up again. Now the house backs the debt.', 'Holding a two-times or three-times ETF for months, and expecting two or three times the index return.', 'And rushing to prepay a cheap mortgage before you get the full match, clear card debt, and build an emergency fund.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CHEAP, FIXED, <span style="color:var(--gold)">UNCALLABLE</span>',
      items: [{ icon: 'check', h: 'Cheap after tax, fixed, long, and can\'t be called', col: UP },
        { icon: 'warn', h: 'Margin, SBLOCs and HELOCs can be called or frozen', col: DN },
        { icon: 'down', h: 'Half borrowed: a 20% drop costs you 40%', col: GOLD },
        { icon: 'house', h: 'Prepaying earns the mortgage rate, guaranteed', col: INFO }],
      beats: ['So, remember. Smart leverage is cheap after tax, fixed, long term, and cannot be called in.', 'Margin, securities-based lines and HELOCs can be called, frozen, or sold out from under you in a crash.', 'Leverage multiplies losses: a twenty percent drop with half the money borrowed costs forty percent of yours. And leveraged ETFs track one day.', 'Prepaying a mortgage earns its rate, guaranteed. Compare it with safe after-tax yields, once the basics are handled.'] },
  ],
});
