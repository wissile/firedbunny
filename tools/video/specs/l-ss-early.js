// Social Security when you stop early (Health Care and Social Security · lesson 3). Restates the lesson (2027 bend points, 2026
// Trustees Report as the lesson cites them). Checked: 90,000 ÷ 12 = 7,500; 1,206 + 32% × 6,160 = 3,177; 90,000 × 23 ÷ 420 =
// 4,929; 1,206 + 32% × 3,589 = 2,354 (−26%); × 0.70 = 1,648; × 1.24 = 2,919; 2,919 ÷ 1,648 = 1.77.
VIDEO({
  id: 'l-ss-early', label: 'Health Care and Social Security · Lesson 3', url: 'firedbunny.com/lessons/social-security-when-you-stop-early',
  endLine: 'Estimate yours in the Social Security calculator',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Health Care and Social Security · lesson 3', title: ['SOCIAL SECURITY WHEN ', 'YOU STOP EARLY'], size: 120,
      sub: 'Zeros hurt <span style="color:var(--gold)">less than you\'d expect</span>',
      beats: ['Social Security averages your best thirty-five years. Stopping early adds zeros.', 'But the formula softens the blow more than most people expect.'] },

    { id: 'formula', chap: 'How it is figured', type: 'formula', kick: 'Your 35 best years ÷ 420 months · first eligible in 2027', label: 'Benefit at full retirement age',
      formula: '90% · 32% · 15%', fsize: 140,
      lines: [{ html: '90% of the first $1,340 · 32% up to $8,077 · 15% above', at: [0, 4] }, { html: '40 credits, about <b style="color:var(--gold)">10 years of work</b>, qualify you for life', at: [1, .3] }],
      beats: ['Social Security takes your thirty-five highest-earning years, adjusted for wage growth, and divides by four hundred twenty months. Then it pays ninety percent of the first thirteen hundred forty dollars, thirty-two percent up to about eight thousand, and fifteen percent above.', 'The first dollars count most. And forty credits, about ten years of work, qualify you for a benefit for life.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Sam earns $90,000 a year from 22 · today\'s dollars · monthly benefit', max: 4000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Works 35 years', sub: 'at 67', v: 3177, col: INFO, at: [0, .3] }, { label: 'Stops at 45', sub: 'at 67: 12 zeros', v: 2354, col: GOLD, at: [1, .3] }, { label: 'Stops at 45', sub: 'claims at 62', v: 1648, col: DN, at: [2, .3] }, { label: 'Stops at 45', sub: 'claims at 70', v: 2919, col: UP, at: [2, 3] }],
      beats: ['Working at least thirty-five years, Sam\'s average is seventy-five hundred a month, and the formula gives about thirty-one seventy-seven at sixty-seven.', 'Stopping at forty-five leaves twelve zeros. His average drops to about forty-nine hundred, but the benefit only falls to about twenty-three fifty-four: roughly twenty-six percent less.', 'Claiming age moves it more: sixteen forty-eight at sixty-two, or twenty-nine nineteen at seventy. Seventy-seven percent more for waiting.'] },

    { id: 'claim', chap: 'When to claim', type: 'cards', head: 'WHEN TO <span style="color:var(--gold)">CLAIM</span>',
      cards: [{ icon: 'clock', h: '62: −30%', p: 'For life. 67 is full for anyone born 1960+.', col: DN, at: [0, .3] },
        { icon: 'up', h: '70: +24%', p: '8% a year from 67.', col: UP, at: [0, 3] },
        { icon: 'heart', h: 'Survivors', p: 'Keep the larger benefit: a reason for the higher earner to wait.', col: GOLD, at: [1, .3] }],
      beats: ['Claiming at sixty-two cuts your benefit by thirty percent for life. Waiting to seventy adds twenty-four percent.', 'When one spouse dies, the survivor keeps the larger of the two benefits, a strong reason for the higher earner to wait.'] },

    { id: 'fund', lsize: 38, chap: 'Will it be there?', type: 'formula', kick: 'The 2026 Trustees Report · the retirement trust fund', label: 'Projected to run out in late 2032, then pay about',
      formula: '78% OF SCHEDULED', fsize: 130,
      lines: [{ html: 'Unless Congress acts · a cautious plan uses 78% from 2033', at: [0, 4] }, { html: 'Your statement assumes you keep working: <b style="color:var(--gold)">recalculate</b>', at: [1, .3] }],
      beats: ['The 2026 Trustees Report projects the retirement trust fund runs out in late 2032. After that, payroll taxes cover about seventy-eight percent of scheduled benefits, unless Congress acts.', 'And your statement at s s a dot gov assumes you keep earning until you claim, so recalculate with your planned stop age.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: '"An early stop wipes it out"', p: '40 credits qualify you.', col: DN, at: 1 },
        { icon: 'receipt', h: 'Your statement\'s number', p: 'It assumes you keep working.', col: DN, at: 2 },
        { icon: 'clock', h: '62 by default', p: '30% less, for life.', col: DN, at: 3 },
        { icon: 'warn', h: 'Claiming while working', p: 'The earnings test holds back pay.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking an early stop wipes out Social Security. Forty credits qualify you, and the formula favors the first dollars.', 'Planning with the number on your statement, which assumes you keep working until you claim.', 'Claiming at sixty-two by default, locking in a thirty percent cut for life.', 'And claiming early while still earning, then being surprised when the earnings test holds back payments.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ZEROS, <span style="color:var(--gold)">SOFTENED</span>',
      items: [{ icon: 'layers', h: 'Your 35 best years; missing years are zeros', col: INFO },
        { icon: 'check', h: '40 credits, about 10 years, qualify you', col: UP },
        { icon: 'percent', h: 'Stopping in your 40s: often a quarter to a third less', col: GOLD },
        { icon: 'clock', h: '62: −30%. 70: +24%. Plan on 78% from 2033.', col: DN }],
      beats: ['So, remember. Your benefit uses your thirty-five best years, and missing years count as zeros.', 'You need forty credits, about ten years of work, to qualify at all.', 'Because the formula pays ninety percent on the first dollars, stopping in your forties often cuts the benefit by only a quarter or a third.', 'Claiming age matters as much: sixty-two pays thirty percent less than sixty-seven, and seventy pays twenty-four percent more. Plan conservatively for about seventy-eight percent from 2033.'] },
  ],
});
