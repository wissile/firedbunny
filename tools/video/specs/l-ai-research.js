// AI as your research assistant (Trading with AI · lesson 2). Restates the lesson. Example: DEMO revenue $412M vs $349M,
// EPS $0.42, gross margin 46.1% vs 44.0%, guidance $1.58–1.62B unchanged. Checked: 412 ÷ 349 = 1.18 (+18%).
VIDEO({
  id: 'l-ai-research', label: 'Trading with AI · Lesson 2', url: 'firedbunny.com/lessons/ai-as-your-research-assistant',
  endLine: 'Copy the prompt template from the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 2', title: ['AI AS YOUR ', 'RESEARCH ASSISTANT'], size: 150,
      sub: 'Vague prompts get vague answers',
      beats: ['A strong prompt gives AI a role, your data, one clear task, a format and honesty rules.', 'Vague prompts get vague answers.'] },

    { id: 'six', chap: 'Six parts of a prompt', type: 'timeline', kick: 'Think of AI as a fast junior analyst who knows nothing about your day', head: 'SIX PARTS OF <span style="color:var(--gold)">A STRONG PROMPT</span>',
      steps: [{ n: '01', h: 'Role', p: 'A careful analyst, for a beginner.', col: INFO, at: [0, 4] },
        { n: '02', h: 'Context', p: 'How you trade.', col: INFO, at: [1, .3] },
        { n: '03', h: 'Data', p: 'What you paste. It matters most.', col: GOLD, at: [1, 2.6] },
        { n: '04', h: 'Task', p: 'One clear job.', col: UP, at: [2, .3] },
        { n: '05', h: 'Format', p: 'A table, 5 bullets, JSON.', col: UP, at: [2, 1.6] },
        { n: '06', h: 'Rules', p: '"Not stated." Quotes. No predictions.', col: DN, at: [2, 3.4] }],
      beats: ['Think of AI as a junior analyst who reads very fast, but knows nothing about your day until you tell it. A strong prompt has six parts. Role: who it should act as.', 'Context: how you trade, such as a two-minute chart, and one percent risk per trade. Data: the levels, filing text or headlines you paste in. This matters most.', 'Task: one clear job. Format: a table, five bullets, or JSON. And rules: if a number is not in the text, write "not stated". Quote the sentence you used. Do not predict prices.'] },

    { id: 'jobs', chap: 'Jobs it does well', type: 'cards', head: 'JOBS IT <span style="color:var(--gold)">DOES WELL</span>', perRow: 4, height: 400,
      cards: [{ icon: 'target', h: 'Premarket plan', p: 'Paste your levels and the news. Ask for if-then.', col: GOLD, at: [0, .3] },
        { icon: 'receipt', h: 'Earnings summary', p: 'The key numbers, each with its quote.', col: INFO, at: [0, 3] },
        { icon: 'scale', h: 'Comparing companies', p: 'Figures for two firms, side by side.', col: VIOLET, at: [0, 5.4] },
        { icon: 'check', h: 'Checklists', p: 'Your rules as yes-or-no questions.', col: UP, at: [1, .3] }],
      beats: ['Jobs it does well: a premarket plan from your four levels and the news. An earnings summary, with the key numbers and a quote for each. A side-by-side table of two companies.', 'It can teach a concept with a numeric example, and quiz you. And it can turn your rules into yes-or-no questions you tick before every trade.'] },

    { id: 'clean', chap: 'Keep chats clean', type: 'cards', head: 'KEEP CHATS <span style="color:var(--gold)">CLEAN</span>',
      cards: [{ icon: 'layers', h: 'A new chat each time', p: 'For each ticker, or each day.', col: INFO, at: [0, .3] },
        { icon: 'book', h: 'Paste the real text', p: 'Or connect a filings tool. Not its memory.', col: GOLD, at: [0, 3.4] },
        { icon: 'plug', h: 'Tools still need checks', p: 'You choose what it reads, and check its work.', col: UP, at: [1, .3] }],
      beats: ['Start a new conversation for each ticker, or each day, so old details do not leak into new answers. For filings, paste the actual text, or connect a filings tool. Do not rely on what the model remembers.', 'When the AI is connected to tools, it can fetch data itself. You still choose what it looks at, and you still check its work before it touches your plan.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · an earnings summary in two minutes · DEMO is a made-up company',
      steps: [{ n: 'PASTE', h: 'The press release', p: 'Into a new chat.', col: INFO, at: [0, .3] },
        { n: 'PROMPT', h: 'Four numbers', p: 'Quote each one. "Not stated" if missing.', col: GOLD, at: [0, 3] },
        { n: 'TABLE', h: 'Revenue $412M vs $349M', p: 'EPS 42¢ · margin 46.1% vs 44.0% · guide unchanged.', col: UP, at: [1, .3] }],
      beats: ['DEMO reports after the close. You paste the press release into a new chat, and ask for revenue, EPS, margin and guidance versus last year, with a quote for each number, and "not stated" if missing.', 'The table comes back: revenue four hundred twelve million versus three forty-nine, EPS forty-two cents, gross margin forty-six point one percent versus forty-four, and guidance of one point five eight to one point six two billion, unchanged.'] },

    { id: 'spot', lsize: 34, chap: 'Example', type: 'formula', kick: 'Spot-check two numbers against the quoted sentences', label: 'Revenue growth',
      formula: '$412M ÷ $349M = 1.18', fsize: 130,
      lines: [{ html: '+18%, as the table said', at: [0, 3] }, { html: 'Guidance unchanged: watch the reaction at <b style="color:var(--gold)">PMH</b>, don\'t guess the direction', at: [1, .3] }],
      beats: ['You spot-check two numbers against the quoted sentences. Both match, and four twelve divided by three forty-nine is one point one eight, so plus eighteen percent is right.', 'You add one line to tomorrow\'s plan: guidance is unchanged, so watch how price reacts at PMH, instead of guessing the direction. Ten minutes of reading, done in two.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'search', h: 'One vague line', p: '"What do you think of DEMO?"', col: DN, at: 1 },
        { icon: 'book', h: 'Not pasting the data', p: 'It fills gaps, or invents figures.', col: DN, at: 2 },
        { icon: 'layers', h: 'One long chat', p: 'Old details leak into new answers.', col: DN, at: 3 },
        { icon: 'flag', h: 'No honesty rules', p: 'Without "not stated", it fills blanks.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Writing one vague line, like "what do you think of DEMO?", and getting a vague, generic answer.', 'Not pasting the data, so the model fills gaps from memory, or invents figures.', 'Mixing many tickers and days in one long chat, so old details leak into new answers.', 'And skipping the honesty rules. Without "write not stated", models tend to fill blanks.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'YOUR DATA, <span style="color:var(--gold)">YOUR CALL</span>',
      items: [{ icon: 'layers', h: 'Role, context, data, task, format, rules: all six', col: INFO },
        { icon: 'book', h: 'Your pasted data is the most important part', col: GOLD },
        { icon: 'search', h: 'Ask for quotes, so you can verify each number', col: UP },
        { icon: 'user', h: 'Let AI organize information. Make the decision yourself.', col: VIOLET }],
      beats: ['So, remember. Role, context, data, task, format and rules: include all six.', 'Your pasted data is the most important part of the prompt.', 'Ask for quotes, so you can verify each number.', 'And use AI to organize information, then make the decision yourself.'] },
  ],
});
