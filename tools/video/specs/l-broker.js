// Choosing a broker (Market Basics · lesson 5). Everything here restates the lesson as checked on the site (fees, SIPC
// limits, account rules); the lesson uses Robinhood as its worked example. Spread illustration: 1,000 shares × 1¢ = $10.
VIDEO({
  id: 'l-broker', label: 'Market Basics · Lesson 5', url: 'firedbunny.com/lessons/choosing-a-broker',
  endLine: 'Compare brokers with the picker in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Market Basics · lesson 5', title: ['CHOOSING A ', 'BROKER'], size: 190,
      sub: 'Fees, account types, safety and tools:<br>what to compare <span style="color:var(--gold)">before</span> you open an account',
      beats: ['Buying stocks online costs zero dollars at almost every US broker now.', 'So the real differences are elsewhere: options fees, what you can trade, how your orders are filled, and how the broker earns from you.'] },

    { id: 'free', chap: 'How free brokers earn', type: 'cards', kick: 'How a $0 broker makes money', perRow: 5, height: 360,
      cards: [{ icon: 'bolt', h: 'Order flow', p: 'Market makers pay the broker to send them your orders.', at: 1 },
        { icon: 'cash', h: 'Your cash', p: 'It earns more on your idle cash than it pays you.', at: 2 },
        { icon: 'percent', h: 'Margin interest', p: 'You pay interest when you borrow to trade.', at: [3, 0] },
        { icon: 'card', h: 'Subscriptions', p: 'Paid tiers with extra features.', at: [3, 1.8] },
        { icon: 'layers', h: 'Stock lending', p: 'Your shares lent to short sellers, for a fee.', at: [3, 3.2] }],
      beats: ['So how does a zero dollar broker make money? Five main ways.', 'Payment for order flow: market makers pay the broker to send them your orders.', 'Interest on your cash. The broker earns more on your uninvested cash than it pays you.', 'Margin interest, when you borrow to trade. Paid subscriptions. And lending your shares to short sellers.', 'None of it is hidden. But free has a cost somewhere. So compare the rate a broker pays on your cash, too.'] },

    { id: 'spread', chap: 'Spreads and fills', kick: 'The bid, the ask, and the gap',
      beats: ['Every quote has a bid, what buyers will pay, and an ask, what sellers want.', 'Buy at the ask and sell at the bid, and you lose the gap between them.', 'A broker that fills you just a cent better per share can save you more than any commission, on big orders.', 'On anything thinly traded, use limit orders.'],
      draw(t, c, el) {
        let s = DEFS; const Y = (p) => 560 - (p - 100) * 4200, x0 = 360, w = 600;
        const k0 = pr(t, at(c, 0), .6);
        for (let i = -4; i <= 4; i++) { const p = 100 + i * .01; if (i === 0) continue; const ask = i > 0, kk = pr(t, at(c, 0) + .3 + Math.abs(i) * .12, .4);
          const sz = [0, 1800, 1200, 2600, 900][Math.abs(i)]; s += `<g opacity="${kk * k0}"><rect x="${x0 + w / 2 + (ask ? 20 : -20 - sz / 12)}" y="${Y(p) - 18}" width="${sz / 12}" height="36" rx="6" fill="${ask ? DN : UP}" opacity=".35"/>
            <text x="${x0 + w / 2 + (ask ? -16 : 16)}" y="${Y(p) + 10}" text-anchor="${ask ? 'end' : 'start'}" font-family="Mono" font-size="28" fill="${ask ? DN : UP}">$${p.toFixed(2)}</text></g>`; }
        s += tag(x0 + w / 2 + 260, Y(100.03), 'ASK · sellers want', DN, { fs: 24, op: pr(t, at(c, 0) + 3.4, .4) }) + tag(x0 + w / 2 - 260, Y(99.97), 'BID · buyers pay', UP, { fs: 24, al: 'r', op: pr(t, at(c, 0) + 1.6, .4) });
        const kg = pr(t, at(c, 1) + .6, .6); s += `<rect x="${x0}" y="${Y(100.01)}" width="${w}" height="${Y(99.99) - Y(100.01)}" fill="${GOLD}" fill-opacity="${.18 * kg}"/>${tag(x0 - 20, 560, 'the gap you lose', GOLD, { al: 'r', fs: 24, op: kg })}`;
        const kc = pr(t, at(c, 2) + .5, .6);
        s += `<g opacity="${kc}" transform="translate(1200,${330 + 20 * (1 - eo(kc))})"><rect width="560" height="270" rx="22" fill="#131b2c" stroke="${LINE}"/><text x="36" y="58" font-size="24" font-weight="600" fill="${MUT}" letter-spacing="2">FOR EXAMPLE</text>
          <text x="36" y="120" font-family="Mono" font-size="34" font-weight="600" fill="${TXT}">1,000 shares × 1¢</text><text x="36" y="180" font-family="Mono" font-size="40" font-weight="700" fill="${UP}">= $10 better</text><text x="36" y="232" font-size="26" fill="${MUT}">on a single order</text></g>`;
        const kl = pr(t, at(c, 3) + .2, .5); s += `<g opacity="${kl}" transform="translate(1200,${650 + 15 * (1 - back(kl))})"><rect width="560" height="100" rx="18" fill="#131b2c" stroke="${GOLD}"/><text x="280" y="62" text-anchor="middle" font-family="Bebas" font-size="52" fill="${GOLD}">USE LIMIT ORDERS</text></g>`;
        svgOf(el).innerHTML = s;
      } },

    { id: 'accounts', chap: 'Account types', type: 'cards', head: 'PICK THE <span style="color:var(--gold)">ACCOUNT</span>',
      cards: [{ icon: 'cash', h: 'Cash account', p: 'Trade only with settled cash. Stocks settle the next business day.', foot: 'The safest place to start', col: UP, at: 1 },
        { icon: 'warn', h: 'Margin account', p: 'Borrow against your holdings. At least $2,000, you pay interest.', foot: 'Losses can exceed what you put in', col: DN, at: 2 },
        { icon: 'clock', h: 'IRA', p: 'A retirement account with tax benefits. Covered calls and cash-secured puts are usually allowed.', foot: 'No borrowing', col: INFO, at: 3 }],
      beats: ['Next, the account type.', 'A cash account lets you trade only with settled cash. Stocks settle the next business day. It is the safest place to start.', 'A margin account lets you borrow against your holdings. It needs at least two thousand dollars, you pay interest, and your losses can exceed what you put in.', 'An IRA is a retirement account with tax benefits. Most brokers allow covered calls and cash-secured puts in one, but not borrowing.'] },

    { id: 'safety', chap: 'Safety', type: 'cards', head: 'STAY <span style="color:var(--up)">SAFE</span>',
      cards: [{ icon: 'shield', h: 'SIPC', p: 'Up to $500,000 per customer, including $250,000 of cash, if a member broker fails.', col: UP, at: 0 },
        { icon: 'down', h: 'What it doesn\'t cover', p: 'Market losses. And crypto is not covered.', col: DN, at: 1 },
        { icon: 'lock', h: 'Before you deposit', p: 'Look the broker up on FINRA BrokerCheck, and turn on two-factor authentication.', col: GOLD, at: 2 }],
      beats: ['Now safety. SIPC protects up to five hundred thousand dollars per customer, including two hundred and fifty thousand in cash, if a member broker fails.', 'It does not cover market losses. And crypto is not covered.', 'Before you deposit, look the broker up on FINRA BrokerCheck, and turn on two-factor authentication.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · opening an account with $500', label: 'Robinhood is the example here. The same steps work at any broker.',
      formula: 'CASH ACCOUNT · 2FA ON · $500 DEPOSIT', fsize: 84, lsize: 36,
      lines: [{ html: '$100 of a $500 ETF = <b style="color:var(--ink)">0.2 share</b> <span style="color:var(--muted)">(fractional)</span>', at: [1, 1] },
        { html: '10 contracts × 2 × 12 months = <b style="color:var(--ink)">240 fees a year</b>', at: [2, 1] },
        { html: '240 × $0 = <b style="color:var(--up)">$0</b> · 240 × $0.65 = <b style="color:var(--down)">$156</b>', at: [3, .5] },
        { html: 'Moving out later: <b style="color:var(--ink)">$75</b>, and the 0.2 share may be sold', at: [4, 1] }],
      beats: ['Here is an example. You open a cash account, turn on two-factor authentication, and deposit five hundred dollars.', 'You buy one hundred dollars of an S and P 500 ETF priced at five hundred dollars a share. Fractional shares let you own point two of a share.', 'You also trade about ten option contracts a month, each opened and closed. That is two hundred and forty contract fees a year.', 'At zero dollars per contract, you pay nothing. At sixty-five cents, you would pay a hundred and fifty six dollars.', 'A year later you want to move. A full transfer out costs seventy-five dollars in this example, and your fractional share may be sold rather than moved.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: '"Trades are $0"', p: 'Check options fees, fills, cash interest and the features you need.', col: DN, at: 1 },
        { icon: 'percent', h: 'Margin by default', p: 'Borrowing without meaning to.', col: DN, at: 2 },
        { icon: 'warn', h: 'Promised returns', p: 'An app promising fixed returns, or missing from FINRA BrokerCheck.', col: DN, at: 3 },
        { icon: 'lock', h: 'No 2FA', p: 'Or a reused password, on the account that holds your savings.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing a broker only because trades are free, without checking options fees, fills, cash interest, and the features you need.', 'Opening a margin account by default, and borrowing without meaning to.', 'Sending money to an app that promises fixed returns, or that you cannot find on FINRA BrokerCheck.', 'And skipping two-factor authentication, or reusing a password, on the account that holds your savings.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CHOOSING A <span style="color:var(--gold)">BROKER</span>',
      items: [{ icon: 'search', h: 'Stock trades are $0 almost everywhere', p: 'Compare options fees, fills, cash interest and features.', col: GOLD },
        { icon: 'cash', h: 'Start with a cash account', p: 'Margin lets you lose more than you deposit.', col: UP },
        { icon: 'shield', h: 'SIPC covers a broker failing, not falling prices', p: 'Turn on 2FA before you deposit.', col: INFO }],
      beats: ['So, remember. Stock trades are free almost everywhere, so compare options fees, fills, cash interest and features.', 'Start with a cash account. Margin lets you lose more than you deposit.', 'And SIPC covers you if the broker fails, not if your investments fall. Turn on two-factor authentication before you deposit.'] },
  ],
});
