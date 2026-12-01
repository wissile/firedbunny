// Position sizing (Risk & Sizing · lesson 2). Example from the lesson: $25,000 × 1% = $250; buy DEMO $30.00 on a retest, stop
// $28.75 under the level = $1.25 a share; $250 ÷ $1.25 = 200 shares = $6,000 = 24% of the account; 1R $31.25, 2R $32.50,
// 3R $33.75; stopped out: 200 × $1.25 = $250. Body: $250 ÷ $1.50 = 166.7 → 166 shares. The bars scene is arithmetic on the
// same $250 budget: $0.50 → 500, $1.25 → 200, $2.50 → 100 shares. The level price on the chart is illustrative.
const PS = fromCloses([28.4, 28.7, 29.1, 28.9, 29.3, 29.45, 29.2, 29.4, 29.48, 29.9, 30.4, 30.8, 30.6, 30.35, 30.1, 30.0, 30.3], { open: 28.2, wick: .12, seed: 77 });
PS[2].h = 29.5; PS[5].h = 29.5; PS[8].h = 29.52; PS[14].l = 29.6; PS[15].l = 29.55; PS[15].c = 30.0;
VIDEO({
  id: 'l-position-size', label: 'Risk & Sizing · Lesson 2', url: 'firedbunny.com/lessons/position-sizing',
  endLine: 'Drag the stop yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Risk & Sizing · lesson 2', title: ['POSITION ', 'SIZING'], size: 200,
      sub: 'Turn your stop and your risk budget<br>into an <span style="color:var(--gold)">exact share count</span>',
      beats: ['Pick the stop first.', 'Then buy only as many shares as your risk budget allows.'] },

    { id: 'order', chap: 'Stop first', type: 'versus', kick: 'Two ways to choose a share count',
      left: { h: 'Beginners', icon: 'x', col: DN, at: 0, items: ['"I\'ll buy 100 shares"', 'Then put the stop wherever it feels OK', 'And hope'] },
      right: { h: 'Pros', icon: 'check', col: UP, at: 1, items: ['Decide where the idea is wrong: the stop', 'Then size the position from it', 'Being wrong costs a fixed amount'] },
      beats: ['Most beginners pick a share count first, I\'ll buy one hundred, and hope.', 'Pros work the other way. They decide where the trade is proven wrong, which is the stop. Then they size the position so being wrong costs a fixed amount.'] },

    { id: 'formula', chap: 'The formula', type: 'formula', kick: 'One line of math', label: 'Position size',
      formula: 'SHARES = RISK $ ÷ (ENTRY − STOP)', fsize: 96,
      lines: [{ html: '$250 of risk ÷ $1.50 stop distance = 166.7 → <b style="color:var(--gold)">166 shares</b>', at: [0, 3.4] }, { html: 'Round down, never up · for a short, risk = stop − entry', at: [1, .3] }],
      beats: ['The math is one line: shares equal the money you are willing to lose, divided by the distance from entry to stop. Two hundred fifty dollars of risk with a dollar fifty stop distance means one hundred sixty-six shares.', 'Round down, never up. And for a short trade, the risk per share is the stop minus the entry.'] },

    { id: 'tight', chap: 'Tight or wide', type: 'bars', kick: 'Same $250 budget, three stop distances', max: 520, fmt: (v) => Math.round(v) + ' shares',
      items: [{ label: 'Stop $0.50 away', sub: 'loss if hit: $250', v: 500, col: INFO, at: [0, .4] }, { label: 'Stop $1.25 away', sub: 'loss if hit: $250', v: 200, col: GOLD, at: [0, 2.2] }, { label: 'Stop $2.50 away', sub: 'loss if hit: $250', v: 100, col: VIOLET, at: [0, 4] }],
      beats: ['A tight stop gives you more shares, and a wide stop fewer. But the dollar loss stays the same.', 'So put the stop where the idea is wrong, like just under a support level, not at a random round number. Then let the size follow from it.'] },

    { id: 'example', chap: 'Example', type: 'chart', kick: 'Example · sizing a retest entry · $25,000 account, 1% risk', note: 'DEMO is a made-up stock. Hypothetical example, not a recommendation.',
      candles: PS, yr: [27.9, 34.2], ystep: .5, yfmt: (v) => '$' + v.toFixed(2), reveal: { at: [0, .2], dur: 4, from: 8 }, cw: 36, right: 1300, tradeW: 150,
      zones: [{ p0: 29.4, p1: 29.6, col: GOLD, op: .15, at: [0, 2] }],
      levels: [{ p: 29.5, label: 'THE LEVEL', col: GOLD, at: [0, 2], lx: 140, below: true }, { p: 31.25, label: '1R $31.25', col: UP, at: [3, .3], lx: 140 }, { p: 32.5, label: '2R $32.50', col: UP, at: [3, 1.6], lx: 140 }, { p: 33.75, label: '3R $33.75', col: UP, at: [3, 2.9], lx: 140 }],
      trade: { i: 15, entry: 30, stop: 28.75, target: 32.5, at: [1, .3], stopAt: [1, 2.6], targetAt: [3, 1.6], targetLabel: '2R ' },
      extra: (t, c) => { const k = pr(t, at(c, 2) + .2, .5); if (k <= 0) return ''; return `<g opacity="${k}" transform="translate(470,${270 + 12 * (1 - eo(k))})"><rect width="520" height="${t > at(c, 4) ? 150 : 100}" rx="18" fill="#161f31" stroke="${LINE}"/><text x="24" y="44" font-family="Mono" font-size="24" fill="${TXT}">$250 ÷ $1.25 = 200 shares</text><text x="24" y="84" font-family="Mono" font-size="22" fill="${MUT}">position $6,000 · 24% of the account</text>${t > at(c, 4) ? `<text x="24" y="128" font-family="Mono" font-size="22" fill="${DN}">stopped: 200 × $1.25 = −$250 (1%)</text>` : ''}</g>`; },
      beats: ['Here is an example. Your account is twenty-five thousand dollars, and you risk one percent: two hundred fifty dollars.', 'You plan to buy DEMO at thirty dollars, on a retest. The stop goes under the level, at twenty-eight seventy-five. So the risk per share is a dollar twenty-five.', 'Two hundred fifty divided by a dollar twenty-five is two hundred shares. The position is six thousand dollars, or twenty-four percent of the account.', 'Your targets: one R is thirty-one twenty-five, two R is thirty-two fifty, and three R is thirty-three seventy-five. That is the entry plus one, two or three times a dollar twenty-five.', 'If the stop is hit, you lose two hundred times a dollar twenty-five: two hundred fifty dollars, exactly one percent. A fast drop can fill a little lower, so a bit of slippage is normal.'] },

    { id: 'stop', chap: 'Placing the stop', type: 'cards', head: 'THE STOP <span style="color:var(--gold)">DECIDES EVERYTHING</span>',
      cards: [{ icon: 'target', h: 'Where the idea is wrong', p: 'Just past the support you bought at. Not a round number.', col: UP, at: [0, .3] },
        { icon: 'sliders', h: 'Never move it to fit a size', p: 'That is how a small loss becomes a large one.', col: DN, at: [0, 4.6] },
        { icon: 'receipt', h: 'Allow for costs', p: 'Spreads and slippage add to the loss. Some add a few cents.', col: INFO, at: [1, .3] }],
      beats: ['Put the stop where the trade idea is clearly wrong, such as just past the support level you bought at, not at a round number or a fixed percentage. Moving the stop to fit a size you want is the most common way a planned small loss becomes a large one.', 'Spreads, commissions and slippage add to the real loss. Some traders add a few cents to the risk per share to allow for this, which slightly reduces the share count.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'pie', h: 'Shares first', p: 'Then a stop wherever the loss feels small.', col: DN, at: 1 },
        { icon: 'bolt', h: 'A stop too tight', p: 'Normal wiggles hit it, and the position balloons.', col: DN, at: 2 },
        { icon: 'warn', h: 'Forgetting gaps', p: 'A gap through the stop can lose more than planned.', col: DN, at: 3 },
        { icon: 'cal', h: 'Last month\'s balance', p: 'Size from today\'s account value.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Choosing the number of shares first, then placing the stop wherever the loss feels small enough.', 'Setting the stop so tight that normal wiggles hit it. A tiny stop also inflates the share count, and the position.', 'Forgetting that a gap through the stop can lose more than planned. Keep any single position small enough to survive a gap.', 'And sizing from last month\'s balance, instead of today\'s account value after a losing stretch.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'STOP FIRST, <span style="color:var(--gold)">THEN SIZE</span>',
      items: [{ icon: 'target', h: 'Decide the stop before the entry', col: GOLD },
        { icon: 'sliders', h: 'Shares = risk in dollars ÷ (entry − stop)', p: 'A tighter stop means more shares with the same dollar risk.', col: INFO },
        { icon: 'warn', h: 'Position bigger than your account?', p: 'The stop is too tight, or the trade is too big.', col: DN }],
      beats: ['So, remember. Decide the stop before the entry.', 'Shares equal the risk in dollars, divided by the entry minus the stop. A tighter stop means more shares, with the same dollar risk.', 'And if the position is bigger than your account, the stop is too tight, or the trade is too big.'] },
  ],
});
