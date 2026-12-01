// How the economy moves stocks (The Fed & Interest Rates · lesson 1). Restates the lesson. Illustrative example: core CPI
// expected +0.3%, actual +0.5%; 2-year 4.70% → 4.85%; futures −1.2%; tech −3%; a 70/30 investor inside a 5-point band.
// Checked: 4.85 − 4.70 = 0.15 points.
VIDEO({
  id: 'l-macro-intro', label: 'The Fed & Interest Rates · Lesson 1', url: 'firedbunny.com/lessons/how-the-economy-moves-stocks',
  endLine: 'Explore the dials in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'The Fed & Interest Rates · lesson 1', title: ['HOW THE ECONOMY ', 'MOVES STOCKS'], size: 164,
      sub: 'Two things: <span style="color:var(--gold)">expected profits</span><br>and interest rates',
      beats: ['Stock prices follow two things: expected profits, and interest rates.', 'The economy moves both.'] },

    { id: 'two', chap: 'Two numbers', type: 'versus', kick: 'A share is a claim on a company\'s future profits',
      left: { h: 'Expected profits', icon: 'up', col: UP, at: 0, items: ['How big future profits will be', 'Busy shoppers and full employment lift them'] },
      right: { h: 'Interest rates', icon: 'percent', col: GOLD, at: 1, items: ['How much the future is worth today', 'Inflation pushes rates up', 'Higher rates shrink far-off profits'] },
      beats: ['A share is a claim on a company\'s future profits. What it is worth today depends on how big those profits will be. Busy shoppers and full employment lift them.', 'And on how much the future is worth today, which is set by interest rates. Inflation pushes rates up, and higher rates shrink what far-off profits are worth now.'] },

    { id: 'dials', chap: 'The dials', type: 'timeline', kick: 'The dials to watch', head: 'THE <span style="color:var(--gold)">DIALS</span>',
      steps: [{ n: '01', h: 'Growth', p: 'GDP, retail sales, PMI surveys.', col: UP, at: [0, .3] },
        { n: '02', h: 'Jobs', p: 'The jobs report, weekly claims.', col: INFO, at: [0, 2.6] },
        { n: '03', h: 'Prices', p: 'CPI and PCE inflation.', col: DN, at: [0, 4.4] },
        { n: '04', h: 'Rates', p: 'The Fed\'s target, Treasury yields.', col: GOLD, at: [0, 6] },
        { n: '05', h: 'Oil, metals, $', p: 'Commodities and the dollar.', col: VIOLET, at: [0, 8] }],
      beats: ['The dials to watch: growth, from GDP, retail sales and business surveys. Jobs, from the monthly jobs report and weekly jobless claims. Prices, from CPI and PCE inflation. Rates, from the Fed\'s target rate and Treasury yields. And commodities and the dollar.'] },

    { id: 'levers', chap: 'Two levers', type: 'versus', kick: 'Two levers that can push together, or against each other',
      left: { h: 'Monetary policy', icon: 'bank', col: INFO, at: 0, items: ['The Federal Reserve', 'Short-term interest rates', 'Its bond holdings'] },
      right: { h: 'Fiscal policy', icon: 'building', col: GOLD, at: 0, items: ['Congress and the President', 'Taxes and spending', 'Deficits'] },
      beats: ['Monetary policy is the Federal Reserve: short-term interest rates and its bond holdings. Fiscal policy is Congress and the President: taxes, spending and deficits.', 'They can push in the same direction, as in 2020, when both poured money into the economy. Or against each other, as when the government spends heavily while the Fed tries to cool inflation.'] },

    { id: 'surprise', chap: 'Markets trade surprises', type: 'formula', kick: 'Prices already reflect the forecast', label: 'What moves markets',
      formula: 'ACTUAL − CONSENSUS = SURPRISE', fsize: 104,
      lines: [{ html: 'Often within seconds of <b style="color:var(--gold)">8:30 am Eastern</b>', at: [0, 4] }, { html: 'Strong jobs can sink stocks: higher rates for longer', at: [1, .3] }],
      beats: ['Before every report, economists publish a forecast called the consensus, and prices already reflect it. The gap between actual and expected is what moves markets, often within seconds of eight thirty in the morning, Eastern.', 'That is why good news can be bad news. A very strong jobs report can push stocks down, if it means the Fed will keep rates higher for longer.'] },

    { id: 'together', chap: 'What moves together', type: 'cards', head: 'WHAT TENDS TO <span style="color:var(--gold)">MOVE TOGETHER</span>',
      cards: [{ icon: 'up', h: 'Risk-on days', p: 'Stocks, copper and riskier bonds rise together.', col: UP, at: [0, .3] },
        { icon: 'shield', h: 'Risk-off days', p: 'Money runs to Treasuries, the dollar and gold.', col: INFO, at: [0, 3] },
        { icon: 'fire', h: 'Inflation scares', p: 'Stocks and bonds can fall together, as in 2022.', col: DN, at: [1, .3] }],
      beats: ['On risk-on days, stocks, copper and riskier bonds rise together. On risk-off days, money runs to Treasuries, the dollar and gold.', 'Inflation scares are different: stocks and bonds can fall at the same time, as they did in 2022. That is when a stock and bond mix protects you least.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a hotter-than-expected inflation morning · illustrative numbers',
      steps: [{ n: '8:30 AM', h: 'Core CPI +0.5%', p: 'Expected +0.3% for the month.', col: DN, at: [0, .3] },
        { n: '8:31', h: '2-year: 4.70% → 4.85%', p: 'Traders price in more hikes.', col: GOLD, at: [1, .3] },
        { n: 'PREMARKET', h: 'Futures −1.2%', p: 'A fast-growing tech stock −3%. A big bank barely moves.', col: DN, at: [2, .3] },
        { n: 'THE TRADER', h: 'Waits 15 minutes', p: 'Then a clean retest, normal size.', col: UP, at: [3, .3] },
        { n: 'THE INVESTOR', h: 'Does nothing', p: '70/30 is still inside its 5-point band.', col: INFO, at: [4, .3] }],
      beats: ['Economists expect core CPI to rise point three percent for the month. At eight thirty, the report shows point five.', 'Within a minute, the two-year Treasury yield jumps from four seventy to four eighty-five, as traders price in more rate hikes.', 'Stock index futures fall one point two percent. A fast-growing tech stock drops three percent before the open, while a large bank barely moves.', 'A day trader whose plan says no trades in the first fifteen minutes on CPI day waits, then trades a clean retest with normal size.', 'A long-term investor with seventy percent stocks and thirty percent bonds does nothing: the mix is still inside the five-point band that would trigger a rebalance. Same news, two right answers.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'The headline number', p: 'Watch the surprise against the consensus.', col: DN, at: 1 },
        { icon: 'up', h: '"Good news is good"', p: 'Not if it means higher rates for longer.', col: DN, at: 2 },
        { icon: 'clock', h: 'Big size into 8:30', p: 'A CPI or jobs release, with no plan.', col: DN, at: 3 },
        { icon: 'layers', h: 'Rebuilding on one month', p: 'Or one scary headline.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reacting to the headline number, instead of the surprise against the consensus forecast.', 'Assuming good economic news is always good for stocks. If it means higher rates for longer, stocks can fall.', 'Holding a large or leveraged position into an eight thirty CPI or jobs release, without a plan.', 'And rebuilding a long-term portfolio around one month of data, or one scary headline.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PROFITS <span style="color:var(--gold)">AND RATES</span>',
      items: [{ icon: 'up', h: 'Stocks follow expected profits and interest rates', col: UP },
        { icon: 'bank', h: 'Monetary policy is the Fed. Fiscal is taxes and spending.', col: INFO },
        { icon: 'eye', h: 'Markets move on surprises against the consensus', col: GOLD },
        { icon: 'cal', h: 'Traders plan around release times. Investors keep their mix.', col: VIOLET }],
      beats: ['So, remember. Stock prices follow expected profits and interest rates, and the economy moves both.', 'Monetary policy is the Fed. Fiscal policy is taxes and spending.', 'Markets move on surprises against the consensus, not on the news itself. And inflation scares can hit stocks and bonds at the same time.', 'Traders plan around release times. Investors keep their mix, and rebalance.'] },
  ],
});
