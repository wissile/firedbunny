// How tax brackets really work (Smart Taxes · lesson 1). Restates the lesson (2026 federal brackets). Example: single,
// $85,000. Checked: 85,000 − 5,000 = 80,000; − 16,100 = 63,900; 12,400 × 10% = 1,240; 38,000 × 12% = 4,560; 13,500 × 22% =
// 2,970; total 8,770 = 10.3% of 85,000; a $1,000 raise: −220 − 76.50 = 703.50 kept.
VIDEO({
  id: 'l-tax-brackets', label: 'Smart Taxes · Lesson 1', url: 'firedbunny.com/lessons/how-tax-brackets-really-work',
  endLine: 'Fill your own buckets in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Smart Taxes · lesson 1', title: ['HOW TAX BRACKETS ', 'REALLY WORK'], size: 160,
      sub: 'Income is taxed <span style="color:var(--gold)">in slices</span>',
      beats: ['Income is taxed in slices. Each slice pays only its own rate,', 'so your overall rate sits far below your top bracket.'] },

    { id: 'buckets', chap: 'Buckets', type: 'timeline', kick: 'Income fills buckets, one after another · 2026, single', head: 'EACH BUCKET, <span style="color:var(--gold)">ITS OWN RATE</span>',
      steps: [{ n: '0%', h: 'First $16,100', p: 'The standard deduction.', col: UP, at: [0, 2] },
        { n: '10%', h: 'Up to $12,400', p: 'Of taxable income.', col: INFO, at: [0, 4.6] },
        { n: '12%', h: 'Up to $50,400', p: '', col: INFO, at: [1, .3] },
        { n: '22%', h: 'Up to $105,700', p: '', col: GOLD, at: [1, 1.4] },
        { n: '24%', h: 'Up to $201,775', p: 'Then 32%, 35%, 37%.', col: DN, at: [1, 2.6] }],
      beats: ['Picture a row of buckets. The first is tax-free: your standard deduction, sixteen thousand one hundred dollars single in 2026, or thirty-two thousand two hundred for couples. Once it is full, the next dollars pour into the ten percent bucket.', 'Then twelve percent, then twenty-two, and so on. Each bucket only charges its own rate, on the dollars inside it.'] },

    { id: 'rates', chap: 'Marginal vs effective', type: 'versus', kick: 'Two different tax rates',
      left: { h: 'Marginal rate', icon: 'target', col: GOLD, at: 0, items: ['The rate on your next dollar', 'For decisions at the edge', 'A raise, a side job, a 401(k) dollar'] },
      right: { h: 'Effective rate', icon: 'scale', col: INFO, at: 1, items: ['Total tax ÷ income', 'Your average', 'At $85,000: 22% top, ≈ 10% overall'] },
      beats: ['Your marginal rate is the rate on your next dollar: the bucket you are filling now. Use it for decisions at the edge, like a raise or a four oh one K contribution.', 'Your effective rate is total tax divided by income: what you pay on average. A single person earning eighty-five thousand is in the twenty-two percent bracket, but pays about ten percent overall.'] },

    { id: 'raise', chap: 'Raises and cliffs', type: 'cards', head: 'BRACKETS NEVER MAKE <span style="color:var(--gold)">A RAISE COST YOU</span>',
      cards: [{ icon: 'up', h: 'Only new dollars', p: 'A higher bracket taxes only the dollars inside it.', col: UP, at: [0, 0.3] },
        { icon: 'warn', h: 'Cliffs can', p: 'The ACA credit ends at 400% of the poverty level in 2026.', col: DN, at: [0, 3.4] },
        { icon: 'cash', h: 'Pre-tax saving', p: 'Comes off your top bucket: $1,000 saves $220 at 22%.', col: GOLD, at: [2, 0.3] }],
      beats: ['Moving into a higher bracket only taxes the new dollars at the higher rate. So turning down a raise to stay in a lower bracket is a mistake.', 'The real traps are phase-outs and benefit cliffs, like the ACA health credit, where one dollar over a line can cost thousands.', 'And money you put into a traditional four oh one K or HSA comes off your highest bucket. In the twenty-two percent bracket, every thousand dollars saved pre-tax cuts this year\'s tax by two hundred twenty.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · single, $85,000 salary, $5,000 to the 401(k) · taxable income $63,900 · 2026 federal', max: 6000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: '10% bucket', sub: 'on $12,400', v: 1240, col: INFO, at: [1, .3] }, { label: '12% bucket', sub: 'on $38,000', v: 4560, col: INFO, at: [1, 2.6] }, { label: '22% bucket', sub: 'on $13,500', v: 2970, col: GOLD, at: [2, .3] }],
      notes: [{ html: 'Total <b style="color:var(--gold)">$8,770</b>: 10.3% of her salary, with a 22% top rate', at: [3, .3], top: 250 }],
      beats: ['She puts five thousand into her four oh one K, then subtracts the standard deduction: her taxable income is sixty-three thousand nine hundred.', 'The first twelve thousand four hundred is taxed at ten percent: twelve forty. The next thirty-eight thousand at twelve percent: forty-five sixty.', 'Only the last thirteen thousand five hundred lands in the twenty-two percent bucket: twenty-nine seventy.', 'Her total is eighty-seven seventy: ten point three percent of her salary, though her top rate is twenty-two. A thousand dollar raise would leave her about seven hundred after income and payroll tax.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Turning down a raise', p: 'Only extra dollars pay more.', col: DN, at: 1 },
        { icon: 'scale', h: 'Top rate for the bill', p: 'It overstates it.', col: DN, at: 2 },
        { icon: 'percent', h: 'Effective rate for a 401(k)', p: 'It saves your marginal rate.', col: DN, at: 3 },
        { icon: 'building', h: 'Forgetting the rest', p: 'Payroll, state, phase-outs.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Turning down a raise or overtime to stay in a lower bracket. Only the extra dollars pay the higher rate.', 'Using your top rate to estimate your whole tax bill. It overstates it.', 'Using your effective rate to judge a four oh one K contribution. Pre-tax money comes out of your top bracket.', 'And forgetting payroll and state taxes when you budget a raise, or phase-outs that make some income cost more.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TAXED <span style="color:var(--gold)">IN SLICES</span>',
      items: [{ icon: 'layers', h: 'Each bracket taxes only the dollars inside it', col: GOLD },
        { icon: 'target', h: 'Marginal: your next dollar. Effective: your average.', col: INFO },
        { icon: 'shield', h: 'A tax-free first bucket: $16,100 single, $32,200 joint', col: UP },
        { icon: 'warn', h: 'Brackets never make a raise cost you. Cliffs can.', col: DN }],
      beats: ['So, remember. Each bracket taxes only the dollars inside it.', 'Your marginal rate is the rate on your next dollar, and your effective rate is your average.', 'The standard deduction is a tax-free first bucket. And pre-tax four oh one K and HSA money comes out of your top bracket.', 'Tax brackets alone never make a raise cost you money. Benefit cliffs can.'] },
  ],
});
