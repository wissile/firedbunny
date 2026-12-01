// Fear, greed and tilt (Execution & Habits · lesson 4). Restates the lesson. The cycle curve is a sketch, not data.
// Example: $10,000 account, $100 risk a trade, daily limit 3% = $300. Checked: −100 − 200 = −300 (100% of the limit);
// − 350 = −650; 650 ÷ 100 = 6.5 normal losses; the limit = 3.
const CYC = [[0, 30], [38, 90], [78, 15], [100, 40]];
const cyc = (x) => { for (let i = 1; i < CYC.length; i++) { const [a, ya] = CYC[i - 1], [b, yb] = CYC[i]; if (x <= b) { const u = (x - a) / (b - a); return ya + (yb - ya) * (1 - Math.cos(Math.PI * u)) / 2; } } return 40; };
const neg = (v) => '−$' + Math.round(v);
VIDEO({
  id: 'l-emotions', label: 'Execution & Habits · Lesson 4', url: 'firedbunny.com/lessons/fear-greed-and-tilt',
  endLine: 'Set your own tilt rules in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Execution & Habits · lesson 4', title: ['FEAR, GREED ', 'AND TILT'], size: 200,
      sub: 'Crowds swing from euphoria to panic.<br>So can you, <span style="color:var(--gold)">inside a single day</span>.',
      beats: ['Crowds swing from euphoria to panic, and back. And so can you, inside a single day.', 'Spot the swing early, and let rules decide.'] },

    { id: 'cycle', chap: 'The emotion cycle', type: 'line', kick: 'How the crowd feels as a big trend rises and falls', note: 'A sketch, not data',
      x: [0, 100], y: [0, 100], xt: [], yt: [],
      series: [{ f: cyc, col: GOLD, at: [0, .3], dur: 9, w: 7 }],
      marks: [{ x: 12, label: 'optimism', col: UP, at: [0, 1.4], dy: -50, dx: -60 },
        { x: 26, label: 'thrill', col: UP, at: [0, 3.4], dy: -50, dx: -50 },
        { x: 38, label: 'EUPHORIA', col: GOLD, at: [1, .3], dy: -50 },
        { x: 52, label: 'denial', col: FLAME, at: [2, .3], dy: -50, dx: 70 },
        { x: 64, label: 'panic', col: DN, at: [2, 2.4], dy: -50, dx: 60 },
        { x: 78, label: 'DESPAIR', col: DN, at: [3, .3], dy: 40 },
        { x: 92, label: 'hope', col: INFO, at: [3, 3.4], dy: -50, dx: -40 }],
      beats: ['Prices swing further than the businesses behind them, because people trade them, and people move in herds. On the way up: optimism, then excitement, then thrill. Each gain makes people more sure of themselves.', 'At the top: euphoria. Everyone you know is buying. Risk is highest here, because few buyers are left.', 'On the way down: anxiety, denial, fear and panic. People hold too long, then sell all at once.', 'At the bottom: capitulation and despair, then hope and relief. Once most people have given up, sellers run out, and price can turn. If you feel like a genius and want to go all in, treat that feeling as a warning sign.'] },

    { id: 'tilt', chap: 'Tilt', type: 'cards', head: 'TILT SIGNS · TWO OR MORE: <span style="color:var(--down)">STOP</span>', perRow: 4, height: 360,
      cards: [{ icon: 'down', h: 'Losses in a row', p: 'It usually starts with a loss or two.', col: DN, at: [1, .3] },
        { icon: 'layers', h: 'Size above normal', p: 'To win it back faster.', col: DN, at: [1, 2] },
        { icon: 'clock', h: 'Rushed trades', p: 'A new one minutes after the last.', col: DN, at: [1, 3.6] },
        { icon: 'flag', h: 'Any broken rule', p: 'Each makes the next mistake likelier.', col: DN, at: [1, 5] }],
      beats: ['Tilt is a poker word for playing badly because you are upset. In trading, it usually starts with a loss or two, then shows up as bigger size, faster trades and broken rules.', 'Watch for the signs: losses in a row, size above normal, jumping into a new trade minutes after the last one, and any broken rule.', 'Two or more at once means stop for the day. A daily loss limit, such as two to three percent of the account, is the hard stop that ends the session, no matter how you feel.'] },

    { id: 'reset', chap: 'Reset routines', type: 'timeline', kick: 'Reset routines',
      steps: [{ n: '2 LOSSES', h: 'Step away', p: 'Stand up, 15 minutes away from the screen.', col: GOLD, at: [0, .3] },
        { n: 'A BROKEN RULE', h: 'Half size', p: 'For the rest of the day.', col: FLAME, at: [0, 3.4] },
        { n: 'DAILY LIMIT', h: 'Close the platform', p: 'Write one paragraph in your journal.', col: DN, at: [1, .3] },
        { n: 'NEXT DAY', h: 'Normal size', p: 'Don\'t try to win yesterday back.', col: UP, at: [1, 3.6] }],
      beats: ['After two losses in a row, stand up and step away for fifteen minutes. After any broken rule, cut your size in half for the rest of the day.', 'At your daily loss limit, close the platform, and write one paragraph in your journal. And start the next day at normal size. Don\'t try to win yesterday back.'] },

    { id: 'day', chap: 'Example', type: 'bars', kick: 'Example · $10,000 account · $100 risk a trade · daily limit 3% = $300', max: 500, fmt: neg,
      items: [{ label: '9:40', sub: 'a failed breakout', v: 100, col: '#56627e', at: [0, .4] }, { label: '9:44', sub: 'double size', v: 200, col: FLAME, at: [1, .3] }, { label: '10:05', sub: 'stop moved lower', v: 350, col: DN, at: [3, .3] }],
      notes: [{ html: 'Tilt check: 2 losses in a row · 2× size · 4 minutes apart · 1 rule broken · <b style="color:var(--down)">100% of the limit</b>', at: [2, .3], until: [3, 0], top: 250 },
        { html: 'The day ends at <b style="color:var(--down)">−$650</b>, more than twice the $300 limit', at: [3, 4], top: 250 }],
      beats: ['Here is how a minus one hundred dollar day becomes minus six fifty. At nine forty, a breakout fails, and you hit your stop: minus a hundred. Normal. It happens.', 'At nine forty-four, annoyed, you jump into another trade at double size. It stops out for minus two hundred, and you are down three hundred for the day.', 'The tilt check: two losses in a row, double size, four minutes between trades, one rule broken, and a hundred percent of the daily limit used. The meter says stop.', 'At ten oh five, you ignore it, take a third trade, and move the stop lower when it goes against you. It closes at minus three fifty. The day ends at minus six fifty.'] },

    { id: 'cost', chap: 'Example', type: 'formula', kick: 'Measured in normal losses of $100', label: 'The tilted day vs stopping at the limit',
      formula: '6.5 LOSSES VS 3', fsize: 140,
      lines: [{ html: '−$650 ÷ $100 = <b style="color:var(--down)">6.5</b> · stopping at −$300 = <b style="color:var(--up)">3</b>', at: [0, .3] }, { html: 'A loss one good day can repair', at: [0, 3.6] }],
      beats: ['Minus six fifty is six and a half normal losses. Stopping at the limit would have cost three: a loss that one good day can repair.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'rocket', h: 'Buying the excitement', p: 'Euphoria is where risk is highest.', col: DN, at: 1 },
        { icon: 'down', h: 'Panic selling', p: 'Often near the low, then missing the recovery.', col: DN, at: 2 },
        { icon: 'flag', h: 'The limit as a suggestion', p: 'One more "last trade" turns −3% into −10%.', col: DN, at: 3 },
        { icon: 'cal', h: 'Bigger size the next day', p: 'That is tilt carried into a new day.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Buying more as a trend gets exciting, and everyone is talking about it. Euphoria is where risk is highest.', 'Selling everything in a panic after a long drop, often near the low, then missing the recovery.', 'Treating the daily loss limit as a suggestion. One more last trade is how minus three percent days turn into minus ten percent days.', 'And coming back the next day at bigger size to make up the loss. That is tilt, carried over into a new day.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'LET <span style="color:var(--gold)">RULES</span> DECIDE',
      items: [{ icon: 'eye', h: 'Peak risk feels like euphoria. Peak opportunity feels like despair.', col: GOLD },
        { icon: 'warn', h: 'Tilt: losses in a row, bigger size, rushed trades, broken rules', col: DN },
        { icon: 'flag', h: 'Set a daily loss limit, and stop when you hit it', col: INFO },
        { icon: 'cal', h: 'After a bad day, start the next one at normal size', col: UP }],
      beats: ['So, remember. Crowds move from optimism to euphoria, to panic, to despair, and back. Peak risk feels like euphoria, and peak opportunity feels like despair.', 'Tilt signs: losses in a row, bigger size, rushed trades and broken rules.', 'Set a daily loss limit, and stop when you hit it.', 'And after a bad day, start the next one at normal size.'] },
  ],
});
