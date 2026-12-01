// Keys, privacy and the rules (Trading with AI · lesson 10). Restates the lesson. Example: $500 agentic account, $25 daily
// loss stop, read-only research key rotated in 90 days. No other arithmetic.
VIDEO({
  id: 'l-ai-security', label: 'Trading with AI · Lesson 10', url: 'firedbunny.com/lessons/keys-privacy-and-the-rules',
  endLine: 'Lock down your own setup with the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 10', title: ['KEYS, PRIVACY ', 'AND THE RULES'], size: 170,
      sub: 'Like lending someone your car:<br>fewest permissions, smallest budget, <span style="color:var(--gold)">a way back</span>',
      beats: ['Treat every AI connection like lending someone your car:', 'the fewest permissions, the smallest budget, and a way to take the keys back.'] },

    { id: 'keys', chap: 'API keys', type: 'cards', head: 'API <span style="color:var(--gold)">KEYS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'lock', h: 'Store them safely', p: 'Password manager or secret settings. Never in a chat.', col: GOLD, at: [0, 3] },
        { icon: 'eye', h: 'Least power', p: 'Read-only for research. Trading keys only where needed.', col: INFO, at: [1, 0.3] },
        { icon: 'clock', h: 'Rotate', p: 'Every few months, and at once after a leak.', col: UP, at: [1, 3] },
        { icon: 'shield', h: 'Official sign-in', p: 'Not tools that want your password.', col: VIOLET, at: [1, 5] }],
      beats: ['Once AI tools can read your accounts or place orders, security becomes part of risk management. Store keys in a password manager, an environment variable or the tool\'s secret settings. Never paste them into a chat, a screenshot, or code you share.', 'Use the least power that works: read-only keys for research tools, trading keys only where needed.', 'Rotate keys every few months, and at once if one may have leaked. And prefer official sign-in flows over community tools that ask for your username and password.'] },

    { id: 'accounts', chap: 'Accounts and privacy', type: 'cards', head: 'ACCOUNTS AND <span style="color:var(--gold)">PRIVACY</span>',
      cards: [{ icon: 'bank', h: 'Its own account', p: 'The budget is what you move there. Read access is sensitive too.', col: GOLD, at: [0, .3] },
        { icon: 'shield', h: 'Two-factor', p: 'Broker, email and AI accounts.', col: UP, at: [1, .3] },
        { icon: 'eye', h: 'What you paste', p: 'May be stored. Leave out account numbers and statements.', col: DN, at: [2, .3] }],
      beats: ['Give an agent its own account. Robinhood\'s agentic account is a separate account, so its budget is whatever you move there. The agent can still read your other Robinhood accounts, so treat that read access as sensitive too.', 'Turn on two-factor authentication for your broker, your email and your AI accounts.', 'Anything you paste may be stored by the provider. Check each tool\'s privacy settings, and leave out account numbers, Social Security numbers and full statements. A journal with tickers, times and R values is enough.'] },

    { id: 'law', chap: 'The legal lines', type: 'cards', head: 'THE LAW <span style="color:var(--gold)">APPLIES TO BOTS</span>', perRow: 4, height: 400,
      cards: [{ icon: 'lock', h: 'Inside information', p: 'Illegal, whether a person or a bot orders.', col: DN, at: [0, 0.3] },
        { icon: 'warn', h: 'Manipulation', p: 'Spoofing, fake volume, pump schemes.', col: DN, at: [0, 3] },
        { icon: 'globe', h: 'Scraping', p: 'Site terms and limits. Official APIs first.', col: GOLD, at: [1, 0.3] },
        { icon: 'receipt', h: 'Taxes', p: 'Frequent trades can mean many wash sales.', col: INFO, at: [1, 3.4] }],
      beats: ['Trading on material non-public information is illegal, whether a person or a bot places the order. Spoofing, fake volume and coordinated pump schemes are illegal. Do not build bots that do them.', 'Follow each site\'s terms and rate limits, and use official APIs where they exist. And bots that trade the same ticker often can create many wash sales, so keep records.', 'Costs add up too: subscriptions, tokens and data feeds must be beaten before a bot earns anything.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · locking down a first agent setup',
      steps: [{ n: '01', h: 'Official server', p: 'Open the separate agentic account at sign-in.', col: INFO, at: [0, .3] },
        { n: '02', h: '$500 in it', p: 'The most the agent can ever spend.', col: GOLD, at: [0, 3.4] },
        { n: '03', h: 'Written limits', p: 'Show me first. One order at a time. Stop after −$25.', col: DN, at: [1, .3] },
        { n: '04', h: 'Two-factor', p: 'Broker, email, AI account.', col: UP, at: [2, .3] },
        { n: '05', h: 'Read-only key', p: 'For research. Rotate in 90 days.', col: VIOLET, at: [2, 3] }],
      beats: ['You connect Claude to Robinhood\'s official MCP server, and open the separate agentic account during sign-in. You move five hundred dollars into it. That is the most the agent can ever spend.', 'In the agent\'s instructions you write: always show me the order and wait for my yes. One order at a time. Stop for the day after a twenty-five dollar loss.', 'You turn on two-factor authentication everywhere, and your research tool gets a read-only key, stored in its settings, with a reminder to rotate it in ninety days. The worst case is capped at five hundred dollars, and no secret ever touched a chat window.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'lock', h: 'One key everywhere', p: 'Even for tools that only read.', col: DN, at: 1 },
        { icon: 'cash', h: 'Funding too much', p: 'Money you cannot afford to lose.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Pasting statements', p: 'With account numbers, for "analysis".', col: DN, at: 3 },
        { icon: 'globe', h: 'A rude scraper', p: 'Ignoring terms and rate limits.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using one powerful API key everywhere, including tools that only need to read.', 'Funding the agent\'s account with money you cannot afford to lose.', 'Pasting full broker statements with account numbers into a chat, for analysis.', 'And building a scraper that ignores a site\'s terms, or hammers it past its rate limit.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TAKE THE <span style="color:var(--gold)">KEYS</span> BACK',
      items: [{ icon: 'eye', h: 'Least privilege: read-only where possible', col: INFO },
        { icon: 'bank', h: 'Separate account, small budget, approvals on, one-tap disconnect', col: GOLD },
        { icon: 'lock', h: 'Never paste secrets or account numbers into AI chats', col: DN },
        { icon: 'scale', h: 'The law applies to bots: no inside information, no manipulation', col: UP }],
      beats: ['So, remember. Least privilege: read-only where possible, trading keys only where needed.', 'A separate account, a small budget, approvals on, and a one-tap disconnect.', 'Never paste secrets or account numbers into AI chats.', 'And the law applies to bots: no inside information, and no manipulation.'] },
  ],
});
