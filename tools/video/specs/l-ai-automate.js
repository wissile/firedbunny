// Automate trades with Robinhood and MCP (Trading with AI · lesson 4). Restates the lesson (Robinhood Agentic Trading as the
// lesson describes it, October 2026). Example: $1,000 agentic account, 1% risk, 25% max position; DEMO buy $48.20, stop $47.70.
// Checked: 1,000 × 1% = 10; 48.20 − 47.70 = 0.50; 10 ÷ 0.50 = 20; 20 × 48.20 = 964 (96%); 25% = 250 → 5 shares = 241;
// 5 × 0.50 = 2.50 = 0.25% of 1,000.
VIDEO({
  id: 'l-ai-automate', label: 'Trading with AI · Lesson 4', url: 'firedbunny.com/lessons/automate-trades-with-robinhood-and-mcp',
  endLine: 'Follow the setup, step by step, in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 4', title: ['AUTOMATE TRADES ', 'WITH ROBINHOOD AND MCP'], size: 120,
      sub: 'A small separate account, exact written rules,<br>and a <span style="color:var(--gold)">review step</span>',
      beats: ['Give an AI agent a small, separate account, exact written rules,', 'and a review step, before it ever trades real money.'] },

    { id: 'pieces', chap: 'How the pieces fit', type: 'timeline', kick: 'MCP: an open standard that lets an AI assistant use outside tools',
      steps: [{ n: 'YOU', h: 'Rules and approvals', p: 'You write the rules, fund the account, approve trades.', col: GOLD, at: [0, 4] },
        { n: 'AI CLIENT', h: 'Picks a tool', p: 'Claude Desktop or Claude Code.', col: INFO, at: [1, .3] },
        { n: 'MCP SERVER', h: 'Robinhood\'s', p: 'You sign in there. The agent never sees your password.', col: INFO, at: [1, 2.4] },
        { n: 'AGENTIC ACCOUNT', h: 'A separate account', p: 'The only place the agent can trade.', col: UP, at: [2, .3] },
        { n: 'MARKET', h: 'Fills the order', p: 'Like any other.', col: MUT, at: [2, 2.6] }],
      beats: ['MCP, the Model Context Protocol, lets an AI assistant use outside tools. A broker\'s MCP server turns actions, like reading a quote or placing an order, into tools the AI can call. You write the rules, fund the account, and approve trades.', 'The AI client, like Claude Desktop or Claude Code, reads your request and decides which tool to call. Robinhood\'s MCP server receives the call. You signed in through Robinhood, so the agent never sees your password.', 'The agentic account is a separate account, and the agent can place trades only there. The market fills the order like any other.'] },

    { id: 'beta', chap: 'Agentic Trading', type: 'cards', head: 'ROBINHOOD AGENTIC TRADING · <span style="color:var(--gold)">BETA</span>',
      cards: [{ icon: 'cal', h: 'US-only beta', p: 'Launched May 27, 2026. Free for eligible customers.', col: INFO, at: [0, .3] },
        { icon: 'layers', h: 'Tools, as of October 2026', p: 'Account data, watchlists, market data, stocks, options, crypto.', col: GOLD, at: [0, 3.4] },
        { icon: 'eye', h: 'It can read everything', p: 'All your Robinhood accounts. It trades only in the agentic one.', col: DN, at: [1, .3] }],
      beats: ['Robinhood launched Agentic Trading as a US-only beta on May twenty-seventh, 2026. As of October 2026, its tools cover account and portfolio data, watchlists, market data, stocks, options and crypto. It is free for eligible customers.', 'The agent can read all your Robinhood accounts, including positions, balances, order history and account numbers. But it can trade only in the agentic account.'] },

    { id: 'steps1', chap: 'Setting it up', type: 'timeline', kick: 'Setting it up · steps 1 to 4',
      steps: [{ n: '01', h: 'Paper first', p: 'Alpaca\'s MCP server uses paper trading by default.', col: INFO, at: [0, .3] },
        { n: '02', h: 'Connect', p: 'The official server only, agent.robinhood.com.', col: GOLD, at: [1, .3] },
        { n: '03', h: 'Fund at pilot size', p: 'An amount you could lose without it hurting.', col: UP, at: [2, .3] },
        { n: '04', h: 'Review every trade', p: 'Keep it on. Without it, it trades unconfirmed.', col: DN, at: [3, .3] }],
      beats: ['First, practise on paper. Alpaca\'s official MCP server uses paper trading by default. Keep its API keys in your client\'s settings, never in the chat, and run your rules on fake money for a few weeks.', 'Then connect Robinhood\'s official server, agent dot robinhood dot com, in Claude Desktop or Claude Code. Skip community tools that ask for your Robinhood username and password.', 'Open the separate agentic account, and fund it at pilot size, an amount you could lose without it hurting, because that balance is the agent\'s real budget.', 'And keep review before every trade on. Robinhood has not published per-order or daily loss caps, so any limit beyond the account balance lives in your instructions, and an agent can misread instructions.'] },

    { id: 'steps2', chap: 'Setting it up', type: 'timeline', kick: 'Setting it up · steps 5 to 7',
      steps: [{ n: '05', h: 'Write your rules', p: 'Tickers, size, daily loss, order types, hours.', col: GOLD, at: [0, 0.3] },
        { n: '06', h: 'Dry run, then tiny', p: 'Read-only first. Then one small limit order.', col: INFO, at: [1, 0.3] },
        { n: '07', h: 'Monitor and journal', p: 'Kill switch: disconnect, cancel open orders.', col: DN, at: [2, 0.3] }],
      beats: ['Paste your standing rules at the start of every session, or save them in your project instructions.', 'Start read-only: ask for your positions, a quote, and what the agent would do under your rules, then check every number in the app. Next, place one tiny limit order with review on.', 'Copy each decision into your journal. Your kill switch is disconnecting the agent, then cancelling open orders in the app.', 'Robinhood warns that agents can make errors, that you are responsible for every trade, and that you can lose your entire deposit.'] },

    { id: 'size', chap: 'Example', type: 'formula', kick: 'Example · a first supervised trade · $1,000 agentic account', label: 'Buy DEMO at $48.20, stop $47.70 · 1% risk = $10',
      formula: '$10 ÷ 50¢ = 20 SHARES', fsize: 120,
      lines: [{ html: '20 × $48.20 = $964: <b style="color:var(--down)">96%</b> of the account', at: [1, .3] }, { html: 'Your 25% max-position rule caps it at <b style="color:var(--gold)">5 shares, $241</b>', at: [1, 3.4] }],
      beats: ['Here is an example. You move a thousand dollars into the agentic account. Your rules say one percent risk, and twenty-five percent max position. You ask the agent to buy DEMO on a pullback to forty-eight twenty, with a stop at forty-seven seventy.', 'The agent sizes it: ten dollars divided by fifty cents is twenty shares, worth nine sixty-four. That is ninety-six percent of the account, so your twenty-five percent rule caps it at five shares.'] },

    { id: 'worst', chap: 'Example', type: 'formula', kick: 'It shows you the limit buy and the stop, and waits. You check the quote and approve.', label: 'Worst case if the stop fills',
      formula: '5 × 50¢ = $2.50', fsize: 140,
      lines: [{ html: 'A quarter of 1% of the agentic account', at: [0, 4] }, { html: 'Filled · push notification · logged in your journal', at: [1, .3] }],
      beats: ['It shows you a limit buy for five shares, plus the stop, and waits. You check the quote in the app, and approve. Worst case, if the stop fills: five times fifty cents, two dollars fifty. A quarter of one percent of the account.', 'The order fills, Robinhood sends a push notification, and the agent writes the entry in your log.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'cash', h: 'Funding too much', p: 'The balance is the only hard limit.', col: DN, at: 1 },
        { icon: 'check', h: 'No review, too soon', p: 'Before a clean paper and supervised record.', col: DN, at: 2 },
        { icon: 'lock', h: 'Keys or logins in chat', p: 'Or unofficial tools that want them.', col: DN, at: 3 },
        { icon: 'robot', h: '"It will follow every rule"', p: 'Check its first trades.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Funding the agentic account with money you cannot afford to lose. The balance is the only hard limit the broker enforces.', 'Telling the agent to trade without asking, before it has a clean record in paper trading and supervised trades.', 'Pasting API keys, passwords or account numbers into a chat, or using unofficial tools that want your login.', 'And assuming the agent will follow every rule. Check its first trades against your rules and the app.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SMALL, SEPARATE, <span style="color:var(--gold)">SUPERVISED</span>',
      items: [{ icon: 'plug', h: 'MCP connects an AI client to a broker\'s tools', col: INFO },
        { icon: 'cash', h: 'It reads every account, trades only the agentic one: fund it at pilot size', col: GOLD },
        { icon: 'check', h: 'Review on, and exact rules: tickers, size, daily loss, hours', col: UP },
        { icon: 'x', h: 'Kill switch: disconnect the agent, cancel open orders', col: DN }],
      beats: ['So, remember. MCP connects an AI client to a broker\'s tools.', 'The agent can read all your Robinhood accounts, but trade only in the separate agentic account, so fund it at pilot size.', 'Keep review before trade on, and give exact rules: tickers, size, daily loss, order types and hours. Practise on paper first.', 'And your kill switch is disconnecting the agent, and cancelling open orders.'] },
  ],
});
