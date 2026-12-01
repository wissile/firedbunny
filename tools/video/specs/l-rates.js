// Rates, yields and the yield curve (The Fed & Interest Rates · lesson 3). Restates the lesson. Curve on October 20, 2026:
// 3-month 4.26%, 2-year 4.79%, 10-year 5.12%, 30-year 5.42%. Checked: 5.12 − 4.79 = 0.33; 7.40 − 5.12 = 2.28 ≈ 2.3;
// steady P/E 0.7 × 1.03 ÷ (0.0912 − 0.03) = 11.8, ÷ (0.1012 − 0.03) = 10.1 (−14%); fast-grower 22.5 → 17.9 (lesson's model).
const CURVE = [[0, 4.26], [1, 4.79], [2, 5.12], [3, 5.42]];
const curve = (x) => { const i = Math.min(2, Math.floor(x)); const u = x - i; return CURVE[i][1] + (CURVE[i + 1][1] - CURVE[i][1]) * u; };
VIDEO({
  id: 'l-rates', label: 'The Fed & Interest Rates · Lesson 3', url: 'firedbunny.com/lessons/rates-yields-and-the-yield-curve',
  endLine: 'Move the yields yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'The Fed & Interest Rates · lesson 3', title: ['RATES, YIELDS AND ', 'THE YIELD CURVE'], size: 139,
      sub: 'Interest rates are <span style="color:var(--gold)">the price of time</span>',
      beats: ['Interest rates are the price of time.', 'When they rise, money in the future is worth less today, so stocks and bonds fall.'] },

    { id: 'curve', chap: 'Short and long rates', type: 'line', kick: 'The Treasury yield curve · October 20, 2026', note: 'Maturities spaced evenly',
      x: [0, 3], y: [4, 5.6], xt: [0, 1, 2, 3], yt: [4, 4.4, 4.8, 5.2, 5.6], xfmt: (v) => ['3-MONTH', '2-YEAR', '10-YEAR', '30-YEAR'][v], yfmt: (v) => v.toFixed(1) + '%',
      series: [{ f: curve, col: GOLD, at: [1, .3], dur: 3, w: 7 }],
      marks: [{ x: 0, label: '4.26%', col: INFO, at: [1, .6], dx: 40 }, { x: 1, label: '4.79%', col: INFO, at: [1, 1.6] }, { x: 2, label: '5.12%', col: GOLD, at: [1, 2.6] }, { x: 3, label: '5.42%', col: INFO, at: [1, 3.4], dx: -40 }],
      beats: ['The Fed sets the overnight rate directly, and nudges longer rates through its guidance and its bond holdings. Beyond that, longer yields are set by trading in Treasury bonds, based on where investors think inflation, growth and the Fed are heading.', 'On October twentieth, 2026, the curve read: three-month, four twenty-six. Two-year, four seventy-nine. Ten-year, five twelve. Thirty-year, five forty-two. The ten-year is the benchmark that mortgages and stock valuations watch.'] },

    { id: 'stocks', chap: 'Why rates move stocks', type: 'versus', kick: 'A stock is worth its future profits, discounted back to today',
      left: { h: 'Fast growers', icon: 'rocket', col: DN, at: 0, items: ['Profits mostly far in the future', 'Hit hardest, like long-term bonds', 'Tech fell hardest in 2022'] },
      right: { h: 'Steady companies', icon: 'building', col: UP, at: 2, items: ['Paying profits now', 'Hit less'] },
      beats: ['A stock is worth its future profits, discounted back to today, and a higher rate means a bigger discount.', 'Companies whose profits are mostly far in the future, the fast growers, are hit hardest, a bit like long-term bonds. That is why tech stocks fell hardest when yields jumped in 2022.', 'Steady companies paying profits now are hit less.'] },

    { id: 'bonds', chap: 'Bonds: the seesaw', type: 'formula', kick: 'When yields rise, existing bonds are worth less', label: 'Duration says by how much',
      formula: 'DURATION 6 → ≈ −6% PER +1 POINT', fsize: 96,
      lines: [{ html: 'Long bonds swing the most', at: [0, 4] }, { html: '2022: total bond fund ≈ <b style="color:var(--down)">−13%</b>, S&P 500 fund ≈ <b style="color:var(--down)">−18%</b>', at: [1, .3] }],
      beats: ['When yields rise, existing bonds with lower coupons are worth less, so their prices fall. A bond fund with a duration of six loses about six percent if yields rise one point. Long bonds swing the most.', 'In 2022, a US total bond market index fund lost about thirteen percent, and an S and P 500 index fund about eighteen percent. Inflation hit both at once.'] },

    { id: 'more', chap: 'Deficits and real yields', type: 'cards', head: 'DEFICITS AND <span style="color:var(--gold)">REAL YIELDS</span>',
      cards: [{ icon: 'building', h: 'Deficits', p: 'More Treasuries to absorb can mean higher long yields: the term premium.', col: GOLD, at: [0, 0.3] },
        { icon: 'percent', h: 'Real yield', p: 'The yield minus expected inflation. TIPS show it directly.', col: INFO, at: [2, 0.3] },
        { icon: 'gem', h: 'Who feels it', p: 'Rising real yields pressure growth stocks, and gold.', col: DN, at: [2, 4] }],
      beats: ['When the government spends more than it collects, it borrows by selling Treasury bonds.', 'The more bonds investors must absorb, the higher the yield they may demand, often called the term premium. That is one reason long yields can rise even when the Fed is not hiking.', 'A real yield is the yield minus expected inflation: the true reward for lending. Rising real yields tend to pressure growth stocks, and gold, which pays no interest.'] },

    { id: 'shapes', chap: 'The yield curve', type: 'cards', head: 'THREE <span style="color:var(--gold)">SHAPES</span>',
      cards: [{ icon: 'up', h: 'Normal', p: 'Long above short. In October 2026, the 10-year was 0.33 above the 2-year.', col: UP, at: [0, 0.3] },
        { icon: 'sliders', h: 'Flat', p: 'Little extra pay for lending longer. Common after hikes.', col: GOLD, at: [0, 4] },
        { icon: 'down', h: 'Inverted', p: 'Short above long. July 2022 to August 2024: the longest on record.', col: DN, at: [1, 0.3] }],
      beats: ['Normal: long yields above short ones, the usual shape in an expansion. In October 2026, the ten-year sat about a third of a point above the two-year. Flat: little extra pay for lending longer, common after the Fed has hiked.', 'Inverted: short yields above long ones. Investors expect cuts, usually because they expect growth to weaken.', 'Inversions have come before most US recessions, but with long and uneven delays. The longest on record, from 2022 to 2024, was not followed quickly by a recession.'] },

    { id: 'mortgage', chap: 'Mortgage rates', type: 'formula', kick: 'Mortgage rates track the 10-year yield, plus a spread', label: 'Mid-October 2026',
      formula: '7.40% − 5.12% ≈ 2.3 POINTS', fsize: 110,
      lines: [{ html: '30-year fixed average − the 10-year yield', at: [0, 3] }],
      beats: ['Mortgage rates track the ten-year yield, plus a spread for risk and costs. In mid-October 2026, the average thirty-year fixed rate was seven forty, while the ten-year yielded about five twelve: a spread of about two point three points.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · fair P/E when the 10-year rises 1 point · required return = 10-year + 4', max: 30, fmt: (v) => v.toFixed(1) + '×',
      items: [{ label: 'Steady · 5.12%', sub: '3% growth, 70% payout', v: 11.8, col: INFO, at: [0, 0.4] }, { label: 'Steady · 6.12%', sub: 'about −14%', v: 10.1, col: '#56627e', at: [2, 0.3] }, { label: 'Fast grower · 5.12%', sub: '14% for 10 years', v: 22.5, col: GOLD, at: [0, 3.4] }, { label: 'Fast grower · 6.12%', sub: 'about −21%', v: 17.9, col: DN, at: [2, 3] }],
      notes: [{ html: 'Bonds, same +1 point: 30-year ≈ <b style="color:var(--down)">−13.6%</b> · 2-year ≈ <b>−1.8%</b>', at: [3, 0.3], top: 250 }],
      beats: ['In the lesson\'s model, the required return is the ten-year yield plus four points.', 'At five twelve, a steady company growing three percent is worth about eleven point eight times earnings. A fast grower, at fourteen percent for ten years, about twenty-two and a half.', 'Yields rise one point. The steady company\'s fair P E falls to about ten point one, a drop of fourteen percent. The fast grower\'s falls to about seventeen point nine, a drop of about twenty-one percent, because more of its value is far in the future.', 'The same one-point rise cuts a thirty-year bond by about thirteen point six percent, and a two-year by only about one point eight. Long-dated assets feel rate moves the most.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bank', h: '"The Fed sets long rates"', p: 'It only influences them.', col: DN, at: 1 },
        { icon: 'shield', h: '"Long bonds are safe"', p: 'A 30-year can lose over 10%.', col: DN, at: 2 },
        { icon: 'down', h: 'Inverted = sell all', p: 'Past delays were long and uneven.', col: DN, at: 3 },
        { icon: 'fire', h: 'Forgetting inflation', p: 'Stocks and bonds can fall together.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking the Fed controls long-term rates. It sets the overnight rate directly, and only influences longer rates.', 'Calling long-term bonds safe without checking duration. A thirty-year bond can lose more than ten percent when yields jump.', 'Treating an inverted curve as a signal to sell everything. The delay before past recessions has been long and uneven.', 'And forgetting that stocks and bonds can fall together, when inflation is the problem.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE PRICE <span style="color:var(--gold)">OF TIME</span>',
      items: [{ icon: 'target', h: 'The 10-year yield is the benchmark', col: GOLD },
        { icon: 'rocket', h: 'Higher rates shrink future profits. Growth stocks feel it most.', col: DN },
        { icon: 'scale', h: 'Bond prices move opposite to yields. Duration says how much.', col: INFO },
        { icon: 'house', h: 'Mortgages: the 10-year plus a spread, about 2.3 points', col: UP }],
      beats: ['So, remember. The ten-year Treasury yield is the benchmark for mortgages and stock valuations.', 'Higher rates lower what future profits are worth, and growth stocks feel it most.', 'Bond prices move opposite to yields, and duration says by how much.', 'And mortgage rates follow the ten-year plus a spread: about two point three points in October 2026.'] },
  ],
});
