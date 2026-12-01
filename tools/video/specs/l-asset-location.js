// Asset location: the right account for each fund (Smart Taxes · lesson 3). Restates the lesson. Example: $300,000 in three
// accounts, 30/70. Checked: 30,000 × 4.5% = 1,350 × 24% = 324; 70,000 × 1.5% = 1,050 × 15% = 157.50; 481.50; 100,000 ×
// 1.5% = 1,500 × 15% = 225; 481.50 − 225 = 256.50; $100,000 traditional at 22% = $78,000 to spend.
VIDEO({
  id: 'l-asset-location', label: 'Smart Taxes · Lesson 3', url: 'firedbunny.com/lessons/asset-location-the-right-account-for-each-fund',
  endLine: 'Place your own funds with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Smart Taxes · lesson 3', title: ['ASSET ', 'LOCATION'], size: 220,
      sub: 'The right account for each fund:<br>return at <span style="color:var(--gold)">no extra risk</span>',
      beats: ['Asset allocation decides what you own. Asset location decides which account holds each piece.', 'And it can add return at no extra risk.'] },

    { id: 'accounts', chap: 'Three accounts', type: 'cards', head: 'THREE KINDS <span style="color:var(--gold)">OF ACCOUNTS</span>',
      cards: [{ icon: 'bank', h: 'Taxable', p: 'Interest and dividends taxed yearly, gains when sold.', col: DN, at: [0, .3] },
        { icon: 'clock', h: 'Tax-deferred', p: 'Traditional 401(k), IRA: withdrawals taxed as income.', col: GOLD, at: [1, .3] },
        { icon: 'check', h: 'Roth', p: 'No tax along the way, none on qualified withdrawals.', col: UP, at: [1, 4.4] }],
      beats: ['In a taxable brokerage account, interest and dividends are taxed every year, and gains when you sell.', 'In a tax-deferred account, like a traditional four oh one K, nothing is taxed along the way, but every withdrawal is taxed as income. And a Roth is never taxed on qualified withdrawals.'] },

    { id: 'order', chap: 'The placement order', type: 'timeline', kick: 'The same fund can cost very different tax depending on where it sits', head: 'THE PLACEMENT <span style="color:var(--gold)">ORDER</span>',
      steps: [{ n: 'TAX-DEFERRED', h: 'The tax-inefficient', p: 'Bonds, REITs, high-yield funds.', col: GOLD, at: [0, .3] },
        { n: 'ROTH', h: 'The highest growth', p: 'Usually stocks: tax-free forever.', col: UP, at: [1, .3] },
        { n: 'TAXABLE', h: 'The tax-efficient', p: 'Broad stock index funds, international, munis.', col: INFO, at: [1, 3.4] }],
      beats: ['Bond interest is taxed at your ordinary rate every year, the worst treatment there is, and REITs pay big, mostly ordinary dividends. So tax-deferred accounts get the least tax-efficient assets first.', 'The Roth gets your highest expected growth, usually stocks: every dollar of growth there is tax-free forever. And taxable gets broad stock index funds, with low, mostly qualified dividends, plus international funds, to use the foreign tax credit.'] },

    { id: 'after', chap: 'After-tax dollars', type: 'formula', kick: 'Count after-tax dollars, not balances', label: 'A traditional 401(k) at a 22% withdrawal rate',
      formula: '$100,000 → $78,000 TO SPEND', fsize: 110,
      lines: [{ html: 'Typical gains: a few tenths of a percent a year', at: [0, 4] }, { html: 'Never worth a worse fund, higher fees, or big taxable sales', at: [1, .3] }],
      beats: ['A hundred thousand dollars in a traditional four oh one K is not a hundred thousand to spend: at a twenty-two percent withdrawal rate, it is worth seventy-eight thousand. A Roth\'s hundred thousand is worth a hundred thousand.', 'Typical gains from location run a few tenths of a percent a year. Free money that compounds, but never worth a worse fund, higher fees, or selling taxable holdings at big gains. Steer new contributions instead.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $300,000: $100,000 each in taxable, a traditional 401(k) and a Roth · 30/70 · year-one tax in taxable', max: 700, fmt: (v) => '$' + v.toFixed(2),
      items: [{ label: 'Same mix everywhere', sub: '$30K bonds + $70K stocks in taxable', v: 481.5, col: DN, at: [0, .4] }, { label: 'Smart location', sub: '$100K of a stock index fund in taxable', v: 225, col: UP, at: [1, .3] }],
      notes: [{ html: 'Same 30/70 mix, same risk: <b style="color:var(--up)">$256.50 less tax</b> in year one, and the gap widens', at: [2, .3], top: 250 }],
      beats: ['With the same mix in every account, the taxable account\'s bonds throw off thirteen fifty of interest, taxed at twenty-four percent, plus stock dividends taxed at fifteen: about four hundred eighty dollars of tax in year one.', 'With smart location, all the bonds go in the traditional four oh one K, the Roth holds stocks, and taxable holds a total-market stock index fund. Taxable now owes about two hundred twenty-five dollars.', 'Year-one tax drops by about two hundred fifty-six dollars, with the same mix and the same risk. And the difference stays invested, and compounds every year.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bond', h: 'Bonds in taxable', p: 'While stocks sit in the 401(k).', col: DN, at: 1 },
        { icon: 'scale', h: 'Comparing balances', p: 'Pre-tax money is worth less.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Location over fees', p: 'A worse fund to fit an account.', col: DN, at: 3 },
        { icon: 'cash', h: 'Selling to rearrange', p: 'Use new money instead.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Holding bonds or REITs in a taxable account, while stock funds sit in the four oh one K.', 'Comparing balances without adjusting for tax: pre-tax money is worth less to spend.', 'Letting location drive a worse overall mix, or a high-fee fund.', 'And selling taxable holdings at large gains to rearrange, when new contributions could do it for free.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE RIGHT <span style="color:var(--gold)">ADDRESS</span>',
      items: [{ icon: 'pie', h: 'Allocation first, location second', col: GOLD },
        { icon: 'clock', h: 'Tax-deferred: bonds and REITs', col: INFO },
        { icon: 'check', h: 'Roth: your highest expected growth', col: UP },
        { icon: 'bank', h: 'Taxable: broad stock and international index funds', col: VIOLET }],
      beats: ['So, remember. Allocation first, location second.', 'Fill tax-deferred space with tax-inefficient assets, such as bonds and REITs.', 'Give the Roth your highest expected growth.', 'And keep broad stock index funds and international funds in taxable. The gain is a few tenths a year: worth it, but never worth bad funds or fees.'] },
  ],
});
