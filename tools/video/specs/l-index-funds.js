// Index funds: VTWAX, VTI and VOO (Investing for Decades · lesson 2). Restates the lesson (fund facts and returns as the
// lesson cites them). Example: $10,000 in VTWAX from January 2022. Checked: 10,000 × 0.82 = 8,200; × 1.219 = 9,995.80;
// × 1.164 = 11,635.11; × 1.224 = 14,241.38; 14,241 − 8,200 = 6,041.
VIDEO({
  id: 'l-index-funds', label: 'Investing for Decades · Lesson 2', url: 'firedbunny.com/lessons/index-funds-vtwax-vti-and-voo',
  endLine: 'Compare the funds side by side in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Investing for Decades · lesson 2', title: ['INDEX FUNDS: ', 'VTWAX, VTI AND VOO'], size: 148,
      sub: 'Diversified and cheap,<br>but still <span style="color:var(--gold)">100% stocks</span>',
      beats: ['One low-cost fund can own thousands of companies.', 'Diversified and cheap, but still a hundred percent stocks.'] },

    { id: 'what', chap: 'What an index fund is', type: 'versus', kick: 'An index fund buys every company in an index, in the same proportions',
      left: { h: 'Mutual fund', icon: 'bank', col: INFO, at: 1, items: ['VTWAX, VTSAX, VFIAX', 'Once a day, at the close', '$3,000 to start at Vanguard'] },
      right: { h: 'ETF twin', icon: 'candle', col: GOLD, at: 1, items: ['VT, VTI, VOO', 'Trades all day, at any broker', 'The same stocks inside'] },
      beats: ['An index fund buys every company in a market index, such as the S and P 500, in the same proportions. Nobody picks stocks, so fees are tiny, and over long periods most stock pickers struggle to beat their index once fees are counted.', 'Vanguard sells most index funds two ways: the mutual fund trades once a day at the close, and its ETF twin trades like a stock, at any broker. Inside, they own the same stocks.'] },

    { id: 'five', chap: 'Five funds', type: 'cards', head: 'SIDE <span style="color:var(--gold)">BY SIDE</span>', perRow: 4, height: 420,
      cards: [{ icon: 'globe', h: 'Total world', p: 'VTWAX / VT: ≈ 10,180 stocks, ≈ 61% US. 0.09% / 0.06%.', col: UP, at: [0, .3] },
        { icon: 'layers', h: 'Total US', p: 'VTSAX / VTI: ≈ 3,500 companies. 0.04% / 0.03%.', col: INFO, at: [0, 3] },
        { icon: 'building', h: 'S&P 500', p: 'VFIAX / VOO: ≈ 500 of the largest. 0.04% / 0.03%.', col: GOLD, at: [1, .3] },
        { icon: 'cal', h: 'Target-date 2060', p: 'VTTSX: ≈ 90% stocks today, shifting later. 0.08%.', col: VIOLET, at: [1, 3] }],
      beats: ['A total world fund holds about ten thousand stocks, roughly sixty-one percent US, for well under a tenth of a percent a year. A total US fund holds about thirty-five hundred companies of every size, for three or four hundredths of a percent.', 'An S and P 500 fund holds about five hundred of the largest US companies. And a target-date fund is one fund built from index funds, about ninety percent stocks today, shifting toward bonds as its date gets closer.'] },

    { id: 'safe', chap: 'Diversified, not safe', type: 'bars', kick: 'VT, the world-fund ETF: past falls from peak to bottom', max: 60, fmt: (v) => '−' + Math.round(v) + '%',
      items: [{ label: '2008–2009', sub: 'June 2008 to March 2009', v: 50, col: DN, at: [0, 3] }, { label: 'Early 2020', sub: '', v: 35, col: FLAME, at: [0, 4.4] }, { label: '2021–2022', sub: 'to October 2022', v: 28, col: GOLD, at: [0, 5.6] }],
      notes: [{ html: 'Short-term money belongs in FDIC savings, T-bills or Treasury money funds', at: [1, .3], top: 250 }],
      beats: ['A world fund is about as diversified as one fund gets. That is not the same as safe. It is a hundred percent stocks: its ETF twin fell about fifty percent in 2008 and 2009, thirty-five percent in early 2020, and twenty-eight percent into 2022.', 'For money you need within a few years, the safe places are FDIC-insured savings, Treasury bills, and government money market funds. A world fund is a great home for money you will not touch for ten years or more.'] },

    { id: 'fees', chap: 'Fees', type: 'bars', kick: '$50,000 to start + $500 a month for 30 years at 7%', max: 1200000, fmt: (v) => '$' + Math.round(v / 1000).toLocaleString('en-US') + 'K',
      items: [{ label: 'A 0.06% fund', sub: '', v: 1001000, col: UP, at: [1, 4] }, { label: 'A 1% fund', sub: '', v: 803000, col: DN, at: [1, 7] }],
      notes: [{ html: 'About <b style="color:var(--down)">$198,000</b> went to fees · aim for under 0.10%', at: [1, 9], top: 250 }],
      beats: ['A fee comes off every year, and it also takes the growth those dollars would have earned.', 'With fifty thousand to start and five hundred a month for thirty years at seven percent, a fund charging six hundredths of a percent ends near a million dollars. At one percent, it ends near eight hundred thousand.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $10,000 in VTWAX on January 1, 2022 · the fund\'s actual calendar-year returns', max: 18000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'End of 2022', sub: '−18.0%', v: 8200, col: DN, at: [0, .4] }, { label: 'End of 2023', sub: '+21.9%', v: 9996, col: GOLD, at: [1, .3] }, { label: 'End of 2024', sub: '+16.4%', v: 11635, col: UP, at: [1, 2.6] }, { label: 'End of 2025', sub: '+22.4%', v: 14241, col: UP, at: [1, 4.4] }],
      notes: [{ html: 'Selling at the end of 2022 locked in −$1,800, and missed a <b style="color:var(--up)">$6,041</b> recovery', at: [2, .3], top: 250 }],
      beats: ['You invest ten thousand dollars in the world fund on January first, 2022. That year, it falls eighteen percent, to eighty-two hundred.', 'You hold. In 2023 it gains almost twenty-two percent, nearly back to even. Then sixteen percent in 2024, and twenty-two percent in 2025: about fourteen thousand two hundred.', 'Someone who sold at the end of 2022 locked in an eighteen hundred dollar loss, and missed a six thousand dollar recovery. Diversified does not mean it cannot fall. It means you can afford to wait.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'house', h: '"Safe" for a house fund', p: 'A stock fund, due next year.', col: DN, at: 1 },
        { icon: 'layers', h: 'Overlapping funds', p: 'Mostly the same stocks.', col: DN, at: 2 },
        { icon: 'percent', h: 'Paying 1%+', p: 'For what 0.03% tracks.', col: DN, at: 3 },
        { icon: 'up', h: 'Last year\'s winner', p: 'Switching chases the past.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Calling a hundred percent stock fund safe, and using it for a house deposit due next year.', 'Owning an S and P 500 fund, a total US fund and a target-date fund, and thinking that is three times the diversification. It is mostly the same stocks.', 'Paying one percent or more for a fund that tracks the same market a three-hundredths of a percent fund tracks.', 'And switching to whichever fund did best last year.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'OWN THE <span style="color:var(--gold)">WHOLE MARKET</span>',
      items: [{ icon: 'globe', h: 'VTWAX/VT: the world · VTSAX/VTI: the US · VFIAX/VOO: the 500', col: GOLD },
        { icon: 'warn', h: 'Diversified is not safe: all lost 17% to 20% in 2022', col: DN },
        { icon: 'candle', h: 'Mutual fund and ETF twins hold the same stocks', col: INFO },
        { icon: 'percent', h: 'Fees compound against you: aim under 0.10%', col: UP }],
      beats: ['So, remember. Index funds own a whole market at very low cost: the world, the whole US, or the five hundred largest US companies.', 'Diversified is not safe: every stock fund here lost seventeen to twenty percent in 2022.', 'Mutual fund and ETF twins hold the same stocks, and the ETF is easier to buy at other brokers.', 'And fees compound against you: under a tenth of a percent is the target.'] },
  ],
});
