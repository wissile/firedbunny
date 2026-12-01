// The power of compound interest (Investing for Decades · lesson 1). Restates the lesson (7% a year, an assumption).
// Checked: 10,000 × 1.07^10 = 19,672; ^20 = 38,697; ^30 = 76,123; 72 ÷ 7 = 10.3; 72 ÷ 10 = 7.2; 72 ÷ 4 = 18; 400/month at
// 7%/12: 40 y ≈ 1,049,900, 30 y ≈ 488,000; 192,000 and 144,000 put in; 1,049,900 − 488,000 = 561,900;
// 1,000,000 ÷ 1.03^40 ≈ 307,000.
VIDEO({
  id: 'l-compound', label: 'Investing for Decades · Lesson 1', url: 'firedbunny.com/lessons/power-of-compound-interest',
  endLine: 'Watch your own snowball grow in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Investing for Decades · lesson 1', title: ['THE POWER OF ', 'COMPOUND INTEREST'], size: 150,
      sub: 'Slow at first, then fast.<br><span style="color:var(--gold)">Time</span> matters more than amount.',
      beats: ['Money that earns returns on its past returns grows slowly at first, then fast.', 'Time matters more than amount.'] },

    { id: 'snowball', chap: 'Growth on growth', type: 'line', kick: '$10,000 left alone at 7% a year · an assumption, not a promise', note: 'Nothing added after day one',
      x: [0, 30], y: [0, 80000], xt: [0, 10, 20, 30], yt: [0, 20000, 40000, 60000, 80000], xfmt: (v) => v + ' YRS', yfmt: (v) => '$' + (v / 1000) + 'K',
      series: [{ f: (x) => 10000 * Math.pow(1.07, x), col: GOLD, at: [0, .5], dur: 18, fill: 'gGold' }],
      marks: [{ x: 10, label: '≈ $19,700', col: INFO, at: [1, 2] }, { x: 20, label: '≈ $38,700', col: INFO, at: [1, 4.5] }, { x: 30, label: '≈ $76,100', col: UP, at: [2, .3], dx: -80 }],
      beats: ['Put ten thousand dollars in an investment that earns seven percent a year. Year one adds seven hundred. Year two adds seven forty-nine, because you now earn on more.', 'Leave it alone, and it becomes about nineteen thousand seven hundred after ten years, and thirty-eight thousand seven hundred after twenty.', 'And about seventy-six thousand after thirty. You added nothing after day one. The curve looks flat for years, then bends upward: most of the money arrives at the end.'] },

    { id: 'r72', chap: 'The rule of 72', type: 'formula', kick: 'How long money takes to double', label: 'The rule of 72',
      formula: 'YEARS TO DOUBLE ≈ 72 ÷ RETURN', fsize: 110,
      lines: [{ html: '7%: about 10.3 years · 10%: 7.2 · 4%: 18', at: [0, 3.4] }, { html: 'A card at ≈ 21% doubles what you owe in <b style="color:var(--down)">under 4 years</b>', at: [1, .3] }],
      beats: ['Divide seventy-two by the yearly return to estimate how long money takes to double. At seven percent, about every ten years. At ten percent, every seven.', 'Flip it around for debt: a credit card at about twenty-one percent doubles what you owe in under four years, if you pay nothing.'] },

    { id: 'time', chap: 'Time beats amount', type: 'versus', kick: '$300 a month at 7% a year · both at 65',
      left: { h: 'Alex: 25 to 35, then stops', icon: 'clock', col: UP, at: 0, items: ['$36,000 put in', 'About $421,000 at 65'] },
      right: { h: 'Bo: 35 to 65', icon: 'cal', col: GOLD, at: 1, items: ['$108,000 put in', 'About $366,000 at 65'] },
      beats: ['Alex saves three hundred dollars a month from twenty-five to thirty-five, then stops: thirty-six thousand in total. At seven percent, Alex ends at sixty-five with about four hundred twenty-one thousand.', 'Bo saves the same three hundred a month from thirty-five to sixty-five: a hundred eight thousand in total, and ends with about three hundred sixty-six thousand. Alex put in a third as much, and still finished ahead.'] },

    { id: 'real', chap: 'Today\'s dollars', type: 'cards', head: 'TODAY\'S DOLLARS, <span style="color:var(--gold)">AND WHAT BREAKS IT</span>',
      cards: [{ icon: 'fire', h: 'Inflation', p: 'At 3%, $1 million in 40 years buys what ≈ $307,000 buys today.', col: GOLD, at: [0, .3] },
        { icon: 'percent', h: 'A planning return', p: 'Test 5% to 7% for a stock-heavy mix. No return is promised.', col: INFO, at: [0, 4] },
        { icon: 'x', h: 'What breaks it', p: 'Cashing out, selling in a crash, high-interest debt.', col: DN, at: [1, .3] }],
      beats: ['Prices rise too. At three percent inflation, a million dollars in forty years buys what about three hundred seven thousand buys today. For planning, many people test five to seven percent a year for a stock-heavy mix, and check the plan still works at the low end.', 'What breaks the snowball: cashing out a four oh one K at a job change, selling in a crash, and high-interest debt, which compounds against you faster than investments compound for you.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · $400 a month in a stock index fund until 65 · 7% a year, compounded monthly', max: 1300000, fmt: (v) => '$' + Math.round(v / 1000).toLocaleString('en-US') + 'K',
      items: [{ label: 'Maya puts in', sub: 'from 25: 40 years', v: 192000, col: '#3a6a58', at: [0, .4] }, { label: 'Maya at 65', sub: 'growth ≈ $857,900', v: 1049900, col: UP, at: [1, .3] }, { label: 'Jordan puts in', sub: 'from 35: 30 years', v: 144000, col: '#56627e', at: [0, 2.6] }, { label: 'Jordan at 65', sub: 'growth ≈ $344,000', v: 488000, col: GOLD, at: [1, 3] }],
      notes: [{ html: 'Maya saved $48,000 more, and ends with about <b style="color:var(--up)">$561,900 more</b>', at: [2, .3], top: 250 }],
      beats: ['Maya starts at twenty-five and invests until sixty-five: a hundred ninety-two thousand dollars of her own money. Jordan starts at thirty-five: a hundred forty-four thousand.', 'At sixty-five, Maya has about one point oh five million dollars: more than four times what she put in. Jordan has about four hundred eighty-eight thousand.', 'Maya saved forty-eight thousand more, but ends with about five hundred sixty thousand more. The extra decade did most of the work.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Waiting for "real money"', p: '$100 at 22 can beat $300 at 40.', col: DN, at: 1 },
        { icon: 'up', h: 'A steady 7%', p: 'Returns jump around.', col: DN, at: 2 },
        { icon: 'fire', h: 'Forgetting inflation', p: 'Plan in today\'s dollars.', col: DN, at: 3 },
        { icon: 'x', h: 'Breaking the chain', p: 'Cashing out, panic selling.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Waiting until you have real money to start. A hundred dollars a month at twenty-two can beat three hundred a month at forty.', 'Expecting a steady seven percent every year. Real returns jump around.', 'Forgetting inflation. Plan in today\'s dollars.', 'And breaking the chain: cashing out retirement accounts at a job change, or selling everything in a downturn.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'GROWTH <span style="color:var(--gold)">ON GROWTH</span>',
      items: [{ icon: 'up', h: 'Slow at first, then fast', col: GOLD },
        { icon: 'clock', h: 'Rule of 72: years to double ≈ 72 ÷ return', col: INFO },
        { icon: 'cal', h: 'Ten years earlier can beat saving twice as much later', col: UP },
        { icon: 'down', h: 'Debt, fees and taxes compound too, against you', col: DN }],
      beats: ['So, remember. Compounding is growth on growth: slow at first, then fast.', 'Rule of seventy-two: the years to double are about seventy-two, divided by the yearly return.', 'Starting ten years earlier can be worth more than saving twice as much later. And plan in today\'s dollars.', 'And debt, fees and taxes compound too, against you.'] },
  ],
});
