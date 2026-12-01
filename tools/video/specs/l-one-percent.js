// The 1% rule (Risk & Sizing · lesson 1). Example from the lesson: $15,000 account, 1% = $150; DEMO $42.00, stop $40.50 =
// $1.50 a share; $150 ÷ $1.50 = 100 shares = $4,200 position. Five straight losses at 1%: 15,000 × 0.99^5 = $14,265 (−4.9%);
// at 10%: 15,000 × 0.9^5 = $8,857 (−41%). Ten-loss table: 0.99^10 = 90.4%, 0.98^10 = 81.7%, 0.95^10 = 59.9%, 0.9^10 = 34.9%.
// Eight losses: 0.99^8 = 92.3% (about 8% down); 0.9^8 = 43% (more than half lost).
VIDEO({
  id: 'l-one-percent', label: 'Risk & Sizing · Lesson 1', url: 'firedbunny.com/lessons/1-percent-rule',
  endLine: 'Push the risk to 10% yourself in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Risk & Sizing · lesson 1', title: ['THE ', '1%', ' RULE'], size: 220,
      sub: 'Small bets keep you in the game<br>through <span style="color:var(--gold)">losing streaks</span>',
      beats: ['Risk about one percent of your account on each trade.', 'Then a losing streak hurts, but it never knocks you out.'] },

    { id: 'risk', chap: 'Risk, not size', type: 'formula', kick: 'Risk is what you lose if the stop is hit', label: '$10,000 account',
      formula: 'RISK ≠ POSITION SIZE', fsize: 130,
      lines: [{ html: '1% of $10,000 = <b style="color:var(--gold)">$100</b> you plan to lose, at most', at: [0, 3] }, { html: 'A <b>$4,000</b> position is fine, if the stop caps the loss at $100', at: [1, .3] }],
      beats: ['Risk is the money you lose if the trade hits your stop loss. It is not the size of the position. With a ten thousand dollar account, one percent risk means you plan to lose at most one hundred dollars on that trade.', 'So a trade can be a four thousand dollar position, as long as the stop caps the loss at one hundred.'] },

    { id: 'streak', chap: 'Losing streaks', type: 'line', kick: 'Ten losses in a row, each taken from what is left',
      x: [0, 10], y: [30, 100], xt: [0, 2, 4, 6, 8, 10], yt: [40, 60, 80, 100], yfmt: (v) => v + '%', xl: 'LOSSES IN A ROW →', yl: 'ACCOUNT LEFT',
      series: [{ f: (n) => 100 * Math.pow(.99, n), col: UP, at: [1, .3], dur: 2, label: (x, y) => '1% · ' + y.toFixed(1) + '%' },
        { f: (n) => 100 * Math.pow(.98, n), col: INFO, at: [1, 2], dur: 2, label: (x, y) => '2% · ' + y.toFixed(1) + '%' },
        { f: (n) => 100 * Math.pow(.95, n), col: GOLD, at: [1, 3.6], dur: 2, label: (x, y) => '5% · ' + y.toFixed(1) + '%' },
        { f: (n) => 100 * Math.pow(.9, n), col: DN, at: [1, 5.2], dur: 2, label: (x, y) => '10% · ' + y.toFixed(1) + '%' }],
      beats: ['Losing streaks are normal. Even a trader who wins half the time will see about eight losses in a row, somewhere in a few hundred trades.', 'At one percent risk, ten straight losses leave about ninety percent of the account. At two percent, about eighty-two. At five, about sixty. At ten percent risk, about thirty-five percent is left.', 'A ten percent drawdown is a bad month. A sixty-five percent drawdown needs a gain of almost one hundred ninety percent to recover.'] },

    { id: 'size', chap: 'Example', type: 'formula', kick: 'Example · sizing a $15,000 account · made-up prices', label: 'DEMO · buy $42.00 · stop $40.50 under support',
      formula: '$150 ÷ $1.50 = 100 SHARES', fsize: 116,
      lines: [{ html: '1% of $15,000 = <b style="color:var(--gold)">$150</b> risk', at: [0, .3] }, { html: '$42.00 − $40.50 = <b style="color:var(--gold)">$1.50</b> risk per share', at: [1, .3] }, { html: '100 × $42 = a <b>$4,200</b> position, risking only <b style="color:var(--gold)">$150</b>', at: [2, .3] }],
      beats: ['Here is an example. Your account is fifteen thousand dollars. At one percent risk, the most you plan to lose on one trade is one hundred fifty dollars.', 'You want to buy DEMO at forty-two dollars, with a stop at forty fifty, just under support. That is a dollar fifty of risk per share.', 'One fifty divided by a dollar fifty is one hundred shares: a four thousand two hundred dollar position. The position is far bigger than the risk, and that is fine.'] },

    { id: 'five', chap: 'Example', type: 'bars', kick: 'Then five trades in a row hit their stops', max: 16000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Start', sub: 'the account', v: 15000, col: '#3a4766', at: [0, .3] }, { label: '1% risk', sub: 'about −5%', v: 15000 * Math.pow(.99, 5), col: UP, at: [0, 3.4] }, { label: '10% risk', sub: 'about −41%', v: 15000 * Math.pow(.9, 5), col: DN, at: [1, .3] }],
      beats: ['Then five trades in a row hit their stops. Each loss is one percent of what is left, so the account ends near fourteen thousand two hundred sixty-five: down about five percent.', 'The same five losses at ten percent risk per trade would leave about eight thousand eight hundred fifty-seven: down about forty-one percent. Same streak, same trades.'] },

    { id: 'details', chap: 'Details', type: 'cards', head: 'KEEP IT <span style="color:var(--gold)">SMALL</span>', height: 360,
      cards: [{ icon: 'cal', h: '1% of today\'s balance', p: 'Recalculate as it changes. After losses, your 1% shrinks.', col: GOLD, at: [0, .3] },
        { icon: 'sliders', h: '0.5% while learning', p: 'Few experienced traders go above 2%.', col: INFO, at: [0, 4.6] },
        { icon: 'warn', h: 'Stops can slip', p: 'Fast markets and gaps can turn 1% into 1.5% or more.', col: DN, at: [1, .3] }],
      beats: ['Use the account\'s current value, not its starting value, and recalculate as it changes. After a losing run your one percent gets smaller, which slows the losses. Some traders use half a percent while learning, and few experienced traders go above two.', 'And a stop is not a guarantee. A stop order becomes a market order when its price is reached, and gaps can skip past it. So a planned one percent loss can sometimes be one and a half or more.', 'Small risk also keeps your head clear. When one trade can\'t hurt you much, you can follow your plan instead of panicking.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: 'Size vs risk', p: 'A $4,200 position can risk only $150.', col: DN, at: 1 },
        { icon: 'up', h: 'Winning it back faster', p: 'Raising risk after a loss deepens the hole.', col: DN, at: 2 },
        { icon: 'x', h: 'No stop', p: 'Then the real risk is unknown.', col: DN, at: 3 },
        { icon: 'target', h: '"Sure things"', p: 'Every trade gets the same risk.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Confusing position size with risk. A four thousand two hundred dollar position can risk only one fifty, when the stop is close.', 'Raising risk after a loss, to win it back faster. That is how a normal streak turns into a deep hole.', 'Trading without a stop, so the real risk on the trade is unknown.', 'And betting more on trades that feel like sure things. Every trade gets the same risk, because you cannot tell in advance which ones will work.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'SURVIVE <span style="color:var(--gold)">THE STREAK</span>',
      items: [{ icon: 'shield', h: 'Risk is what you lose if your stop is hit, not what you buy', col: GOLD },
        { icon: 'sliders', h: 'About 1% per trade, 2% at most, while learning', col: INFO },
        { icon: 'down', h: 'Losing streaks will happen. Size so you survive them.', p: 'The deeper the hole, the harder the climb back.', col: DN }],
      beats: ['So, remember. Risk is what you lose if your stop is hit, not what you buy.', 'Keep it around one percent per trade, and two percent at most, while learning.', 'Losing streaks will happen. Size so you survive them, because the deeper the hole, the harder the climb back.'] },
  ],
});
