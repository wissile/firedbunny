// The 4% rule and its limits (Stress-Test Your Plan · lesson 1). Restates the lesson (Bengen, Trinity, ERN, Morningstar as the
// lesson cites them). Checked: 1M × 4% = 40,000 × 1.03 = 41,200; 60,000 × 25 = 1.5M; ÷ 0.035 = 1,714,286; ÷ 0.0325 = 1,846,154;
// ÷ 0.03 = 2M; 1,714,286 − 1.5M = 214,286.
VIDEO({
  id: 'l-swr', label: 'Stress-Test Your Plan · Lesson 1', url: 'firedbunny.com/lessons/4-percent-rule-and-its-limits',
  endLine: 'See how long each rate lasted in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Stress-Test Your Plan · lesson 1', title: ['THE 4% RULE ', 'AND ITS LIMITS'], size: 170,
      sub: 'Longer retirements need <span style="color:var(--gold)">a little less</span>',
      beats: ['Spending four percent in year one, raised with inflation, survived thirty years in U S history.', 'Longer retirements need a little less.'] },

    { id: 'where', lsize: 38, chap: 'Where 4% comes from', type: 'formula', kick: 'Bill Bengen, 1994 · every 30-year retirement since 1926 · 60/40', label: 'The worst period still allowed about 4.15%',
      formula: '$1M → $40,000 → $41,200', fsize: 120,
      lines: [{ html: 'Year one: 4% of savings. Then the same dollars, plus inflation.', at: [1, .3] }, { html: '"Safe" means money was left. It says nothing about how much.', at: [2, .3] }],
      beats: ['In 1994, a planner named Bill Bengen tested every thirty-year retirement since 1926. For sixty percent stocks and forty percent Treasuries, the worst period still allowed about four point one five percent.', 'Read it carefully. You withdraw four percent in the first year only. After that, the same dollars plus inflation: forty thousand, then forty-one thousand two hundred, whatever the market does.', 'Success means money was left at the end. Taxes and fees come out of the same four percent, so count them in your spending.'] },

    { id: 'long', chap: 'Why early retirees use less', type: 'versus', kick: '4% with a 50/50 mix · Early Retirement Now\'s tests',
      left: { h: 'Over 30 years', icon: 'check', col: UP, at: 0, items: ['Succeeded about 95% of the time', 'Morningstar 2026: 3.9% forward', 'Bengen 2025: 4.7%, more diversified'] },
      right: { h: 'Over 60 years', icon: 'warn', col: DN, at: 1, items: ['Only about 65% of the time', 'For 40–60 years: 3.25–3.5%', 'About 29 to 31 times spending'] },
      beats: ['A forty-year-old may need money for fifty or sixty years. In Early Retirement Now\'s tests, four percent succeeded about ninety-five percent of the time over thirty years.', 'But only about sixty-five percent over sixty years. Its summary for forty to sixty year retirements: about three and a quarter to three and a half percent.'] },

    { id: 'number', chap: 'Rate to number', type: 'bars', kick: 'Example · a couple of 45 spends $60,000 a year, to 95 · what each rate needs', max: 2500000, fmt: (v) => '$' + (v / 1e6).toFixed(2) + 'M',
      items: [{ label: '4%', sub: '25×', v: 1500000, col: DN, at: [0, .3] }, { label: '3.5%', sub: '28.6×', v: 1714286, col: GOLD, at: [1, .3] }, { label: '3.25%', sub: '30.8×', v: 1846154, col: INFO, at: [1, 3] }, { label: '3%', sub: '33.3×', v: 2000000, col: UP, at: [1, 5.6] }],
      notes: [{ html: 'They pick 3.5%: <b style="color:var(--gold)">≈ $214,000 more</b>, and agree to trim travel after bad years', at: [2, .3], top: 250 }],
      beats: ['They need fifty years of withdrawals. At four percent, one and a half million: a rate that held up only about sixty-five percent of the time over sixty years.', 'At three and a half percent, one point seven one million. At three and a quarter, one point eight five million. At three percent, two million.', 'They pick three and a half percent, saving about two hundred fourteen thousand more, and agree to trim travel after a bad year.'] },

    { id: 'more', chap: 'Spend more safely', type: 'cards', head: 'WAYS TO SAFELY <span style="color:var(--gold)">SPEND MORE</span>', perRow: 4, height: 420,
      cards: [{ icon: 'sliders', h: 'Flexible spending', p: 'Morningstar: starting rates near 6%.', col: UP, at: [0, .3] },
        { icon: 'cash', h: 'Part-time income', p: 'A few years of it.', col: GOLD, at: [0, 3.4] },
        { icon: 'shield', h: 'Later Social Security', p: 'A bigger check.', col: INFO, at: [1, .3] },
        { icon: 'percent', h: 'Low fees', p: 'They come out of the same rate.', col: VIOLET, at: [1, 2] }],
      beats: ['These rates assume you never change your spending. Real people do. Morningstar finds flexible methods can support starting rates approaching six percent, if your spending can really move.', 'Other levers: part-time income, a later and bigger Social Security check, and low fees.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: '4% of each year', p: 'A different method.', col: DN, at: 1 },
        { icon: 'clock', h: '30-year rule, 60 years', p: 'Lower the rate or flex.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Leaving out costs', p: 'Taxes, fees, health.', col: DN, at: 3 },
        { icon: 'warn', h: '90% as a guarantee', p: 'Or failure as overnight.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading the rule as four percent of each year\'s balance. That is a different method.', 'Using a thirty-year rule for a fifty or sixty year retirement, without lowering the rate or adding flexibility.', 'Leaving taxes, fund fees and health insurance out of the spending number.', 'And treating ninety percent success as a guarantee, or failure as going broke overnight. Failing paths show warning signs for years.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A FLOOR, <span style="color:var(--gold)">NOT A FORECAST</span>',
      items: [{ icon: 'cal', h: '4% in year one, then the same dollars plus inflation', col: GOLD },
        { icon: 'shield', h: 'It survived the worst 30 years in Bengen\'s data', col: INFO },
        { icon: 'clock', h: '40 to 60 years: about 3.25–3.5%', col: DN },
        { icon: 'sliders', h: 'Flexibility, income and low fees let you spend more', col: UP }],
      beats: ['So, remember. The four percent rule: withdraw four percent in year one, then raise that dollar amount with inflation.', 'It survived the worst thirty-year period in Bengen\'s data. It is a floor from history, not a forecast.', 'For forty to sixty years, research points to roughly three and a quarter to three and a half percent.', 'And flexible spending, part-time income and low fees let you safely spend more.'] },
  ],
});
