// What FIRE really means (Your FIRE Number · lesson 1). Restates the lesson (today's dollars, 5% real). Checked: 50,000 × 25 =
// 1.25M; 35,000 × 25 = 875,000; 36,000 × 25 = 900,000; 70,000 × 25 = 1.75M; 140,000 × 25 = 3.5M; 45,000 × 25 = 1,125,000
// (625,000 lower); 250,000 × 1.05^30 = 1,080,486.
VIDEO({
  id: 'l-fire-intro', label: 'Your FIRE Number · Lesson 1', url: 'firedbunny.com/lessons/what-fire-really-means',
  endLine: 'Start the FIRE track in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Your FIRE Number · lesson 1', title: ['WHAT FIRE ', 'REALLY MEANS'], size: 180,
      sub: 'Work becomes <span style="color:var(--gold)">a choice</span>, not a need',
      beats: ['Save and invest enough that your investments pay your bills.', 'So work becomes a choice, instead of a need.'] },

    { id: 'target', lsize: 36, chap: 'The target', type: 'formula', kick: 'Financial independence, retire early · the "retire early" part is optional', label: 'A rule of thumb, from the 4% rule',
      formula: 'TARGET ≈ 25 × YEARLY SPENDING', fsize: 100,
      lines: [{ html: '$50,000 a year → $1.25M · $35,000 → $875,000', at: [0, 4] }, { html: 'Each $1,000 you don\'t need: <b style="color:var(--gold)">−$25,000</b> of target, +$1,000 a year saved', at: [1, .3] }],
      beats: ['You are financially independent when your investments can pay your yearly spending for life. Your target depends on what you spend, not what you earn: about twenty-five times your yearly spending.', 'Every thousand dollars a year you do not need cuts twenty-five thousand from the target, and adds a thousand a year to what you can save. That double effect is why the savings rate matters so much.'] },

    { id: 'flavors', chap: 'The flavors', type: 'bars', kick: 'Example · three people, five flavors · the same 25× rule, today\'s dollars', max: 4000000, fmt: (v) => '$' + (v / 1e6).toFixed(2) + 'M',
      items: [{ label: 'Lean FIRE', sub: 'Ana: $36,000 a year', v: 900000, col: INFO, at: [0, 0.3] }, { label: 'FIRE', sub: 'Ben and Cole: $70,000', v: 1750000, col: GOLD, at: [0, 3] }, { label: 'Fat FIRE', sub: 'Dee: $140,000', v: 3500000, col: VIOLET, at: [0, 5.4] }, { label: 'Barista FIRE', sub: 'Ben, with $25,000 part-time', v: 1125000, col: UP, at: [2, 0.3] }],
      beats: ['Ana spends thirty-six thousand a year: her Lean FIRE number is nine hundred thousand. Ben and Cole spend seventy thousand as a couple: one point seven five million.', 'Dee wants a hundred forty thousand for travel and a bigger home: three and a half million, Fat FIRE.', 'Ben takes a part-time job bringing home twenty-five thousand a year. Now the portfolio only covers forty-five thousand: a Barista FIRE number six hundred twenty-five thousand lower.'] },

    { id: 'coast', lsize: 38, chap: 'Coast FIRE', type: 'formula', kick: 'Ana is 30, with $250,000 invested · 5% after inflation', label: 'With no more saving, by 60',
      formula: '$250,000 → ≈ $1.08M', fsize: 130,
      lines: [{ html: 'More than her $900,000 target: <b style="color:var(--up)">Coast FIRE</b>', at: [0, 3.4] }, { html: 'She only needs to earn her $36,000 a year of costs', at: [1, .3] }],
      beats: ['Ana is thirty, with two hundred fifty thousand invested. With no more saving, it grows to about one point oh eight million by sixty: more than her nine hundred thousand target.', 'She has reached Coast FIRE, and only needs to earn her thirty-six thousand a year of costs. The labels are rough community terms, with no official cutoffs.'] },

    { id: 'takes', chap: 'What FIRE takes', type: 'versus', kick: 'What it takes, and what it doesn\'t',
      left: { h: 'It takes', icon: 'check', col: UP, at: 0, items: ['A high savings rate: 30% to 70%', 'Low-cost index funds, for years', 'A plan for health, taxes and access'] },
      right: { h: 'It doesn\'t take', icon: 'x', col: DN, at: 1, items: ['A huge salary', 'Stock picking', 'A lucky bet'] },
      beats: ['FIRE takes a high savings rate, often thirty to seventy percent of take-home pay, low-cost diversified investing held for years, and a plan for health insurance, taxes, and getting money out of retirement accounts early.', 'It does not take a huge salary, stock picking or a lucky bet. Most people who get there use ordinary index funds, and keep a big gap between income and spending for ten to twenty-five years.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'book', h: 'A blog\'s number', p: 'Use your own spending.', col: DN, at: 1 },
        { icon: 'heart', h: 'What your job covered', p: 'Health, taxes, cars, roofs.', col: DN, at: 2 },
        { icon: 'warn', h: 'Lean with no cushion', p: 'One bad year, one big bill.', col: DN, at: 3 },
        { icon: 'x', h: '"Never earning again"', p: 'A little income helps a lot.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Copying a number from a blog instead of using your own spending.', 'Forgetting costs your job covered: health insurance, taxes on withdrawals, and replacing cars and roofs.', 'Treating Lean FIRE as a finish line with no cushion.', 'And assuming FIRE means never earning again. A little income later makes almost any plan much safer.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'WORK AS <span style="color:var(--gold)">A CHOICE</span>',
      items: [{ icon: 'check', h: 'Investments pay your spending, for life', col: UP },
        { icon: 'target', h: 'A rough target: 25 × yearly spending', col: GOLD },
        { icon: 'layers', h: 'Lean, regular, Fat. Barista and Coast leave sooner.', col: INFO },
        { icon: 'heart', h: 'Plan health insurance, taxes and early access', col: VIOLET }],
      beats: ['So, remember. Financial independence means your investments can pay your spending for life.', 'A rough target is twenty-five times your yearly spending, from the four percent rule.', 'Lean, regular and Fat FIRE differ by budget. Barista and Coast FIRE are ways to leave full-time work sooner.', 'And before you quit, plan for health insurance, taxes, and early access to retirement accounts.'] },
  ],
});
