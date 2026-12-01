// Risks, scams and taxes (Crypto & Blockchain · lesson 6). Restates the lesson (FBI 2025 report and IRS rules as the lesson
// cites them, October 2026). Made-up tax year, 22% bracket. Checked: 0.5 × 60,000 = 30,000 (6,000 per 0.1); 9,000 − 6,000 =
// 3,000; 9,000 − 7,500 = 1,500 loss; 3,000 − 1,500 + 400 = 1,900 × 22% = 418; 2% × 77–84% = 1.5–1.7%.
VIDEO({
  id: 'l-crypto-risks', label: 'Crypto & Blockchain · Lesson 6', url: 'firedbunny.com/lessons/risks-scams-and-taxes',
  endLine: 'Read every scam pattern in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Crypto & Blockchain · lesson 6', title: ['RISKS, SCAMS ', 'AND TAXES'], size: 190,
      sub: 'There is <span style="color:var(--gold)">no bank to call</span> in crypto',
      beats: ['There is no bank to call in crypto: stolen or scammed coins are usually gone.', 'Know the traps, and keep tax records from your first trade.'] },

    { id: 'lose', chap: 'How people lose money', type: 'cards', head: 'HOW PEOPLE <span style="color:var(--down)">LOSE MONEY</span>', perRow: 4, height: 420,
      cards: [{ icon: 'down', h: 'Crashes', p: 'Bitcoin has fallen 75%+ from a peak more than once.', col: DN, at: [0, .3] },
        { icon: 'bolt', h: 'Leverage', p: '≈ $19B wiped out on October 10–11, 2025.', col: DN, at: [0, 2.6] },
        { icon: 'building', h: 'Failed platforms', p: 'Mt. Gox in 2014, FTX in 2022.', col: DN, at: [1, .3] },
        { icon: 'warn', h: 'Hacks', p: 'About $3.4B stolen in 2025.', col: DN, at: [1, 2.6] }],
      beats: ['People lose money in crashes: bitcoin has fallen more than seventy-five percent from a peak more than once. And to leverage: about nineteen billion dollars of positions were wiped out in October 2025.', 'Platforms fail, like Mt. Gox in 2014 and FTX in 2022. About three point four billion dollars was stolen in hacks in 2025. And millions of bitcoin are probably lost for good to lost keys.'] },

    { id: 'scams', chap: 'The scams that work', type: 'cards', head: 'FBI 2025: ≈ $11.4B OF <span style="color:var(--down)">CRYPTO LOSSES</span>', perRow: 4, height: 420,
      cards: [{ icon: 'heart', h: 'Pig butchering', p: 'A "friend", fake profits, then withdrawal "fees".', col: DN, at: [0, 3] },
        { icon: 'phone', h: 'Impostors', p: '"Move your cash into a bitcoin ATM to protect it."', col: DN, at: [1, .3] },
        { icon: 'lock', h: 'Wallet drainers', p: 'Fake airdrops and apps that want an approval.', col: DN, at: [1, 3] },
        { icon: 'search', h: 'Recovery scams', p: 'Fees to get your coins back. They can\'t.', col: DN, at: [2, .3] }],
      beats: ['The FBI counted about eleven point four billion dollars of crypto-related losses in 2025, a record. In pig butchering, a stranger becomes a friend over weeks, then shows you a platform with fake profits. When you try to withdraw, there are fees to pay first.', 'Impostors posing as your bank or the government tell you to move cash into a bitcoin ATM, to protect it. Wallet drainers use fake airdrops and lookalike apps to get you to sign an approval, or type your recovery phrase.', 'And after a loss, someone offers to get your coins back for a fee. They cannot.'] },

    { id: 'targeted', chap: 'If you are targeted', type: 'timeline', kick: 'If you are targeted or scammed',
      steps: [{ n: '01', h: 'Stop sending', p: 'Even for a promised refund.', col: DN, at: [0, .3] },
        { n: '02', h: 'Report it', p: 'IC3.gov, with addresses and transaction IDs.', col: GOLD, at: [0, 2.4] },
        { n: '03', h: 'Check registration', p: 'BrokerCheck, NFA BASIC, state licences.', col: INFO, at: [0, 5] },
        { n: '04', h: 'Ignore "recovery"', p: 'Those offers follow. Ignore them.', col: VIOLET, at: [1, .3] }],
      beats: ['Stop sending money, even if they promise a refund. Report it at IC3 dot gov, with the wallet addresses and transaction IDs, and tell the exchange you sent from right away. Before using any platform, check that it is registered.', 'And expect recovery offers to follow. Ignore them. There is no safety net: SIPC does not protect crypto coins, the FDIC does not insure them, and transfers cannot be reversed.'] },

    { id: 'tax', chap: 'How crypto is taxed', type: 'versus', kick: 'The IRS treats crypto, stablecoins and NFTs as property',
      left: { h: 'Taxable', icon: 'receipt', col: DN, at: 0, items: ['Selling for dollars', 'Swapping one coin for another', 'Spending crypto', 'Staking and mining rewards: income'] },
      right: { h: 'Not taxable', icon: 'check', col: UP, at: 1, items: ['Buying with dollars', 'Moving between your own wallets'] },
      beats: ['The IRS treats crypto as property, not currency. Selling for dollars, swapping one coin for another, and spending crypto are all taxable sales. Staking and mining rewards are ordinary income when you receive them.', 'Buying with dollars, and moving coins between your own wallets, are not taxable. As of October 2026, the wash-sale rule does not apply to crypto you hold directly, but it does apply to crypto ETF shares.'] },

    { id: 'year', chap: 'Example', type: 'timeline', kick: 'Example · one made-up year at tax time · 22% bracket · all short-term',
      steps: [{ n: 'JANUARY', h: 'Buy 0.5 BTC', p: '$30,000. Not taxable.', col: INFO, at: [0, .3] },
        { n: 'JUNE', h: 'Swap 0.1 BTC for ether', p: '$9,000 − $6,000 = +$3,000 gain.', col: DN, at: [1, .3] },
        { n: 'ALL YEAR', h: '$400 of staking', p: 'Ordinary income.', col: GOLD, at: [2, .3] },
        { n: 'DECEMBER', h: 'Ether for USDC', p: '$9,000 − $7,500 = −$1,500 loss.', col: UP, at: [3, .3] }],
      beats: ['In January, you buy half a bitcoin at sixty thousand dollars each. Buying is not taxable.', 'In June, you swap a tenth of a bitcoin, worth nine thousand, for ether. That swap is a sale: a three thousand dollar short-term gain.', 'Over the year, you receive staking rewards worth four hundred dollars. That is ordinary income.', 'In December, you swap the ether for USDC worth seventy-five hundred: a fifteen hundred dollar loss.'] },

    { id: 'bill', chap: 'Example', type: 'formula', kick: 'Three tax events, without ever cashing out to dollars', label: 'Net, at 22%',
      formula: '($3,000 − $1,500 + $400) × 22% ≈ $418', fsize: 92,
      lines: [{ html: 'No real bank or agency asks you to move money into crypto', at: [1, .3] }],
      beats: ['Net: fifteen hundred of short-term gain, plus four hundred of income, about nineteen hundred dollars taxed at twenty-two percent: roughly four hundred eighteen dollars, even though you never cashed out.', 'And on how much to own: large asset managers have suggested small slices, around one to four percent. At two percent, a repeat of a seventy-seven to eighty-four percent crash would cost about one and a half percent of the whole portfolio.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: '"Swaps aren\'t taxed"', p: 'Coin-to-coin is a sale.', col: DN, at: 1 },
        { icon: 'percent', h: 'High, steady yield', p: 'On a little-known platform.', col: DN, at: 2 },
        { icon: 'lock', h: 'Sharing with "support"', p: 'Your phrase, screen or signature.', col: DN, at: 3 },
        { icon: 'search', h: 'Paying for "recovery"', p: 'Almost always a second scam.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking a coin-to-coin swap is not taxable until you cash out to dollars.', 'Leaving coins on a little-known platform, because it promises a high, steady yield.', 'Sharing a recovery phrase or your screen with support, or signing a wallet request on a site you did not find yourself.', 'And paying a recovery service after a scam. That is almost always a second scam.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'NO BANK <span style="color:var(--gold)">TO CALL</span>',
      items: [{ icon: 'down', h: 'Crashes, leverage, scams, failures: rarely recoverable', col: DN },
        { icon: 'x', h: 'Nobody real asks you to move money into crypto', col: GOLD },
        { icon: 'receipt', h: 'Property: selling, swapping and spending are sales', col: INFO },
        { icon: 'book', h: 'Keep records from day one. Keep crypto a small slice.', col: UP }],
      beats: ['So, remember. Most losses come from crashes, leverage, scams and failed platforms, and crypto losses are rarely recoverable.', 'No real bank, agency or company will ask you to move money into crypto, share a recovery phrase, or sign a wallet request.', 'The IRS treats crypto as property: selling, swapping and spending are sales, and rewards are income.', 'And keep records of every trade from day one, and keep crypto to a small slice you could lose.'] },
  ],
});
