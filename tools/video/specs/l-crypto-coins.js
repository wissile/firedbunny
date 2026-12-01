// Bitcoin, Ethereum, stablecoins and altcoins (Crypto & Blockchain · lesson 2). Restates the lesson (figures and rules as of
// October 2026, as the lesson cites them). Example: halving math. Checked: 6 × 24 = 144 blocks a day; 144 × 3.125 = 450;
// 450 × 84,500 = $38.0M; 144 × 1.5625 = 225; 20.1 ÷ 21 = 95.7%.
VIDEO({
  id: 'l-crypto-coins', label: 'Crypto & Blockchain · Lesson 2', url: 'firedbunny.com/lessons/bitcoin-ethereum-stablecoins-and-altcoins',
  endLine: 'Compare the coins in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Crypto & Blockchain · lesson 2', title: ['BITCOIN, ETHEREUM, ', 'STABLECOINS, ALTCOINS'], size: 115,
      sub: 'Not all crypto is <span style="color:var(--gold)">alike</span>',
      beats: ['Not all crypto is alike. Bitcoin has a fixed supply, and ether runs programs.', 'Stablecoins try to stay at one dollar, and most other tokens are long shots.'] },

    { id: 'cap', chap: 'Market cap', type: 'formula', kick: 'Look at market cap, not price per coin', label: 'Market capitalization',
      formula: 'PRICE × NUMBER OF COINS', fsize: 120,
      lines: [{ html: 'Crypto market, October 2026: about <b style="color:var(--gold)">$2.8–2.9 trillion</b>', at: [1, .3] }, { html: 'Bitcoin alone: 58% to 60% of it', at: [1, 3] }],
      beats: ['A coin\'s market cap is its price times the number of coins. A token at a hundredth of a cent with a trillion coins is worth more in total than one at fifty dollars with a million coins.', 'In October 2026, the whole crypto market was worth about two point eight to two point nine trillion dollars, and bitcoin alone was about sixty percent of it.'] },

    { id: 'btc', chap: 'Bitcoin', type: 'cards', head: 'BITCOIN: <span style="color:var(--gold)">FIXED SUPPLY, BIG SWINGS</span>',
      cards: [{ icon: 'btc', h: '21 million cap', p: 'About 20.1 million existed by October 2026.', col: GOLD, at: [0, .3] },
        { icon: 'cal', h: 'Halvings', p: 'Every 210,000 blocks. April 2024: 3.125 per block.', col: INFO, at: [0, 3.4] },
        { icon: 'down', h: 'Big drops', p: '−84% from 2017, −77% from 2021, over half from the 2025 record.', col: DN, at: [1, .3] }],
      beats: ['Bitcoin launched in 2009 with a hard cap of twenty-one million coins. The reward per block halves every two hundred ten thousand blocks, about every four years. The last halving, in April 2024, cut it to three point one two five bitcoin.', 'It swings far more than stocks: about forty-three percent a year recently, against about fifteen for the S and P 500.', 'It fell eighty-four percent from its 2017 peak, and from its record of about one hundred twenty-six thousand dollars in October 2025, it dropped more than half by July 2026.'] },

    { id: 'eth', chap: 'Ethereum', type: 'cards', head: 'ETHEREUM: <span style="color:var(--gold)">A WORLD COMPUTER</span>',
      cards: [{ icon: 'robot', h: 'Smart contracts', p: 'Programs that move money: stablecoins, DeFi, NFTs.', col: INFO, at: [0, .3] },
        { icon: 'lock', h: 'Staking', p: 'No fixed cap. Staking paid about 3% a year in 2026.', col: GOLD, at: [0, 4] },
        { icon: 'warn', h: 'DeFi hacks', p: 'Over $935M in the first half of 2026.', col: DN, at: [1, .3] }],
      beats: ['Ethereum runs smart contracts, programs that move money when conditions are met. They power stablecoins, lending and trading apps, and NFTs. Every action pays a gas fee in ether, and staking paid roughly three percent a year in 2026.', 'But a bug in a smart contract can be drained in minutes. Hacks topped nine hundred thirty-five million dollars in the first half of 2026. Revoke the token approvals you no longer use.'] },

    { id: 'stable', chap: 'Stablecoins', type: 'cards', head: 'STABLECOINS: <span style="color:var(--gold)">CRYPTO\'S DOLLARS</span>',
      cards: [{ icon: 'bank', h: 'Reserve-backed', p: 'USDT and USDC: about $255B of ≈ $301B. Not FDIC-insured.', col: UP, at: [0, .3] },
        { icon: 'layers', h: 'Crypto-backed', p: 'Extra collateral that can fall with the market.', col: GOLD, at: [1, .3] },
        { icon: 'x', h: 'Algorithmic', p: 'TerraUSD broke in May 2022: ≈ $40B lost.', col: DN, at: [1, 3] }],
      beats: ['Reserve-backed stablecoins, like USDT and USDC, are about two hundred fifty-five billion of the roughly three hundred billion dollar total. They are only as safe as the reserves and the company behind them, and not FDIC-insured.', 'Others are backed by crypto collateral, which can fall with the market. And algorithmic ones are backed by code and confidence: TerraUSD lost its peg in 2022, and investors lost an estimated forty billion dollars.'] },

    { id: 'rules', chap: 'US rules', type: 'timeline', kick: 'Where US rules stood in October 2026 · rules can change quickly, a risk of its own',
      steps: [{ n: 'GENIUS ACT', h: 'Stablecoins', p: 'Signed July 2025: 100% reserves. In effect by January 2027.', col: UP, at: [0, 0.3] },
        { n: 'CLARITY ACT', h: 'Market structure', p: 'Passed the House. Stalled in the Senate in Sep 2026.', col: GOLD, at: [0, 4] },
        { n: 'SEC, SEP 2025', h: 'Generic listings', p: 'Crypto funds without one-by-one approval.', col: INFO, at: [2, 0.3] }],
      beats: ['The GENIUS Act, signed in July 2025, requires US payment stablecoins to hold full reserves in cash and short-term Treasuries, and takes effect by January 2027.', 'The CLARITY Act, which would split oversight between the CFTC and the SEC, passed the House, but a Senate vote failed in September 2026.', 'And the SEC approved generic listing standards in September 2025, so exchanges can list qualifying crypto funds without a separate approval each time.'] },

    { id: 'halving', chap: 'Example', type: 'bars', kick: 'Example · new bitcoin created each day · 144 blocks a day', max: 600, fmt: (v) => Math.round(v) + ' BTC',
      items: [{ label: 'Since April 2024', sub: '144 × 3.125', v: 450, col: GOLD, at: [1, .3] }, { label: 'After ~April 2028', sub: '144 × 1.5625', v: 225, col: INFO, at: [2, .3] }],
      notes: [{ html: '450 × $84,500 ≈ <b style="color:var(--gold)">$38 million</b> a day miners can sell', at: [1, 4], until: [2, 0], top: 250 }, { html: 'About 95.7% of the 21 million already exist. The schedule is certain; the price is not.', at: [3, .3], top: 250 }],
      beats: ['Bitcoin aims for a block about every ten minutes: a hundred forty-four a day.', 'Since April 2024, each block creates three point one two five new coins: four hundred fifty a day. At about eighty-four thousand five hundred dollars, that is about thirty-eight million dollars of new bitcoin a day.', 'After the next halving, expected around April 2028, it drops to two hundred twenty-five a day.', 'About ninety-six percent of the twenty-one million already exist. A halving cuts new supply, but demand decides where the price goes.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'coin', h: '"A fraction of a cent is cheap"', p: 'Check the market cap.', col: DN, at: 1 },
        { icon: 'bank', h: 'Stablecoin = bank deposit', p: 'Not FDIC-insured.', col: DN, at: 2 },
        { icon: 'rocket', h: 'Trending memecoins', p: 'Many lose most of their value.', col: DN, at: 3 },
        { icon: 'cal', h: '"Halvings bring rallies"', p: 'A pattern, not a law.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking a coin at a fraction of a cent is cheap. Check the market cap, and how many coins exist.', 'Treating a stablecoin like a bank deposit. It is not FDIC-insured, and it depends on the issuer\'s reserves.', 'Buying a memecoin because it is trending. Many lose most of their value within months.', 'And assuming every halving brings a rally. Past peaks came twelve to eighteen months after halvings, but that is a pattern, not a law.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'KNOW <span style="color:var(--gold)">WHAT YOU OWN</span>',
      items: [{ icon: 'scale', h: 'Judge by market cap and supply rules, not price per coin', col: GOLD },
        { icon: 'btc', h: 'Bitcoin: capped at 21 million, issuance halves about every 4 years', col: INFO },
        { icon: 'robot', h: 'Ethereum runs smart contracts. Ether pays fees and secures it.', col: VIOLET },
        { icon: 'bank', h: 'Stablecoins are only as safe as their reserves', col: UP }],
      beats: ['So, remember. Judge a coin by market cap and supply rules, not its price per coin.', 'Bitcoin is capped at twenty-one million coins, and new issuance halves about every four years.', 'Ethereum is a platform for smart contracts, and ether pays fees and secures it through staking.', 'Stablecoins are only as safe as their reserves. And most altcoins and memecoins lose most of their value.'] },
  ],
});
