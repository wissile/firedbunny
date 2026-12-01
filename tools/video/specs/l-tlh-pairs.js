// Tax-loss harvesting with fund pairs (Smart Taxes · lesson 4). Restates the lesson (made-up numbers). Checked: 20,000 −
// 16,000 = 4,000 loss; 4,000 − 2,500 = 1,500 off income; 4,000 × 24% = 960; window 30 + 1 + 30 = 61 days.
VIDEO({
  id: 'l-tlh-pairs', label: 'Smart Taxes · Lesson 4', url: 'firedbunny.com/lessons/tax-loss-harvesting-with-fund-pairs',
  endLine: 'Run the full harvesting checklist in the lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Smart Taxes · lesson 4', title: ['TAX-LOSS HARVESTING ', 'WITH FUND PAIRS'], size: 128,
      sub: 'Book the loss <span style="color:var(--gold)">without leaving the market</span>',
      beats: ['Swap a losing fund for a similar fund on a different index.', 'You book the loss, without leaving the market.'] },

    { id: 'swap', chap: 'How the swap works', type: 'timeline', kick: 'Same day, then wait', head: 'THE <span style="color:var(--gold)">SWAP</span>',
      steps: [{ n: 'SELL', h: 'The loser: VGT', p: 'Lock in the loss.', col: DN, at: [0, .3] },
        { n: 'BUY', h: 'A partner: XLK', p: 'Same day. Still U.S. tech.', col: UP, at: [0, 3] },
        { n: 'WAIT', h: '31 days', p: 'Before buying VGT again, in any account.', col: GOLD, at: [1, .3] },
        { n: 'THEN', h: 'Either is fine', p: 'Stay in XLK, or switch back.', col: INFO, at: [1, 3.4] }],
      beats: ['Sell the fund that is down, say V G T, and lock in the loss. The same day, buy a similar fund, say X L K. You stay in U S tech.', 'Wait at least thirty-one days before buying the original fund again, in any account. After that, stay in the new fund, or switch back.'] },

    { id: 'pairs', chap: 'Substantially identical', type: 'versus', kick: 'The IRS has never said exactly when two funds are "substantially identical"',
      left: { h: 'Same index: risky', icon: 'warn', col: DN, at: 0, items: ['VOO, IVV, SPYM: all the S&P 500', 'VGT and FTEC: the same MSCI tech index', 'The least defensible swap'] },
      right: { h: 'Different index: common', icon: 'check', col: UP, at: 1, items: ['VOO → VTI → ITOT', 'VGT (MSCI) → XLK (S&P sector)', 'Similar risk, low cost'] },
      beats: ['The wash-sale rule blocks a loss if you buy a substantially identical security within thirty days. Funds that track the same index, like V O O, I V V and S P Y M, are the risky swap. So are V G T and F T E C, on effectively the same tech index.', 'Funds on different indexes are common practice: V O O to V T I, or V G T, on an M S C I index, to X L K, on an S and P sector index. A different company\'s stock is not substantially identical either.'] },

    { id: 'traps', chap: 'Traps', type: 'cards', head: 'TRAPS THAT <span style="color:var(--down)">BREAK THE LOSS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'bank', h: 'Every account', p: 'An IRA purchase loses the loss for good.', col: DN, at: [0, .3] },
        { icon: 'user', h: 'Your spouse', p: 'Their purchase counts too.', col: DN, at: [0, 4.4] },
        { icon: 'clock', h: 'The look-back', p: 'Reinvested dividends and auto-buys in the 30 days before.', col: DN, at: [1, .3] },
        { icon: 'cal', h: '61 days in all', p: 'Day 30 is still inside.', col: GOLD, at: [1, 4.6] }],
      beats: ['Every account counts. A purchase in your IRA within the window triggers a wash sale, and that loss is lost for good. Your spouse\'s purchases count too.', 'The window looks back, too: dividend reinvestment and automatic buys in the thirty days before the sale wash those shares. The window is sixty-one days in all, so day thirty is still inside.'] },

    { id: 'worth', chap: 'What the loss is worth', type: 'cards', head: 'WHAT THE LOSS <span style="color:var(--gold)">IS WORTH</span>',
      cards: [{ icon: 'scale', h: 'Gains first', p: 'Then up to $3,000 of income a year. The rest carries forward.', col: UP, at: [0, .3] },
        { icon: 'hourglass', h: 'Mostly a deferral', p: 'A lower basis means more gain later.', col: GOLD, at: [0, 4.4] },
        { icon: 'percent', h: 'Or harvest gains', p: 'In the 0% bracket: sell, buy back, raise your basis.', col: INFO, at: [1, .3] }],
      beats: ['Losses first cancel capital gains, then up to three thousand dollars a year of ordinary income, and the rest carries forward. Harvesting usually defers tax rather than erasing it, because the new fund has a lower basis.', 'And in the zero percent long-term bracket, do the reverse: sell winners, pay no tax, and buy them right back. The wash-sale rule only applies to losses.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · made-up numbers · 24% bracket, $2,500 of short-term gains already this year',
      steps: [{ n: 'NOV', h: '$20,000 → $16,000', p: 'A $4,000 loss on paper.', col: DN, at: [0, .3] },
        { n: 'CHECK', h: 'No VGT bought', p: 'In any account. Auto-buys off.', col: GOLD, at: [1, .3] },
        { n: 'SWAP', h: 'Sell VGT, buy XLK', p: 'Same day. Still U.S. tech.', col: INFO, at: [2, .3] },
        { n: 'TAX', h: '$960 less', p: 'Cancels $2,500 of gains, then $1,500 of income.', col: UP, at: [3, .3] }],
      beats: ['You bought twenty thousand dollars of V G T in March. By November, it is worth sixteen thousand: a four thousand dollar loss on paper.', 'You check every account: no V G T was bought in the thirty days before. You turn off dividend reinvestment and the automatic IRA purchase.', 'You sell all the V G T, and the same day buy sixteen thousand of X L K. You still own U S tech.', 'At tax time, the loss cancels your twenty-five hundred of short-term gains, and fifteen hundred comes off your salary: nine hundred sixty dollars less tax, with no wash sale.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: 'Same-index pairs', p: 'VOO and IVV.', col: DN, at: 1 },
        { icon: 'clock', h: 'Forgetting the look-back', p: 'An IRA auto-buy before the sale.', col: DN, at: 2 },
        { icon: 'cal', h: 'Back on day 29 or 30', p: 'The window runs 30 full days.', col: DN, at: 3 },
        { icon: 'hourglass', h: '"It erases tax"', p: 'It mostly defers it.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Swapping between two funds on the same index, such as V O O and I V V.', 'Forgetting the look-back. An automatic IRA purchase in the thirty days before the sale blocks part of the loss.', 'Buying the original fund back on day twenty-nine or thirty. The window runs a full thirty days after the sale.', 'And thinking harvesting erases tax. It mostly defers it, because your new shares have a lower basis.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'STAY <span style="color:var(--gold)">INVESTED</span>',
      items: [{ icon: 'layers', h: 'Sell the loser, buy a fund on a different index the same day', col: GOLD },
        { icon: 'warn', h: 'Wash sales count across all accounts, your IRA and your spouse', col: DN },
        { icon: 'scale', h: 'Gains first, then $3,000 of income, the rest carries forward', col: UP },
        { icon: 'percent', h: 'In the 0% bracket, harvest gains instead', col: INFO }],
      beats: ['So, remember. Sell the loser, buy a similar fund on a different index the same day, and stay invested.', 'Wash sales count across all your accounts, your IRA, and your spouse\'s purchases.', 'Losses cancel gains, then up to three thousand dollars of income a year, and the rest carries forward.', 'And in the zero percent bracket, harvest gains instead: sell, buy back at once, and raise your basis tax-free.'] },
  ],
});
