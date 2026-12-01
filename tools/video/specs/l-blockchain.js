// How a blockchain works (Crypto & Blockchain · lesson 1). Restates the lesson. Example: Ana sends Ben 0.01 bitcoin.
// Checked: 6 blocks × 10 minutes ≈ 1 hour; Bitcoin white paper, q = 0.10, z = 6: P ≈ 0.024% ("about 0.02%").
VIDEO({
  id: 'l-blockchain', label: 'Crypto & Blockchain · Lesson 1', url: 'firedbunny.com/lessons/how-a-blockchain-works',
  endLine: 'Try the hashing demo in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Crypto & Blockchain · lesson 1', title: ['HOW A BLOCKCHAIN ', 'WORKS'], size: 170,
      sub: 'A ledger thousands of computers<br>keep <span style="color:var(--gold)">in sync</span>',
      beats: ['A blockchain is a ledger that thousands of computers keep in sync.', 'Each block locks in the one before it, so changing history means redoing everything after it.'] },

    { id: 'problem', chap: 'The problem', type: 'versus', kick: 'Digital money without a bank: how do you stop double spending?',
      left: { h: 'A bank', icon: 'bank', col: INFO, at: 0, items: ['Keeps the only ledger', 'Can edit it'] },
      right: { h: 'A blockchain', icon: 'layers', col: GOLD, at: 1, items: ['Everyone keeps a copy', 'Shared rules for adding to it', 'No single company can quietly edit it'] },
      beats: ['A digital file can be copied, so how do you stop someone spending the same coin twice? A bank solves this by keeping the only ledger.', 'A blockchain gives every participant a copy of the ledger, and a set of rules for adding to it. No single company can quietly edit it.'] },

    { id: 'hash', chap: 'Hashes and chains', type: 'timeline', kick: 'A hash turns any data into a short fingerprint · Bitcoin uses SHA-256',
      steps: [{ n: 'HASH', h: 'A fingerprint', p: 'One letter changes it completely. No way back.', col: GOLD, at: [0, .3] },
        { n: 'BLOCK', h: 'A group of payments', p: 'It stores the hash of the block before.', col: INFO, at: [1, .3] },
        { n: 'CHAIN', h: 'Edit one, break all', p: 'Every later link no longer matches.', col: DN, at: [1, 3.6] }],
      beats: ['A hash turns any data into a short fingerprint. Change one letter, and the fingerprint changes completely, and you cannot work backwards from it to the data.', 'Transactions are grouped into blocks, and each block stores the hash of the block before it. Edit an old block, and its hash changes, so every block after it is broken too. That is the chain.'] },

    { id: 'consensus', chap: 'Work and stake', type: 'versus', kick: 'Two ways to agree on the next block',
      left: { h: 'Proof of work (Bitcoin)', icon: 'bolt', col: GOLD, at: 0, items: ['Miners race to find a nonce', 'Trial and error: power and electricity', 'A block about every 10 minutes'] },
      right: { h: 'Proof of stake (Ethereum)', icon: 'lock', col: INFO, at: 1, items: ['Validators lock up ether', 'Picked in proportion to their stake', 'Cheat, and the deposit is slashed'] },
      beats: ['In proof of work, miners race to find a number that makes the block\'s hash start with enough zeros. The only way is trial and error, which costs electricity. Bitcoin adjusts the difficulty so a block arrives about every ten minutes.', 'Ethereum switched to proof of stake in 2022, cutting its energy use by about ninety-nine point nine five percent. Validators lock up ether as a deposit. Break the rules, and part of it is destroyed: slashed.'] },

    { id: 'hard', chap: 'Rewriting history', type: 'cards', head: 'WHY REWRITING HISTORY <span style="color:var(--gold)">IS HARD</span>',
      cards: [{ icon: 'layers', h: 'Confirmations', p: 'Each block on top is one more an attacker must redo.', col: UP, at: [0, 0.3] },
        { icon: 'warn', h: '51% attacks', p: 'Very expensive on big networks. Small coins are easier.', col: DN, at: [0, 4] },
        { icon: 'x', h: 'No undo button', p: 'Wrong address: usually gone. And it is all public.', col: GOLD, at: [2, 0.3] }],
      beats: ['Each new block on top of yours is a confirmation. To undo a payment, an attacker must redo that block and every block after it, faster than the rest of the network.', 'With more than half the mining power, that becomes possible, which big networks make very expensive.', 'And there is no undo button. Send coins to the wrong address, and they are usually gone. Every transaction stays public forever. And a blockchain does not make a coin valuable, or a project honest.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Ana sends Ben 0.01 bitcoin',
      steps: [{ n: 'SIGN', h: 'Her private key', p: 'Anyone can check it. Nobody can forge it.', col: INFO, at: [0, .3] },
        { n: 'QUEUE', h: 'Broadcast, with a fee', p: 'Higher fees tend to go sooner.', col: GOLD, at: [1, .3] },
        { n: '1ST BLOCK', h: 'Within minutes', p: 'A block about every 10 minutes.', col: UP, at: [2, .3] },
        { n: '6 BLOCKS', h: 'About an hour', p: 'A 10% attacker: about a 0.02% chance.', col: UP, at: [3, .3] }],
      beats: ['Ana\'s wallet signs the payment with her private key. Anyone can check the signature, but nobody can forge it.', 'The payment is broadcast to the network, and waits in a queue. Higher fees tend to get picked up sooner.', 'A miner includes it in a block, so it usually gets its first confirmation within minutes.', 'Six blocks take about an hour. By the Bitcoin white paper\'s formula, an attacker with ten percent of all mining power then has about a two in ten thousand chance of undoing it. That is why exchanges wait for several confirmations.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Expecting a refund', p: 'Test with a small amount first.', col: DN, at: 1 },
        { icon: 'eye', h: '"Crypto is anonymous"', p: 'Public forever, linked to names.', col: DN, at: 2 },
        { icon: 'warn', h: '"On-chain = legit"', p: 'Anyone can launch a token.', col: DN, at: 3 },
        { icon: 'layers', h: 'Tech = investment', p: 'A working chain isn\'t a good buy.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Sending coins to the wrong address and expecting a refund. There is no bank to reverse it, so test with a small amount first.', 'Thinking crypto is anonymous. Every transaction is public forever, and exchanges link addresses to real names.', 'Believing that being on the blockchain means a project is legitimate. Anyone can launch a token, including scammers.', 'And confusing the technology with the investment. A working blockchain does not make its coin a good buy.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A SHARED <span style="color:var(--gold)">LEDGER</span>',
      items: [{ icon: 'layers', h: 'A shared ledger, copied across thousands of computers', col: GOLD },
        { icon: 'search', h: 'Each block stores the last block\'s hash', col: INFO },
        { icon: 'bolt', h: 'Work costs electricity. Stake puts locked coins at risk.', col: VIOLET },
        { icon: 'lock', h: 'More confirmations, harder to undo. Permanent and public.', col: UP }],
      beats: ['So, remember. A blockchain is a shared ledger, copied across thousands of computers.', 'Each block stores the previous block\'s hash, so editing old data breaks every later link.', 'Proof of work makes rewriting costly with electricity. Proof of stake puts locked coins at risk instead.', 'And every extra confirmation makes a payment much harder to undo. Transactions are permanent, and public.'] },
  ],
});
