// Apple's earnings, line by line (Read a Real Company · lesson 2). Restates the lesson (Apple fiscal Q4 2026 release as the lesson
// cites it). Checked: categories 57.6 + 31.6 + 10.8 + 8.3 + 6.2 = 114.5; Services 31.6 ÷ 114.5 = 27.6% of sales; EPS
// 30,711 ÷ 14,630.3 = $2.10; growth (2.10 − 1.85) ÷ 1.85 = 13.5%, (2.05 − 1.85) ÷ 1.85 = 10.8%; stock 331.82 ÷ 338.32 − 1 = −1.9%.
VIDEO({
  id: 'l-rc-apple-income', label: 'Read a Real Company · Lesson 2', url: 'firedbunny.com/lessons/apples-earnings-line-by-line',
  endLine: 'Tap through Apple\'s statement in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Read a Real Company · lesson 2', title: ['APPLE\'S EARNINGS, ', 'LINE BY LINE'], size: 150,
      sub: 'Follow $114.5 billion of sales<br>down to <span style="color:var(--gold)">$2.10</span> a share',
      beats: ['Follow one hundred fourteen and a half billion dollars of sales, down to two dollars ten per share.', 'And see which lines lifted the stock, and which sank it.'] },

    { id: 'glance', chap: 'At a glance', type: 'cards', head: 'FISCAL Q4 2026 · <span style="color:var(--gold)">JULY TO SEPTEMBER</span>',
      cards: [{ icon: 'cal', h: 'Reported November 2', p: 'After the close. John Ternus\'s first call as CEO.', col: INFO, at: [0, 2] },
        { icon: 'up', h: 'A September record', p: 'Revenue $114.5B · net income $30.7B · EPS $2.10', col: UP, at: [0, 5.4] },
        { icon: 'layers', h: 'Fiscal 2026', p: 'Revenue $478.8B (+15%) · EPS $8.98 (+20%)', col: GOLD, at: [1, .3] }],
      beats: ['Apple\'s latest reported quarter, as of November 2026, is its fiscal fourth quarter: July to September, which also closes its fiscal year. Results came out on November second, after the close, on John Ternus\'s first earnings call as CEO.', 'It was a September-quarter record: revenue of one hundred fourteen and a half billion, net income of thirty point seven billion, and diluted EPS of two dollars ten.', 'For the whole of fiscal 2026, revenue was four hundred seventy-eight point eight billion, up fifteen percent.'] },

    { id: 'sales', chap: 'Sales', type: 'bars', kick: 'Revenue by category · up 11.7% to $114.5B', max: 62, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: 'iPhone', sub: '+17.5%', v: 57.6, col: INFO, at: [1, .3] }, { label: 'Services', sub: '+9.8%', v: 31.6, col: VIOLET, at: [2, .3] }, { label: 'Mac', sub: '+23.7%', v: 10.8, col: UP, at: [2, 3.8] }, { label: 'Wearables & Home', sub: '−7.9%', v: 8.3, col: DN, at: [3, .3] }, { label: 'iPad', sub: '−10.4%', v: 6.2, col: DN, at: [3, 1.4] }],
      beats: ['Revenue was up eleven point seven percent, above both Apple\'s own guide of nine to eleven percent, and the roughly one hundred thirteen point four billion analysts expected.', 'iPhone brought in fifty-seven point six billion, up seventeen and a half percent.', 'Services thirty-one point six billion, up nine point eight, slower than June. And Mac ten point eight billion, up nearly twenty-four percent.', 'iPad and wearables fell. And Greater China grew twenty-one percent, to seventeen and a half billion, but some analysts had expected about eighteen point eight.'] },

    { id: 'margins', chap: 'Margins', type: 'formula', kick: 'Gross margin: 47.9%, up from 47.2% a year earlier', label: 'Cents kept per sales dollar, after making it',
      formula: 'PRODUCTS 37.2¢ · SERVICES 76.0¢', fsize: 100,
      lines: [{ html: 'Services: <b>27.6%</b> of sales, but <b style="color:var(--gold)">43.7%</b> of gross profit', at: [0, 4.4] }, { html: 'Tariff refunds added about 1 point → about <b style="color:var(--down)">46.9%</b> without them', at: [1, .3] }, { html: 'Pricier memory chips: about 1 point below June', at: [2, .3] }],
      beats: ['Products kept thirty-seven cents of each sales dollar, after making them. Services kept seventy-six cents. So Services were under twenty-eight percent of sales, but nearly forty-four percent of gross profit.', 'Apple said tariff refunds added about one point of gross margin this time. Without them, gross margin was about forty-six point nine percent, a little below a year earlier.', 'The reason is memory. Chip prices jumped, and the finance chief said that, refunds aside, margins slipped about a point from June, mainly because of memory costs.'] },

    { id: 'spending', chap: 'Spending', type: 'bars', kick: 'Growth from a year earlier', max: 36, fmt: (v) => '+' + v.toFixed(1) + '%',
      items: [{ label: 'R&D', sub: '$11.7B', v: 32.3, col: DN, at: [0, .4] }, { label: 'Operating costs', sub: 'R&D + SG&A', v: 20.6, col: FLAME, at: [0, 3] }, { label: 'Gross profit', sub: '', v: 13.4, col: GOLD, at: [0, 5.6] }, { label: 'Operating income', sub: '$35.6B', v: 9.9, col: UP, at: [1, .3] }],
      beats: ['R and D rose thirty-two percent, to eleven point seven billion. Operating expenses grew twenty point six percent, faster than gross profit, which grew thirteen point four.', 'So operating income grew only nine point nine percent, to thirty-five point six billion, and the operating margin slipped to thirty-one point one percent. That is negative operating leverage: for now, costs are growing faster than profit.'] },

    { id: 'eps', chap: 'Below the line', type: 'formula', kick: 'Tax, net income and EPS', label: 'Diluted EPS',
      formula: '$30,711M ÷ 14,630.3M = $2.10', fsize: 104,
      lines: [{ html: 'Net income <b style="color:var(--up)">+11.8%</b> · tax rate 15.0% vs 16.3% a year earlier', at: [0, .3] }, { html: 'Buybacks cut the share count <b>1.6%</b> → EPS <b style="color:var(--gold)">+13.5%</b>', at: [1, .3] }],
      beats: ['Below the operating line, other income added five hundred four million, and tax took five point four billion, a fifteen percent rate. Net income rose eleven point eight percent, to thirty point seven billion.', 'Diluted EPS rose thirteen and a half percent, to two dollars ten: faster than profit, because buybacks cut the diluted share count by one point six percent.'] },

    { id: 'refund', chap: 'Example', type: 'formula', kick: 'Example · how much of the $2.10 was repeatable?', label: 'Strip out the tariff refund',
      formula: '$2.10 − $0.05 = $2.05', fsize: 120,
      lines: [{ html: 'Growth: <b>+13.5%</b> reported → <b style="color:var(--gold)">+10.8%</b> without the refund', at: [1, .3] }, { html: 'Beat vs the $1.99 consensus: 11¢ → <b style="color:var(--gold)">6¢</b> (our math)', at: [2, .3] }],
      beats: ['Apple said tariff refunds added five cents of EPS. Two ten minus five cents is two oh five.', 'Growth falls from thirteen and a half percent reported, to ten point eight percent without the refund.', 'And against the one ninety-nine consensus, the beat shrinks from eleven cents to six. That is FiredBunny\'s math, assuming the consensus did not include the refunds. Still a beat, and still double-digit growth, but the repeatable margin was slipping.'] },

    { id: 'guide', chap: 'The stock', type: 'cards', head: 'WHY THE STOCK <span style="color:var(--down)">FELL 1.9%</span>',
      cards: [{ icon: 'up', h: 'Growth guide 7–10%', p: 'vs about 11.4% hoped for.', col: DN, at: [0, 2] },
        { icon: 'pie', h: 'Services 8–9%', p: 'vs about 10.7%.', col: DN, at: [0, 3.6] },
        { icon: 'percent', h: 'Gross margin 45–46%', p: 'vs about 47%, mainly memory costs.', col: DN, at: [0, 5.2] }],
      beats: ['Guidance for the December quarter came in below hopes: seven to ten percent growth against about eleven point four, Services eight to nine percent against about ten point seven, and a forty-five to forty-six percent gross margin against about forty-seven.', 'The stock closed at three thirty-eight thirty-two on November second, and fell about one point nine percent the next day. A record quarter and a falling stock are not a contradiction: the price already expected a strong September.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'The margin as progress', p: 'About 1 point came from temporary refunds.', col: DN, at: 1 },
        { icon: 'layers', h: 'Every category equal', p: 'iPad is about 5% of sales. iPhone is about half.', col: DN, at: 2 },
        { icon: 'up', h: 'Sales straight to profit', p: 'Costs grew 20.6%; operating income 9.9%.', col: DN, at: 3 },
        { icon: 'eye', h: 'A record lifts the stock', p: 'The guidance mattered more.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading the higher gross margin as progress. About one point came from temporary tariff refunds.', 'Treating every category as equal. iPad fell ten percent, but it is about five percent of sales. iPhone is about half.', 'Assuming sales growth flows straight to profit. Operating expenses grew twenty point six percent, so operating income grew only nine point nine.', 'And expecting a record quarter to lift the stock. The December guide mattered more.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SALES TO <span style="color:var(--gold)">$2.10</span>',
      items: [{ icon: 'receipt', h: '$114.5B of sales became $30.7B of profit: 26.8¢ per dollar', col: GOLD },
        { icon: 'pie', h: 'Services: 28% of sales, 44% of gross profit, at a 76% margin', col: VIOLET },
        { icon: 'warn', h: '$0.05 of the $2.10 came from temporary tariff refunds', col: DN },
        { icon: 'eye', h: 'The stock fell on the holiday-quarter guide', col: INFO }],
      beats: ['So, remember. Apple turned one hundred fourteen and a half billion dollars of sales into thirty point seven billion of profit: twenty-six point eight cents per dollar.', 'Services are twenty-eight percent of sales, but forty-four percent of gross profit, thanks to a seventy-six percent margin.', 'About five cents of the two ten came from temporary tariff refunds.', 'And the stock fell after the report, because the holiday-quarter guide came in below hopes.'] },
  ],
});
