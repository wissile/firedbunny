// Losses are lopsided (Risk & Sizing · lesson 4). Body: $10,000 − 50% = $5,000; +50% = $7,500; +100% = $10,000. Gain needed
// = L ÷ (1 − L): 10% → 11.1%, 20% → 25%, 30% → 42.9%, 50% → 100%, 75% → 300%. Example: $20,000 − 30% = $14,000; $6,000 ÷
// $14,000 = 42.9%; stopping at −10% ($18,000) needs $2,000 ÷ $18,000 = 11.1%; at +2% a month, 1.02^n = 1.111 → n ≈ 5.3
// months, 1.02^n = 1.429 → n ≈ 18 months.
VIDEO({
  id: 'l-drawdowns', label: 'Risk & Sizing · Lesson 4', url: 'firedbunny.com/lessons/losses-are-lopsided',
  endLine: 'Replay the drop and the climb in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Risk & Sizing · lesson 4', title: ['LOSSES ARE ', 'LOPSIDED'], size: 180,
      sub: 'Why a 50% loss needs a <span style="color:var(--gold)">100% gain</span><br>to get back to even',
      beats: ['Every loss needs a bigger gain to recover.', 'And the gap grows fast, as losses get deeper.'] },

    { id: 'drop', chap: 'The math', type: 'bars', kick: 'A drawdown: how far the account fell from its high', max: 11000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Start', sub: 'the high', v: 10000, col: '#3a4766', at: [0, 1] }, { label: 'After −50%', sub: 'half is gone', v: 5000, col: DN, at: [0, 3.6] }, { label: 'Then +50%', sub: 'still short', v: 7500, col: GOLD, at: [1, .3] }, { label: 'Then +100%', sub: 'back to even', v: 10000, col: UP, at: [1, 3.2] }],
      beats: ['A drawdown is how far your account has fallen from its high. If ten thousand dollars drops fifty percent, you have five thousand left.', 'A fifty percent gain on five thousand only gets you to seventy-five hundred. You need a hundred percent gain to get back to ten thousand.'] },

    { id: 'curve', chap: 'The recovery curve', type: 'line', kick: 'Gain needed = loss ÷ (1 − loss)',
      x: [0, 80], y: [0, 400], xt: [0, 20, 40, 60, 80], yt: [0, 100, 200, 300, 400], xfmt: (v) => '−' + v + '%', yfmt: (v) => '+' + v + '%', xl: 'LOSS →', yl: 'GAIN NEEDED TO GET BACK',
      series: [{ f: (L) => L / (100 - L) * 100, col: DN, at: [0, .3], dur: 4, fill: 'gDn' }],
      marks: [{ x: 10, label: '−10% → +11%', col: UP, at: [0, 2.6], dy: -46, dx: 40 }, { x: 30, label: '−30% → +43%', col: GOLD, at: [0, 4], dy: -46 }, { x: 50, label: '−50% → +100%', col: FLAME, at: [1, .3], dy: -46 }, { x: 75, label: '−75% → +300%', col: DN, at: [1, 2.2], dy: 10, al: 'r', dx: -24 }],
      beats: ['Small losses are cheap to fix. Ten percent down needs eleven percent up. Thirty percent down needs about forty-three.', 'Big ones are brutal. Fifty percent down needs a hundred percent. Seventy-five percent down needs three hundred. Protecting the downside matters more than chasing the upside.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · climbing out of a hole · an example $20,000 account', label: 'A bad month: −30%',
      formula: '$6,000 ÷ $14,000 ≈ 43%', fsize: 120,
      lines: [{ html: '$20,000 − 30% = <b style="color:var(--down)">$14,000</b> · back to $20,000 needs $6,000', at: [0, 2] }, { html: 'Had you stopped at −10% ($18,000): $2,000 ÷ $18,000 ≈ <b style="color:var(--up)">11%</b>', at: [2, .3] }],
      beats: ['Here is an example. Your account starts at twenty thousand dollars. A bad month drops it thirty percent, to fourteen thousand.', 'Getting back to twenty thousand takes six thousand dollars on a fourteen thousand dollar base: about forty-three percent.', 'If you had stopped trading and reviewed at minus ten percent, at eighteen thousand, you would need only two thousand on eighteen: about eleven percent.'] },

    { id: 'time', chap: 'The time it takes', type: 'bars', kick: 'At a steady +2% a month', max: 20, fmt: (v) => '≈ ' + Math.round(v) + ' months',
      items: [{ label: 'Recover +11%', sub: 'after a −10% drawdown', v: Math.log(1 / .9) / Math.log(1.02), col: UP, at: [0, .4], fmt: () => '5–6 months' }, { label: 'Recover +43%', sub: 'after a −30% drawdown', v: Math.log(1 / .7) / Math.log(1.02), col: DN, at: [0, 2.6] }],
      beats: ['At a steady two percent a month, eleven percent takes about five to six months. Forty-three percent takes about eighteen months.', 'The deeper the drawdown, the longer and harder the climb back.'] },

    { id: 'limits', chap: 'Drawdown limits', type: 'cards', head: 'SET LIMITS <span style="color:var(--gold)">IN ADVANCE</span>', height: 360,
      cards: [{ icon: 'clock', h: 'A daily stop', p: 'Stop for the day after a fixed loss.', col: GOLD, at: [0, 2.4] },
        { icon: 'sliders', h: 'Halve the risk at −10%', p: 'Cut risk in half after a 10% drawdown.', col: GOLD, at: [0, 4] },
        { icon: 'search', h: 'Review at −15% or −20%', p: 'Pause, and review before trading on.', col: GOLD, at: [0, 6] }],
      beats: ['Many traders set rules in advance: stop for the day after a fixed loss, cut risk in half after a ten percent drawdown, and pause to review after fifteen or twenty.', 'Rules decided in a calm moment are easier to follow than decisions made while losing. And the same math explains why a portfolio that falls less in a crash can end ahead of one that rises more in good years.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'Doubling up', p: 'Bigger size in a drawdown digs deeper.', col: DN, at: 1 },
        { icon: 'scale', h: '"50% back is enough"', p: 'A 50% loss needs 100%.', col: DN, at: 2 },
        { icon: 'x', h: 'Moving the stop', p: 'A small drawdown becomes a deep one.', col: DN, at: 3 },
        { icon: 'flag', h: 'No drawdown limit', p: 'Decide in advance where you stop and review.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Doubling position size to make it back faster. Bigger size in a drawdown usually makes the hole deeper.', 'Thinking a fifty percent loss needs a fifty percent gain. It needs a hundred.', 'Moving or removing the stop to avoid taking a loss, which turns a small drawdown into a deep one.', 'And having no drawdown limit. Decide in advance at what loss you stop trading and review: for example, minus ten percent.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PROTECT <span style="color:var(--gold)">YOUR CAPITAL</span>',
      items: [{ icon: 'scale', h: 'Gain needed = loss ÷ (1 − loss)', p: '−10% needs +11%. −50% needs +100%.', col: GOLD },
        { icon: 'x', h: 'Cut losses while they are small', col: DN },
        { icon: 'shield', h: 'Your first job is to protect your capital', col: UP }],
      beats: ['So, remember. The gain needed is the loss, divided by one minus the loss. Minus ten needs plus eleven. Minus fifty needs plus a hundred.', 'Cut losses while they are small.', 'Your first job is to protect your capital.'] },
  ],
});
