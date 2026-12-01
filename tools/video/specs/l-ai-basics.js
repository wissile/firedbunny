// What AI can and can't do (Trading with AI · lesson 1). Restates the lesson. Example: DEMO levels PDH $52.10, PMH $51.40,
// PML $50.60; $10,000 account, 1% risk. Checked: 10,000 × 1% = 100; 51.50 − 51.10 = 0.40; 100 ÷ 0.40 = 250.
VIDEO({
  id: 'l-ai-basics', label: 'Trading with AI · Lesson 1', url: 'firedbunny.com/lessons/what-ai-can-and-cant-do',
  endLine: 'Try the two prompts yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 1', title: ['WHAT AI CAN ', 'AND CAN\'T DO'], size: 170,
      sub: 'A fast, tireless assistant.<br>Not a <span style="color:var(--gold)">crystal ball</span>.',
      beats: ['AI is a fast, tireless assistant for reading, writing and coding.', 'It cannot see the future, and it can be confidently wrong.'] },

    { id: 'llm', chap: 'Two kinds of AI', type: 'versus', kick: 'Most of the AI traders use today is a large language model (LLM)',
      left: { h: 'Quant models', icon: 'building', col: INFO, at: 1, items: ['Statistical and machine-learning systems', 'Trained on price data, for decades', 'Clean data, fast execution, strict tests'] },
      right: { h: 'A chat assistant', icon: 'robot', col: GOLD, at: 2, items: ['Learned from huge amounts of text', 'Great at reading, explaining, writing code', '"Will it go up?" gets a guess'] },
      beats: ['Most of the AI traders use today is a large language model, or LLM, such as Claude or ChatGPT. It is very good at reading, summarizing, explaining and writing, including code. But it has never seen tomorrow\'s prices.', 'Funds have used quantitative models for decades: statistical and machine-learning systems trained on price data, run by teams with clean data, fast execution and strict testing.', 'A chat assistant is a different tool. Ask it "will this stock go up?", and you get a guess, written in the voice of an analyst.'] },

    { id: 'shines', chap: 'Where it shines, where it fails', type: 'versus', kick: 'Let AI read, organize, explain and code',
      left: { h: 'Where it shines', icon: 'check', col: UP, at: 0, items: ['Reading 10-Qs, transcripts, releases', 'Explaining, and quizzing you', 'Code: Pine Script, Python, formulas', 'Checklists and journal reviews'] },
      right: { h: 'Where it fails', icon: 'warn', col: DN, at: 1, items: ['Prices and news it cannot see', 'Math in its head', 'Confident errors: hallucinations', 'Your situation, unless you tell it'] },
      beats: ['Where AI shines: reading long documents like 10-Qs and earnings call transcripts, explaining concepts like a patient tutor, writing code, and turning your rules into checklists.', 'Where it fails: prices and news it cannot see, because without a live data tool its knowledge stops at a training cutoff.', 'Math in its head. Confident errors: it can invent a number, a date or a quote and sound certain. That is called a hallucination. And your situation, which it knows only if you tell it.'] },

    { id: 'agents', chap: 'Agents and MCP', type: 'formula', kick: 'Tools make AI more useful, and raise the stakes', label: 'An AI agent',
      formula: 'AGENT = MODEL + TOOLS', fsize: 130,
      lines: [{ html: '<b>MCP</b>: the open standard that connects assistants to tools', at: [0, 3.4] }, { html: 'Robinhood (beta, May 2026): trades only a <b style="color:var(--gold)">separate account</b>', at: [1, .3] }],
      beats: ['An AI agent is a model that can use tools, such as fetching a quote, or placing an order. The Model Context Protocol, MCP, is the open standard that connects assistants to those tools.', 'Since May 2026, Robinhood has offered, in beta, an official MCP server that lets an agent trade inside a separate account you fund. That is why the automation lesson starts with limits.'] },

    { id: 'ask', chap: 'Example', type: 'versus', kick: 'Example · the same question, asked two ways · DEMO is a made-up stock',
      left: { h: '"Will DEMO go up tomorrow?"', icon: 'x', col: DN, at: 0, items: ['A confident paragraph on momentum', 'No data behind it', 'A guess in nice clothes'] },
      right: { h: '"Write my if-then plan"', icon: 'check', col: UP, at: 1, items: ['PDH $52.10 · PMH $51.40 · PML $50.60', '$10,000 account, 1% risk', 'Entry, stop and size per scenario'] },
      beats: ['You ask: will DEMO go up tomorrow? The AI replies with a confident paragraph about momentum and sentiment. But the model cannot see tomorrow, so it is a guess in nice clothes.', 'Instead, you give it DEMO\'s levels, your account size and your one percent risk, and ask it to write your if-then plan. Now it does what it is good at: a table with an entry, a stop and a size for each scenario, built only from your numbers.'] },

    { id: 'check', chap: 'Example', type: 'formula', kick: 'Then you check the math', label: 'Entry $51.50, stop $51.10: 40¢ a share',
      formula: '$100 ÷ 40¢ = 250 SHARES', fsize: 120,
      lines: [{ html: '$10,000 × 1% = <b style="color:var(--gold)">$100</b> of risk', at: [0, .3] }, { html: 'Same tool: a plan you can check, instead of a guess', at: [1, .3] }],
      beats: ['You check the math. Ten thousand times one percent is a hundred dollars of risk. Entry fifty-one fifty, stop fifty-one ten: forty cents a share, so two hundred fifty shares.', 'Same tool, very different value. The second answer is a plan you can check. The first was a guess.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'eye', h: 'Asking for predictions', p: 'The answer sounds smarter than it is.', col: DN, at: 1 },
        { icon: 'clock', h: 'Assuming it knows today', p: 'Not without a data tool.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Trusting its numbers', p: 'Check the source and the math.', col: DN, at: 3 },
        { icon: 'user', h: 'Chat answers as advice', p: 'It only knows what you told it.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Asking AI to predict prices or pick winners. It will answer, and the answer will sound smarter than it is.', 'Assuming it knows today\'s news or prices, when no data tool is connected.', 'Trusting numbers it produced, without checking the source or the math.', 'And treating a chat answer as advice that fits your situation. It only knows what you told it.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'KEEP <span style="color:var(--gold)">THE CLICK</span>',
      items: [{ icon: 'book', h: 'LLMs read, summarize, explain and write code very well', col: UP },
        { icon: 'warn', h: 'They cannot predict prices, and can be confidently wrong', col: DN },
        { icon: 'sliders', h: 'Give them your data and rules. Ask them to organize, not forecast.', col: GOLD },
        { icon: 'plug', h: 'Agents use tools through MCP: limits and approvals are essential', col: INFO }],
      beats: ['So, remember. LLMs read, summarize, explain and write code very well.', 'They cannot predict prices, and can be confidently wrong.', 'Give them your data and rules, and ask them to organize, not to forecast.', 'And agents use tools through MCP, which makes limits and approvals essential. Keep the decision, the risk and the final click with you.'] },
  ],
});
