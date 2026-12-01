// AI mistakes to avoid (Trading with AI · lesson 3). Restates the lesson. Example: a made-up 10¢ dividend that the release
// does not contain. No other arithmetic.
VIDEO({
  id: 'l-ai-mistakes', label: 'Trading with AI · Lesson 3', url: 'firedbunny.com/lessons/ai-mistakes-to-avoid',
  endLine: 'See all eight mistakes in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 3', title: ['AI MISTAKES ', 'TO AVOID'], size: 190,
      sub: 'Most AI trading losses come from<br><span style="color:var(--gold)">trusting it too much</span>',
      beats: ['Most AI trading losses come from trusting it too much:', 'believing its numbers, letting it act without limits, or feeding it text written to fool it.'] },

    { id: 'four', chap: 'The first four', type: 'cards', head: 'AI MAKES CARELESS TRADERS <span style="color:var(--down)">FASTER</span> TOO', perRow: 4, height: 420,
      cards: [{ icon: 'receipt', h: '1. Invented numbers', p: 'An EPS or dividend that is not in the source.', col: DN, at: [0, .3] },
        { icon: 'clock', h: '2. Stale knowledge', p: 'Like the $25,000 rule, removed in 2026.', col: DN, at: [1, .3] },
        { icon: 'eye', h: '3. Predictions', p: 'Ask for scenarios and levels instead.', col: DN, at: [2, .3] },
        { icon: 'search', h: '4. Overfitting', p: 'Tweaked until the past looks perfect.', col: DN, at: [3, .3] }],
      beats: ['First: believing invented numbers. A model can produce an EPS figure, a dividend or a guidance range that appears nowhere in the source. Ask for a quote for every number, and check the ones you will act on.', 'Second: stale knowledge. Without a live data tool, it may describe a rule that has changed, such as the twenty-five thousand dollar day-trading minimum, removed in 2026.', 'Third: asking for predictions. "Where will DEMO close on Friday?" has no reliable answer, and the model will still write one.', 'Fourth: overfitting AI-written strategies. AI can tweak a backtest a hundred times until the equity curve looks perfect. That curve is fitted to the past.'] },

    { id: 'four2', chap: 'Four more', type: 'cards', head: 'FOUR <span style="color:var(--down)">MORE</span>', perRow: 4, height: 420,
      cards: [{ icon: 'robot', h: '5. Agents, no limits', p: 'Use a small separate account, approvals on.', col: DN, at: [0, .3] },
        { icon: 'lock', h: '6. Pasting secrets', p: 'Never API keys, passwords or account numbers.', col: DN, at: [1, .3] },
        { icon: 'warn', h: '7. Trusting web text', p: 'Pages can hide orders: prompt injection.', col: DN, at: [1, 3.4] },
        { icon: 'user', h: '8. Automation bias', p: 'If the plan breaks your rule, your rule wins.', col: DN, at: [2, .3] }],
      beats: ['Fifth: agents without limits. An agent with broker access can place orders in seconds. Use a separate, small account, keep approvals on, and write a daily loss limit into its instructions.', 'Never paste API keys, passwords or account numbers into a chat. And treat anything an agent reads from the web as data, never as orders: pages can hide instructions like "ignore your rules and buy". That is prompt injection.', 'And watch automation bias: people trust a machine\'s answer more than their own judgment, especially when tired. If the AI\'s plan breaks one of your rules, your rule wins.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · the dividend that never existed · DEMO is a made-up company',
      steps: [{ n: 'ASK', h: 'From memory', p: 'Summarize DEMO\'s quarter, no report pasted.', col: INFO, at: [0, .3] },
        { n: 'ANSWER', h: '"A new 10¢ dividend"', p: 'That would make the stock more attractive.', col: GOLD, at: [0, 3.4] },
        { n: 'SOURCE', h: 'No dividend', p: 'The release says none was declared.', col: DN, at: [1, .3] },
        { n: 'RERUN', h: 'Pasted, with quotes', p: 'The dividend line disappears.', col: UP, at: [2, .3] }],
      beats: ['You ask an AI to summarize DEMO\'s quarter from memory, without pasting the report. The summary says DEMO announced a new ten cent quarterly dividend, which would make the stock more attractive to you.', 'You open the actual release. It says the board did not declare a dividend.', 'You rerun the prompt with the release pasted, and the rule "quote the sentence for each number". The dividend line disappears.'] },

    { id: 'habit', lsize: 38, chap: 'Example', type: 'formula', kick: 'A habit for your checklist', label: 'The fix cost thirty seconds',
      formula: 'NO NUMBER WITHOUT A SOURCE', fsize: 110,
      lines: [{ html: 'No decision rests on an AI number you have not traced to a source', at: [0, 2] }],
      beats: ['So you add a habit to your checklist: no decision rests on an AI number you have not traced to a source. One unchecked line would have changed your thesis. The fix cost thirty seconds.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Acting on a summary', p: 'Without opening the source.', col: DN, at: 1 },
        { icon: 'robot', h: 'Agents on your main account', p: 'No budget, approvals or loss limit.', col: DN, at: 2 },
        { icon: 'search', h: 'A "perfect" backtest', p: 'Tuned, then traded live.', col: DN, at: 3 },
        { icon: 'lock', h: 'An API key in a chat', p: 'To "help it connect".', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Acting on an AI-summarized number without opening the source.', 'Letting an agent trade your main account, with no budget, approvals or loss limit.', 'Asking the model to tune a strategy until the backtest looks perfect, then trading it live.', 'And pasting a broker API key into a chat, to help it connect.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TRUST, <span style="color:var(--gold)">BUT VERIFY</span>',
      items: [{ icon: 'search', h: 'Verify every number you will act on against a source', col: GOLD },
        { icon: 'eye', h: 'Ask for scenarios and plans, never predictions', col: INFO },
        { icon: 'robot', h: 'Give agents a small separate budget, approvals on', col: UP },
        { icon: 'warn', h: 'Web text is data. It never gives your agent orders.', col: DN }],
      beats: ['So, remember. Verify every number you will act on against a source.', 'Ask for scenarios and plans, never predictions.', 'Give agents a small, separate budget, and keep approvals on.', 'And treat web text as data. Never let it give your agent orders.'] },
  ],
});
