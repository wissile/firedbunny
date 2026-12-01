// Win rate & reward (Risk & Sizing · lesson 3). Body: 0.4 × 2 − 0.6 × 1 = +0.2R. Deep: breakeven win rate 1 ÷ (1 + R): 50%,
// 40%, 33.3%, 25%; 0.8 × 1 − 0.2 × 5 = −0.2R. Example: 50 trades, 20 wins (40%), +2.5R average win, −1R average loss;
// 0.4 × 2.5 − 0.6 × 1 = +0.4R; breakeven 1 ÷ 3.5 = 28.6% (about 29%), 11 points below 40%; 100 trades × 0.4R = 40R = $4,000
// at $100 a trade. The "futures" chart is a seeded simulation of 40% wins at 2R, drawn as an illustration.
const rng = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
const PATHS = [3, 7, 11, 19, 23, 31, 37, 41].map((seed) => { const r = rng(seed * 7919); let v = 0; const p = [0]; for (let i = 0; i < 100; i++) { v += r() < .4 ? 2 : -1; p.push(v); } return p; });
const PCOL = [GOLD, INFO, UP, VIOLET, FLAME, '#7dd3fc', '#f0abfc', '#a3e635'];
VIDEO({
  id: 'l-risk-reward', label: 'Risk & Sizing · Lesson 3', url: 'firedbunny.com/lessons/win-rate-and-reward',
  endLine: 'Run your own futures in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Risk & Sizing · lesson 3', title: ['WIN RATE & ', 'REWARD'], size: 190,
      sub: 'How win rate and reward-to-risk<br>combine into an <span style="color:var(--gold)">edge</span>',
      beats: ['You can lose more often than you win, and still grow.', 'If your wins are bigger than your losses.'] },

    { id: 'r', chap: 'Counting in R', type: 'formula', kick: 'Traders measure results in R', label: 'R',
      formula: '1R = WHAT YOU RISKED', fsize: 130,
      lines: [{ html: 'A <b style="color:var(--up)">+2R</b> win made twice what you risked', at: [0, 3] }, { html: 'A full loss is <b style="color:var(--down)">−1R</b>', at: [0, 5] }],
      beats: ['Traders measure results in R, where one R is the amount you risked on a trade. A two R win made twice what you risked. A full loss is minus one R.'] },

    { id: 'exp', chap: 'Expectancy', type: 'formula', kick: 'The average R per trade', label: 'Expectancy',
      formula: 'WIN % × AVG WIN − LOSS % × AVG LOSS', fsize: 84,
      lines: [{ html: '40% wins, 2R targets: 0.4 × 2 − 0.6 × 1 = <b style="color:var(--up)">+0.2R</b> per trade', at: [1, .3] }],
      beats: ['Your expectancy is the average R per trade: the win rate times the average win, minus the loss rate times the average loss.', 'At forty percent wins and two R targets, that is point four times two, minus point six times one: plus point two R per trade.'] },

    { id: 'breakeven', chap: 'The breakeven line', type: 'line', kick: 'Breakeven win rate = 1 ÷ (1 + reward:risk)',
      x: [.5, 4], y: [0, 70], xt: [1, 1.5, 2, 3, 4], yt: [0, 20, 40, 60], xfmt: (v) => v + ' : 1', yfmt: (v) => v + '%', xl: 'AVERAGE WIN : AVERAGE LOSS →', yl: 'WIN RATE NEEDED',
      series: [{ f: (R) => 100 / (1 + R), col: GOLD, at: [0, .3], dur: 3 }],
      marks: [{ x: 1, label: '1 : 1 → 50%', col: GOLD, at: [0, 2], dy: -46 }, { x: 1.5, label: '40%', col: GOLD, at: [0, 3], dy: -46 }, { x: 2, label: '2 : 1 → 33%', col: GOLD, at: [0, 4], dy: -46 }, { x: 3, label: '3 : 1 → 25%', col: GOLD, at: [0, 5], dy: -46 }],
      msg: { html: '<span style="color:var(--up)">ABOVE THE LINE: AN EDGE</span>', at: [1, .3], x: 980, y: 300, size: 54 },
      beats: ['If every win is R times the size of every loss, you break even before costs at a win rate of one, divided by one plus R. At one to one, that is fifty percent. At two to one, thirty-three. At three to one, twenty-five.', 'Above the line, the strategy has a positive expectancy. Below it, it loses money, however good it feels.'] },

    { id: 'high', chap: 'High win rates', type: 'formula', kick: 'Why a high win rate can still lose', label: 'Wins 80% · losers are 5× the winners',
      formula: '0.8 × 1 − 0.2 × 5 = −0.2R', fsize: 120,
      lines: [{ html: 'Many small wins, and a rare large loss', at: [0, 3.4] }, { html: 'Measure both numbers, not just the win rate', at: [1, .3] }],
      beats: ['A strategy that wins eighty percent of the time, but loses five times as much on its losers as it makes on its winners, has an expectancy of minus point two R per trade. Selling options and taking quick small profits often looks like this.', 'So measure both numbers, not just the win rate.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · is this strategy worth trading? · fifty example trades', label: 'From a trading journal',
      formula: '0.40 × 2.5 − 0.60 × 1 = +0.4R', fsize: 110,
      lines: [{ html: '20 wins, 30 losses → <b style="color:var(--gold)">40%</b> · wins +2.5R, losses −1R', at: [0, .3] }, { html: 'Breakeven at 2.5 : 1 = 1 ÷ 3.5 ≈ <b style="color:var(--gold)">29%</b> · 11 points above it', at: [2, .3] }],
      big: { html: '100 TRADES × $100 RISK ≈ +$4,000', col: UP, at: [3, .3] }, bsize: 80,
      beats: ['Here is an example. Your journal shows fifty trades: twenty winners and thirty losers. The win rate is forty percent. Winners average plus two and a half R. Losers average minus one R, because you always respect the stop.', 'Your expectancy is point four times two point five, minus point six: plus point four R per trade.', 'The breakeven win rate at two and a half to one is one divided by three and a half: about twenty-nine percent. You are about eleven points above it.', 'Risking one hundred dollars per trade, one hundred more trades like these would make about forty R, roughly four thousand dollars, with losing streaks along the way.'] },

    { id: 'futures', chap: 'Possible futures', type: 'line', kick: 'Eight simulated futures with the same rules: 40% wins at 2R',
      x: [0, 100], y: [-20, 60], xt: [0, 25, 50, 75, 100], yt: [-20, 0, 20, 40, 60], yfmt: (v) => (v > 0 ? '+' : '') + v + 'R', xl: 'TRADES →', yl: 'RESULT',
      series: PATHS.map((p, i) => ({ f: (x) => p[Math.min(100, Math.floor(x))], col: PCOL[i], w: 3, at: [0, .3 + i * .5], dur: 5 })).concat([{ f: (x) => .2 * x, col: INK, w: 4, dash: true, at: [1, .3], dur: 2, label: () => 'avg +0.2R' }]),
      beats: ['Each line is one possible future, with the same rules. Luck decides the order of wins and losses, so even a good system has ugly stretches.', 'On average these rules make point two R a trade. But the path there is bumpy, which is why risk per trade must stay small.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'percent', h: 'Win rate alone', p: 'A 70% win rate loses if the losers are much bigger.', col: DN, at: 1 },
        { icon: 'hourglass', h: 'Taking profits early', p: 'Out of fear, shrinking the average win.', col: DN, at: 2 },
        { icon: 'search', h: 'Ten trades', p: 'You need dozens before the numbers mean much.', col: DN, at: 3 },
        { icon: 'up', h: 'Raising risk', p: 'A real edge still has long losing streaks.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Judging a strategy by its win rate alone. A seventy percent win rate loses money if the losers are much bigger than the winners.', 'Taking profits early out of fear, so the average win shrinks below what the math needs.', 'Trusting expectancy from ten trades. You need dozens of trades before the numbers mean much.', 'And raising risk because the expectancy is positive. A real edge still has long losing streaks.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BOTH NUMBERS <span style="color:var(--gold)">MATTER</span>',
      items: [{ icon: 'scale', h: 'Expectancy = win % × average win − loss % × average loss', col: GOLD },
        { icon: 'target', h: 'Breakeven win rate = 1 ÷ (1 + reward:risk)', p: 'At 2 : 1 it is 33%.', col: INFO },
        { icon: 'warn', h: 'A positive edge still has losing streaks', p: 'Bigger risk per trade makes the bad futures much worse.', col: DN }],
      beats: ['So, remember. Expectancy is the win rate times the average win, minus the loss rate times the average loss.', 'The breakeven win rate is one divided by one plus the reward to risk. At two to one, it is thirty-three percent.', 'And a positive edge still has losing streaks. Bigger risk per trade makes the bad futures much worse.'] },
  ],
});
