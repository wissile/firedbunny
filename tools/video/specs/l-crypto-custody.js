// Wallets, keys, exchanges and ETFs (Crypto & Blockchain · lesson 3). Restates the lesson (fund fees as the lesson cites
// them). Example: moving $8,000 to a hardware wallet with a ~$50 test. No other arithmetic.
VIDEO({
  id: 'l-crypto-custody', label: 'Crypto & Blockchain · Lesson 3', url: 'firedbunny.com/lessons/wallets-keys-exchanges-and-etfs',
  endLine: 'Follow the full setup checklist in the lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Crypto & Blockchain · lesson 3', title: ['WALLETS, KEYS, ', 'EXCHANGES AND ETFS'], size: 139,
      sub: 'Whoever holds the private key<br><span style="color:var(--gold)">controls the coins</span>',
      beats: ['Whoever holds the private key controls the coins.', 'Pick your trade-off between convenience and control, and guard the seed phrase like cash.'] },

    { id: 'keys', chap: 'Keys and seeds', type: 'cards', head: 'ADDRESSES, KEYS <span style="color:var(--gold)">AND SEED PHRASES</span>',
      cards: [{ icon: 'cash', h: 'Address', p: 'Like an account number. Share it to receive.', col: INFO, at: [0, .3] },
        { icon: 'lock', h: 'Private key', p: 'Signs transactions. Whoever has it controls the coins.', col: GOLD, at: [0, 2.6] },
        { icon: 'book', h: 'Seed phrase', p: '12 or 24 words. Lose it: locked forever. Leak it: gone.', col: DN, at: [0, 5] }],
      beats: ['Your address is like an account number: share it to receive coins. Your private key signs transactions, and whoever has it controls the coins. Your seed phrase, twelve or twenty-four words, can rebuild your keys on any device.', 'There is no password reset. Lose it, and the coins stay locked forever. Leak it, and they can be taken in seconds.'] },

    { id: 'where', chap: 'Three ways to hold it', type: 'cards', head: 'THREE WAYS <span style="color:var(--gold)">TO HOLD IT</span>',
      cards: [{ icon: 'bank', h: 'Exchange or app', p: 'Convenient. But it can be hacked, freeze or fail.', col: DN, at: [0, 0.3] },
        { icon: 'candle', h: 'Spot ETF', p: 'Shares in a brokerage or IRA. No keys to handle.', col: INFO, at: [2, 0.3] },
        { icon: 'shield', h: 'Your own wallet', p: 'No company risk. You are the bank.', col: UP, at: [3, 0.3] }],
      beats: ['On an exchange or broker app, the company holds the keys. It is convenient, but your coins are only as safe as the company.', 'When FTX collapsed in 2022, its founder had taken more than eight billion dollars of customer money. SIPC and the FDIC do not protect crypto coins.', 'Spot bitcoin and ether ETFs let you buy shares like any stock, even in an IRA, and never handle keys. Fees differ a lot: from point two percent to two and a half percent a year.', 'Or you hold it yourself. Self-custody removes company risk, and adds personal risk: you are the bank, the security team and the record keeper.'] },

    { id: 'wallets', chap: 'Hot and cold', type: 'versus', kick: 'Holding it yourself',
      left: { h: 'Hot wallet', icon: 'phone', col: GOLD, at: 0, items: ['An app on a phone or browser', 'Handy for crypto apps', 'Online: phishing and malware'] },
      right: { h: 'Cold wallet', icon: 'lock', col: UP, at: 0, items: ['Usually a hardware device', 'Keys stay offline', 'Signs on the device itself'] },
      beats: ['A hot wallet is an app on a phone or browser: handy for crypto apps, but online, and open to phishing and malware. A cold wallet, usually a hardware device, keeps keys offline and signs transactions on the device.'] },

    { id: 'rules', chap: 'Seed phrase rules', type: 'cards', head: 'SEED PHRASE <span style="color:var(--gold)">RULES</span>', perRow: 4, height: 400,
      cards: [{ icon: 'book', h: 'Paper or metal', p: 'Never a photo, email or cloud note.', col: GOLD, at: [0, .3] },
        { icon: 'x', h: 'Never type it in', p: 'Real support never asks for it.', col: DN, at: [0, 2.6] },
        { icon: 'shield', h: 'From the maker', p: 'Never a second-hand device.', col: INFO, at: [0, 5] },
        { icon: 'user', h: 'A backup and an heir', p: 'A second safe place, and a trusted person.', col: UP, at: [1, .3] }],
      beats: ['Write it on paper or metal. Never photograph it, email it, or save it in the cloud. Never type it into a site you reached from a link, and never give it to support: real support never asks. Buy hardware wallets directly from the maker.', 'And keep a backup in a second safe place, and tell a trusted person how to find it if something happens to you.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · moving $8,000 from an exchange to a hardware wallet',
      steps: [{ n: '01', h: 'Buy from the maker', p: 'Not a marketplace seller.', col: INFO, at: [0, .3] },
        { n: '02', h: 'Write the 24 words', p: 'On paper, offline. No photos.', col: GOLD, at: [0, 3] },
        { n: '03', h: 'Test with ≈ $50', p: 'To the address on the device screen.', col: UP, at: [1, .3] },
        { n: '04', h: 'Check the address', p: 'Start, middle and end, then send the rest.', col: DN, at: [2, .3] }],
      beats: ['Buy the device directly from the maker\'s own website. Set it up at home: it shows a twenty-four word seed phrase once. Write it on paper and store it offline.', 'On the exchange, withdraw a test amount of about fifty dollars to the address shown on the device screen, and wait until it arrives.', 'Then withdraw the rest. Before confirming, compare the whole address on the device with where you are sending: at least the start, middle and end. Malware can swap addresses. No exchange failure can now freeze those coins.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'phone', h: 'A photo of the seed', p: 'Where a hack can find it.', col: DN, at: 1 },
        { icon: 'user', h: 'Giving it to "support"', p: 'How wallets get emptied.', col: DN, at: 2 },
        { icon: 'bank', h: 'Big sums on an exchange', p: 'Not your keys, not your coins.', col: DN, at: 3 },
        { icon: 'heart', h: 'No plan for heirs', p: 'Coins can be lost forever.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Saving the seed phrase as a phone photo, email or cloud note, where a hack can find it.', 'Typing the seed phrase into a website, or giving it to someone claiming to be support. That is how wallets get emptied.', 'Leaving large amounts on an exchange because it is convenient. Not your keys, not your coins.', 'And having no plan for heirs. Coins in self-custody can be lost forever, if nobody knows how to reach them.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'NOT YOUR KEYS, <span style="color:var(--gold)">NOT YOUR COINS</span>',
      items: [{ icon: 'bank', h: 'Companies holding crypto can be hacked, freeze or fail', col: DN },
        { icon: 'shield', h: 'SIPC and the FDIC do not protect crypto coins', col: GOLD },
        { icon: 'candle', h: 'Spot ETFs: exposure in a brokerage or IRA, no keys', col: INFO },
        { icon: 'lock', h: 'Never share your seed phrase with anyone', col: UP }],
      beats: ['So, remember. Not your keys, not your coins: companies holding crypto can be hacked, freeze withdrawals, or fail.', 'SIPC and the FDIC do not protect crypto coins.', 'Spot ETFs give crypto exposure in a regular brokerage or IRA, without handling keys. A hardware wallet suits larger long-term holdings, if you can protect the seed phrase.', 'And never share your seed phrase with anyone.'] },
  ],
});
