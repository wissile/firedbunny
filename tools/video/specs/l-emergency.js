// Emergency fund and where to park cash (Money Foundations · lesson 4). Restates the lesson (rates as of October 2026, as the
// lesson cites them). Example: $24,000, 22% federal + 5% state. Checked: 6 × 4,000 = 24,000; 0.64% × 0.73 × 24,000 = 112;
// 4.20% × 0.73 = 3.07% → 736; 4.26% × 0.78 = 3.32% → 797; 736 − 112 = 624, 797 − 112 = 685.
VIDEO({
  id: 'l-emergency', label: 'Money Foundations · Lesson 4', url: 'firedbunny.com/lessons/emergency-fund-and-where-to-park-cash',
  endLine: 'Compare after-tax yields in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Money Foundations · lesson 4', title: ['EMERGENCY FUND ', 'AND WHERE TO PARK CASH'], size: 115,
      sub: 'An inconvenience, <span style="color:var(--gold)">instead of debt</span>',
      beats: ['An emergency fund turns a job loss or a big repair into an inconvenience, instead of debt.', 'Keep it safe, quick to reach, and earning interest.'] },

    { id: 'size', chap: 'How big?', type: 'formula', kick: 'A rule of thumb', label: 'Must-pay bills, not full spending',
      formula: '3 TO 6 MONTHS OF BILLS', fsize: 130,
      lines: [{ html: 'More if self-employed, one income, or irregular pay', at: [0, 4] }, { html: 'Starting from zero: a first goal of <b style="color:var(--gold)">$500 to $1,000</b>', at: [1, .3] }],
      beats: ['A common rule of thumb is three to six months of must-pay bills: rent, food, insurance, utilities and minimum debt payments. Not your full spending, because in an emergency the extras stop. Keep more if your household has one income, or your pay is irregular.', 'If you are starting from zero, a first goal of about five hundred to a thousand dollars already covers many surprises. Vacations and gifts are planned costs, not emergencies.'] },

    { id: 'where', chap: 'Where to keep it', type: 'bars', kick: 'Where to keep it · yields as of October 2026', max: 6, fmt: (v) => v.toFixed(2) + '%',
      items: [{ label: 'Average savings', sub: 'national average', v: 0.64, col: '#56627e', at: [0, .4] }, { label: 'High-yield savings', sub: 'top online banks · FDIC', v: 4.2, col: UP, at: [0, 2.6] }, { label: 'Money market fund', sub: 'VUSXX 7-day · not FDIC', v: 3.9, col: INFO, at: [1, .3] }, { label: '3-month T-bills', sub: 'no state tax', v: 4.26, col: GOLD, at: [1, 3] }],
      beats: ['High-yield savings accounts paid about three point nine to four point three percent at the top online banks, against a national average of about point six four. They are FDIC-insured.', 'Money market funds that hold short-term government debt yielded close to four percent: very low risk, but not FDIC-insured. And three-month Treasury bills paid about four and a quarter. Buy them at a broker, where you can sell any trading day.'] },

    { id: 'tax', chap: 'After tax', type: 'cards', head: 'COMPARE YIELDS <span style="color:var(--gold)">AFTER TAX</span>',
      cards: [{ icon: 'bank', h: 'Bank interest', p: 'Taxed by the IRS and your state.', col: INFO, at: [0, .3] },
        { icon: 'building', h: 'Treasuries', p: 'Taxed by the IRS, not by states.', col: GOLD, at: [0, 2.4] },
        { icon: 'shield', h: 'Insurance limits', p: 'FDIC: $250,000 per depositor, category, bank.', col: UP, at: [1, .3] }],
      beats: ['Bank interest is taxed by the IRS and your state. Interest from US Treasuries is taxed by the IRS, but not by states. And a bank\'s money market deposit account is FDIC-insured, while a money market fund is not.', 'FDIC insurance covers at least two hundred fifty thousand dollars per depositor, per ownership category, per bank. And it is fine if the fund does not beat inflation: it is insurance, not an investment.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a $24,000 cushion (6 × $4,000 of bills) · 22% federal, 5% state · interest kept a year', max: 1200, fmt: (v) => '$' + Math.round(v),
      items: [{ label: 'Average savings', sub: '0.64%', v: 112, col: '#56627e', at: [0, .4] }, { label: 'High-yield savings', sub: '4.20% → 3.07% after tax', v: 736, col: UP, at: [1, .3] }, { label: '3-month T-bills', sub: '4.26% → 3.32% after tax', v: 797, col: GOLD, at: [2, .3] }],
      notes: [{ html: 'Same safety: about <b style="color:var(--up)">$600 to $700</b> more a year', at: [3, .3], top: 250 }],
      beats: ['One income, so six months of four thousand dollars in bills: twenty-four thousand. In an average savings account, after federal and state tax, it earns about a hundred twelve dollars a year.', 'A high-yield savings account at four point two percent keeps about seven hundred thirty-six, still FDIC-insured.', 'Treasury bills skip state tax, so they keep about seven ninety-seven.', 'A practical split: one month of bills in checking or savings for speed, and the rest in a high-yield account or T-bills at a broker.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'candle', h: 'Keeping it in stocks', p: 'Crashes and layoffs arrive together.', col: DN, at: 1 },
        { icon: 'clock', h: 'A near-zero account', p: 'For years.', col: DN, at: 2 },
        { icon: 'shield', h: '"The fund is insured"', p: 'A deposit account is. A fund isn\'t.', col: DN, at: 3 },
        { icon: 'globe', h: 'Spending it on travel', p: 'Then a credit card for the real thing.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Keeping the emergency fund in stocks. Crashes and layoffs often arrive together.', 'Leaving it for years in a savings account that pays almost nothing.', 'Assuming a money market fund is FDIC-insured. A bank money market deposit account is. A fund is not.', 'And spending it on a vacation, then meeting the next real emergency with a credit card.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SAFE, QUICK <span style="color:var(--gold)">AND EARNING</span>',
      items: [{ icon: 'shield', h: '3 to 6 months of must-pay bills, more with one income', col: GOLD },
        { icon: 'bank', h: 'High-yield savings, Treasury funds and T-bills pay far more', col: UP },
        { icon: 'receipt', h: 'Compare after tax: Treasuries skip state tax', col: INFO },
        { icon: 'layers', h: 'Insurance, not investment. Refill it before investing more.', col: VIOLET }],
      beats: ['So, remember. Aim for three to six months of must-pay bills, more with one income or irregular pay.', 'High-yield savings, Treasury money market funds and T-bills all pay far more than average savings.', 'Compare yields after tax: Treasury interest skips state income tax.', 'And the fund is insurance, not an investment. Refill it before investing more.'] },
  ],
});
