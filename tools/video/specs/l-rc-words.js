// Earnings words in plain English (Read a Real Company · lesson 1). All numbers restate the lesson (Apple fiscal Q4 2026 release,
// SpaceX Q3 2026 release, as the lesson cites them). Checked: Hoppy's cart 10,000 − 4,000 = 6,000 (60%); 6,000 − 500 − 1,500 =
// 4,000 (40%); − 200 = 3,800; tax 20% = 760; 3,040 ÷ 1,000 = $3.04 (last June 4,400 / 55%, 2,600 / 32.5%, 2,400, 480, 1,920,
// $1.92). Apple: 114,477 − 59,657 = 54,820 (47.9%); − 11,730 − 7,459 = 35,631 (31.1%); + 504 − 5,424 = 30,711 (26.8%);
// ÷ 14,630.3 = $2.10; YoY (114,477 − 102,466) ÷ 102,466 = 11.7%; QoQ vs 109,417 = 4.6%.
const HOP = [['Sales (revenue)', '$10,000', '$8,000', 0], ['Beans, milk, cups (cost of sales)', '$4,000', '$3,600', 0], ['Gross profit', '$6,000 · 60%', '$4,400 · 55%', 1], ['Recipes, training (R&D)', '$500', '$400', 2], ['Ads, permit, accountant (SG&A)', '$1,500', '$1,400', 2], ['Operating income', '$4,000 · 40%', '$2,600 · 32.5%', 3], ['Interest on the cart loan', '−$200', '−$200', 4], ['Tax (20%)', '$760', '$480', 4], ['Net income', '$3,040', '$1,920', 5], ['EPS (1,000 shares)', '$3.04', '$1.92', 6]];
const HBOLD = [0, 2, 5, 8, 9];
VIDEO({
  id: 'l-rc-words', label: 'Read a Real Company · Lesson 1', url: 'firedbunny.com/lessons/earnings-words-in-plain-english',
  endLine: 'Tap every line of Apple\'s statement in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 1', title: ['EARNINGS WORDS ', 'IN PLAIN ENGLISH'], size: 148,
      sub: 'Every earnings word, decoded<br>with a <span style="color:var(--gold)">coffee cart</span>, then Apple and SpaceX',
      beats: ['About twenty words build every earnings headline.', 'Learn them on a coffee cart first. Then read Apple and SpaceX for real.'] },

    { id: 'cart', chap: 'Hoppy\'s Coffee Cart', kick: 'Hoppy\'s Coffee Cart, a made-up business · this June vs last June',
      beats: ['Picture one small business: Hoppy\'s Coffee Cart. Revenue, the top line, is everything customers paid: ten thousand dollars this June.', 'Take away the cost of sales, the beans, milk and cups, and you get gross profit: six thousand. As a share of sales, that is a sixty percent gross margin.', 'Operating expenses come next: R and D, inventing the next product, and SG and A, selling and running the business.', 'What is left is operating income: four thousand, a forty percent operating margin.', 'After interest and tax comes net income, the bottom line: three thousand forty.', 'Split net income across the shares, and you get EPS: three oh four a share, up from one ninety-two last June. Apple\'s income statement has the very same lines, just with much bigger numbers.'],
      draw(t, c, el) {
        const h = once(el, `${kickHtml('Hoppy\'s Coffee Cart, a made-up business · this June vs last June')}<div class="abs card" style="left:150px;top:230px;width:1620px;padding:22px 44px">
          <div style="display:flex;padding-bottom:12px;border-bottom:2px solid #24304a;font:600 20px/1 Plex;letter-spacing:.12em;color:var(--muted)"><div style="flex:2">LINE</div><div style="flex:1;text-align:right">THIS JUNE</div><div style="flex:1;text-align:right">LAST JUNE</div></div>
          ${HOP.map((r, i) => `<div class="tr" style="display:flex;padding:11px 0;border-bottom:1px solid #1c2537;font:${HBOLD.includes(i) ? 700 : 400} 28px/1.1 Plex;color:${HBOLD.includes(i) ? 'var(--ink)' : 'var(--text)'}"><div style="flex:2">${r[0]}</div><div style="flex:1;text-align:right;font-family:Mono;color:${HBOLD.includes(i) ? 'var(--gold)' : 'inherit'}">${r[1]}</div><div style="flex:1;text-align:right;font-family:Mono;color:var(--muted)">${r[2]}</div></div>`).join('')}</div>`);
        h.querySelectorAll('.tr').forEach((d, i) => { const k = pr(t, at(c, HOP[i][3]) + (i === 1 ? 1.4 : i === 4 ? 2.6 : i === 7 ? 1.6 : .2), .5); show(d, k, 10); });
      } },

    { id: 'apple', chap: 'Apple\'s quarter', type: 'bars', kick: 'Apple · fiscal Q4 2026 (July to September) · as Apple reported it', max: 175, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Revenue', sub: 'the top line', v: 114.477, col: INFO, at: [0, .4] }, { label: 'Gross profit', sub: '47.9% margin', v: 54.82, col: GOLD, at: [0, 4.4] }, { label: 'Operating income', sub: '31.1% margin', v: 35.631, col: VIOLET, at: [1, .3] }, { label: 'Net income', sub: '26.8¢ per $1 of sales', v: 30.711, col: UP, at: [1, 3.4] }],
      notes: [{ html: 'Diluted EPS: $30.7B ÷ 14.63B shares = <b style="color:var(--gold)">$2.10</b>', at: [2, .3], top: 250 }],
      beats: ['Now Apple. In its July to September 2026 quarter, revenue was one hundred fourteen and a half billion dollars. After the cost of sales, gross profit was fifty-four point eight billion: a forty-seven point nine percent gross margin.', 'After R and D and SG and A, operating income was thirty-five point six billion, a thirty-one point one percent operating margin. And net income, the bottom line, was thirty point seven billion.', 'Headlines quote diluted EPS, which also counts shares promised to employees: two dollars ten.'] },

    { id: 'compare', chap: 'YoY and QoQ', type: 'bars', kick: 'Apple revenue · compared with what?', max: 175, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'Sep quarter 2025', sub: 'a year earlier', v: 102.466, col: '#3a4766', at: [0, .4] }, { label: 'Jun quarter 2026', sub: 'the quarter before', v: 109.417, col: '#56627e', at: [0, 3.4] }, { label: 'Sep quarter 2026', sub: 'fiscal Q4 2026', v: 114.477, col: INFO, at: [0, .4] }],
      notes: [{ html: '<b style="color:var(--gold)">+11.7%</b> year over year (YoY) · <b style="color:var(--info)">+4.6%</b> quarter over quarter (QoQ)', at: [1, .3], top: 250 }],
      beats: ['Year over year compares a quarter with the same quarter a year earlier. Quarter over quarter, also called sequential, compares it with the quarter right before.', 'Apple\'s sales were up eleven point seven percent year over year, and four point six percent quarter over quarter.', 'New iPhones make Apple\'s September quarter a little bigger than June, so for a seasonal business like this, year over year is the fair test.', 'For a fast grower like SpaceX, quarter over quarter shows the pace.', 'And a fiscal year is a company\'s own accounting year. Apple\'s ends in late September, so July to September is its fiscal fourth quarter. SpaceX uses the calendar year, so the same months are its Q3.'] },

    { id: 'spacex', chap: 'Red to black', type: 'versus', kick: 'SpaceX · its first two quarters as a public company',
      left: { h: 'Q2 2026: a loss', icon: 'down', col: DN, at: 0, items: ['Revenue $7.8B, gross margin 55.3%', 'Operating loss −$143M', 'Net loss −$541M, or −$0.09 a share'] },
      right: { h: 'Q3 2026: a profit', icon: 'up', col: UP, at: 2, items: ['Revenue $14.6B, up 161% from a year earlier', 'Operating income +$2.8B', 'Net income +$4.4B, or $0.35 a share'] },
      beats: ['SpaceX\'s second quarter of 2026, its first report as a public company, showed a loss.', 'Research and other operating costs were bigger than gross profit, so there was an operating loss of a hundred forty-three million, and a net loss of five hundred forty-one million.', 'One quarter later, the lines turned black: revenue of fourteen point six billion, operating income of two point eight billion, and net income of four point four billion.', 'About one point six billion of that profit came from below the operating line, so investors also look at the operating income.'] },

    { id: 'expect', chap: 'Expectations', type: 'cards', head: 'BEAT, MISS <span style="color:var(--gold)">AND GUIDANCE</span>',
      cards: [{ icon: 'scale', h: 'Consensus', p: 'The average analyst forecast. Above it is a beat, below it a miss.', col: INFO, at: [0, .3] },
        { icon: 'up', h: 'Apple beat', p: 'Revenue $114.5B vs ≈ $113.4B. EPS $2.10 vs ≈ $1.99.', col: UP, at: [0, 4] },
        { icon: 'eye', h: 'But guidance', p: 'December: 7–10% growth, 45–46% margin, vs ≈ 11.4% and 47% hoped for.', col: DN, at: [1, .3] }],
      beats: ['Before results, analysts publish forecasts. Their average is the consensus. A result above it is a beat, and below it a miss. Apple\'s revenue and EPS were both beats.', 'Guidance is management\'s own forecast for the next quarter. Apple guided growth of seven to ten percent, and a forty-five to forty-six percent gross margin, for the December quarter.', 'Analysts had hoped for more, and the stock fell about one point nine percent the next day.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cal', h: 'QoQ alone', p: 'For a seasonal business, compare with a year earlier.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Adjusted EBITDA as profit', p: 'SpaceX: +$3.5B adjusted, in a quarter with a −$541M net loss.', col: DN, at: 2 },
        { icon: 'eye', h: 'Only the headline beat', p: 'Check one-time items and the guidance.', col: DN, at: 3 },
        { icon: 'clock', h: 'Fiscal vs calendar', p: 'Apple\'s fiscal Q1 is the holiday quarter.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Calling a quarter a boom or a slowdown from quarter over quarter alone. For a seasonal business, the fair test is the same quarter a year earlier.', 'Treating adjusted EBITDA as profit. In its second quarter, SpaceX showed a positive three and a half billion on its own adjusted measure, in a quarter with a five hundred forty-one million dollar net loss.', 'Reading only the headline beat. Check temporary items, and the guidance, before deciding what the number means.', 'And mixing up fiscal and calendar quarters. Apple\'s fiscal first quarter is the holiday quarter.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE <span style="color:var(--gold)">WORDS</span> THAT MATTER',
      items: [{ icon: 'receipt', h: 'Revenue is the top line, net income the bottom line', p: 'EPS is net income per share.', col: GOLD },
        { icon: 'percent', h: 'Margins turn dollars into cents per sales dollar', p: 'Apple kept 47.9¢ after making its products, and 26.8¢ as profit.', col: INFO },
        { icon: 'cal', h: 'YoY for seasonal businesses. QoQ for a fast grower\'s pace.', col: UP },
        { icon: 'eye', h: 'Stocks move on results vs the consensus, and most of all on guidance', col: DN }],
      beats: ['So, remember. Revenue is the top line, net income the bottom line, and EPS is net income per share.', 'Margins turn dollars into cents per sales dollar. Apple kept forty-seven point nine cents after making its products, and twenty-six point eight cents as profit.', 'Use year over year for seasonal businesses. Quarter over quarter shows a fast grower\'s pace.', 'And stocks move on results against the consensus, and most of all on guidance.'] },
  ],
});
