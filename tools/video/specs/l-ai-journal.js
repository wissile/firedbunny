// AI as your trading coach (Trading with AI · lesson 11). Restates the lesson. Example: 30 trades. Checked: plan-following
// +14.6R, plan-breaking −11.9R (0 of 10); 14.6 − 11.9 = +2.7R; first 15 minutes 1 of 7, −5.2R; size up after a loss 0 of 4, −5.4R.
VIDEO({
  id: 'l-ai-journal', label: 'Trading with AI · Lesson 11', url: 'firedbunny.com/lessons/ai-as-your-trading-coach',
  endLine: 'Copy the coaching prompt from the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Trading with AI · lesson 11', title: ['AI AS YOUR ', 'TRADING COACH'], size: 180,
      sub: 'Clean rows in, <span style="color:var(--gold)">grouped counts</span> out',
      beats: ['Your journal already knows your edge, and your leaks.', 'AI finds them in seconds, if you give it clean rows and ask for counts.'] },

    { id: 'rows', lsize: 37, chap: 'Clean data', type: 'formula', kick: 'Export clean data · one row per trade', label: 'The columns',
      formula: 'DATE · TIME · SETUP · R · PLAN?', fsize: 104,
      lines: [{ html: 'Plus ticker, side, entry, stop, exit and shares', at: [0, 3.4] }, { html: 'Leave out names, account numbers and anything private', at: [1, .3] }, { html: 'Ask for <b style="color:var(--gold)">count, win rate and total R</b> per group: counts you can check', at: [1, 3] }],
      beats: ['Most traders keep a journal and never look at it again. Export one row per trade: date, time, ticker, setup, side, entry, stop, exit, shares, R, and whether you followed your plan.', 'Leave out names, account numbers and anything private. Then ask the AI to group trades, and show the count, win rate and total R for each group. Counts let you check its work. If it can run code, ask it to use code for the math.'] },

    { id: 'hunt', chap: 'Patterns worth hunting', type: 'timeline', kick: 'Patterns worth hunting',
      steps: [{ n: '01', h: 'Time of day', p: 'The first minutes after the open.', col: DN, at: [0, .3] },
        { n: '02', h: 'Setup', p: 'One or two usually carry the account.', col: GOLD, at: [0, 2.6] },
        { n: '03', h: 'Rule breaks', p: 'Plan vs no plan.', col: DN, at: [0, 5] },
        { n: '04', h: 'Revenge sizing', p: 'Bigger size after a loss.', col: DN, at: [1, .3] },
        { n: '05', h: 'Holding time', p: 'Winners cut early, losers run.', col: INFO, at: [1, 2.4] }],
      beats: ['Patterns worth hunting: time of day, since many traders lose in the first minutes after the open. Setup, because one or two setups usually carry the whole account. And rule breaks: compare trades that followed the plan with the ones that did not.', 'Revenge sizing: bigger size right after a loss. And holding time: cutting winners early, while letting losers run. Ten trades in a group is a hint, not proof. Treat a pattern as real when it holds across thirty to fifty trades.'] },

    { id: 'leak', chap: 'Example', type: 'bars', kick: 'Example · finding the leak in 30 trades · total R by group', max: 20, fmt: (v) => v.toFixed(1) + 'R',
      items: [{ label: 'Followed the plan', sub: '', v: 14.6, col: UP, at: [0, .4], fmt: (v) => '+' + v.toFixed(1) + 'R' }, { label: 'Broke the plan', sub: '0 wins of 10', v: 11.9, col: DN, at: [0, 3.4], fmt: (v) => '−' + v.toFixed(1) + 'R' }, { label: 'First 15 minutes', sub: '1 win of 7', v: 5.2, col: FLAME, at: [1, .3], fmt: (v) => '−' + v.toFixed(1) + 'R' }, { label: 'Size up after a loss', sub: '0 wins of 4', v: 5.4, col: '#a8505a', at: [1, 2.6], fmt: (v) => '−' + v.toFixed(1) + 'R' }],
      notes: [{ html: 'Total for the period: <b style="color:var(--gold)">+2.7R</b>. The leaks gave much of it back.', at: [2, .3], top: 250 }],
      beats: ['You export thirty trades, and paste them with the prompt. Trades that followed the plan made plus fourteen point six R. Trades that broke it: zero wins out of ten, for minus eleven point nine.', 'The first fifteen minutes after the open: one win out of seven, for minus five point two R. And bigger size right after a loss: zero out of four, for minus five point four.', 'The total for the period is plus two point seven R. So you add two rules: no entries before nine forty-five, and size never goes up after a loss.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'user', h: '"How am I doing?"', p: 'Ask for grouped counts instead.', col: DN, at: 1 },
        { icon: 'percent', h: 'Five or six trades', p: 'Too few for a big conclusion.', col: DN, at: 2 },
        { icon: 'lock', h: 'Broker statements', p: 'Paste a clean journal instead.', col: DN, at: 3 },
        { icon: 'sliders', h: 'Many rule changes', p: 'Then you can\'t tell which helped.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Asking "how am I doing?", instead of asking for grouped counts you can verify.', 'Drawing a big conclusion from five or six trades.', 'Pasting account numbers or full broker statements, instead of a clean journal.', 'And changing several rules at once, so you cannot tell which one helped.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'COUNTS, <span style="color:var(--gold)">NOT OPINIONS</span>',
      items: [{ icon: 'layers', h: 'Clean rows in, grouped counts out', col: GOLD },
        { icon: 'clock', h: 'Check time of day, setup, rule breaks and sizing after losses', col: INFO },
        { icon: 'percent', h: 'You need 30 to 50 trades before trusting a pattern', col: DN },
        { icon: 'sliders', h: 'Change one rule at a time, and keep journaling', col: UP }],
      beats: ['So, remember. Clean rows in, grouped counts out.', 'Check time of day, setup, rule breaks, and sizing after losses.', 'You need thirty to fifty trades before trusting a pattern.', 'And change one rule at a time, and keep journaling.'] },
  ],
});
