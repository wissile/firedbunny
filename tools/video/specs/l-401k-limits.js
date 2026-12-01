// Max your 401(k): the limits most people miss (Company Benefits · lesson 2). Restates the lesson (2026 IRS limits).
// Example: Jordan, 45, $150,000, 4% employer. Checked: 24,500 + 8,000 = 32,500; + 11,250 = 35,750; 72,000 + 8,000 = 80,000;
// 72,000 + 11,250 = 83,250; 4% × 150,000 = 6,000; 24,500 + 6,000 = 30,500; 72,000 − 30,500 = 41,500; 30,500 + 15,000 = 45,500.
VIDEO({
  id: 'l-401k-limits', label: 'Company Benefits · Lesson 2', url: 'firedbunny.com/lessons/max-your-401k-the-limits-most-people-miss',
  endLine: 'Find your own room in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 2', title: ['MAX YOUR 401(K): ', 'THE LIMITS PEOPLE MISS'], size: 118,
      sub: 'A limit on what you put in,<br>and a <span style="color:var(--gold)">much bigger one</span> on everything',
      beats: ['There is a limit on what you put in,', 'and a much bigger limit on what goes in from every source.'] },

    { id: 'three', chap: 'Three limits', type: 'bars', kick: 'Three 401(k) limits · 2026', max: 90000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Your deferrals', sub: 'pre-tax + Roth', v: 24500, col: GOLD, at: [0, .4] }, { label: 'At 50+', sub: '+$8,000 catch-up', v: 32500, col: INFO, at: [1, .3] }, { label: 'At 60–63', sub: '+$11,250 catch-up', v: 35750, col: INFO, at: [1, 3] }, { label: 'All sources', sub: 'or 100% of pay', v: 72000, col: UP, at: [2, .3] }],
      beats: ['Limit one: what you defer, twenty-four thousand five hundred dollars in 2026. It is per person, not per plan, so two jobs in one year share it.', 'Limit two: catch-up contributions. At fifty or older, an extra eight thousand. From sixty to sixty-three, eleven thousand two fifty instead. And high earners\' catch-ups must now go in as Roth.', 'Limit three, the one people miss: everything together, seventy-two thousand dollars, including the match, profit sharing and after-tax money. Catch-ups sit on top of that.'] },

    { id: 'room', chap: 'Filling the room', type: 'cards', head: 'FILLING <span style="color:var(--gold)">THE REST</span>',
      cards: [{ icon: 'check', h: 'Max yours, keep the match', p: 'The match never takes room from you.', col: UP, at: [0, .3] },
        { icon: 'layers', h: 'After-tax money', p: 'Fills the gap, then converts to Roth: the mega backdoor.', col: GOLD, at: [0, 3.4] },
        { icon: 'flag', h: 'A common order', p: 'Match, HSA, IRA, max the 401(k), then after-tax.', col: INFO, at: [1, .3] }],
      beats: ['So yes: you can max out your own twenty-four five, and still receive the full match. If your plan accepts after-tax contributions, you can fill the leftover room, then convert that money to Roth. That is the mega backdoor Roth.', 'A common order: the full match, then an HSA if eligible, then an IRA, then max the four oh one K, then after-tax money.'] },

    { id: 'example', chap: 'Example', type: 'stack', kick: 'Example · Jordan, 45, earns $150,000 · employer adds 4% · thousands of dollars, 2026', unit: 6.2,
      cols: [{ x: 420, w: 380, label: 'The $72,000 limit', at: [0, .3], parts: [{ v: 72, col: '#2a3550', label: 'All sources: $72K', at: [0, .6] }] },
        { x: 1120, w: 380, label: 'What goes in', at: [0, 2], parts: [{ v: 24.5, col: GOLD, label: 'Jordan $24.5K', at: [0, 2.4] }, { v: 6, col: INFO, label: 'Match $6K', at: [1, .3] }, { v: 15, col: UP, label: 'After-tax $15K', at: [3, .3] }] }],
      extra: (t, c) => tag(1310, 300, '$41,500 of room still open', MUT, { fs: 24, al: 'c', op: pr(t, at(c, 2) + .3, .5) * (1 - pr(t, at(c, 3), .4)) }),
      beats: ['Jordan defers the full twenty-four thousand five hundred.', 'The employer adds four percent of a hundred fifty thousand: six thousand. That does not reduce Jordan\'s limit. Together, thirty thousand five hundred goes in.', 'The total limit is seventy-two thousand, so forty-one thousand five hundred of room is still open.', 'Jordan\'s plan allows after-tax money with in-plan Roth conversion, so Jordan adds fifteen thousand and converts it: forty-five five a year, fifteen thousand more than the max most people stop at.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: '"The match uses my limit"', p: 'It doesn\'t.', col: DN, at: 1 },
        { icon: 'building', h: 'Two jobs, double deferrals', p: 'The $24,500 is per person.', col: DN, at: 2 },
        { icon: 'cal', h: 'Missing the catch-up', p: 'At 50, and again at 60.', col: DN, at: 3 },
        { icon: 'search', h: 'After-tax, no conversion', p: 'Check the plan first.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Thinking the employer match reduces how much you are allowed to defer.', 'Over-contributing across two jobs in one year. The deferral limit is per person, and the excess must be fixed before the tax deadline.', 'Turning fifty, or sixty, and not raising your contribution to use the catch-up.', 'And assuming after-tax room is useful, without checking that the plan allows conversions to Roth.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THREE <span style="color:var(--gold)">LIMITS</span>',
      items: [{ icon: 'user', h: '$24,500 of yours. +$8,000 at 50, or +$11,250 at 60–63.', col: GOLD },
        { icon: 'layers', h: 'Employer money on top, up to $72,000 in total', col: UP },
        { icon: 'up', h: 'Catch-ups sit on top of the $72,000', col: INFO },
        { icon: 'lock', h: 'After-tax money can fill the rest, if the plan allows', col: VIOLET }],
      beats: ['So, remember. In 2026: twenty-four thousand five hundred of your own deferrals, plus eight thousand of catch-up at fifty, or eleven two fifty at sixty to sixty-three.', 'The employer\'s money comes on top of your deferral limit, up to seventy-two thousand in total.', 'Catch-ups sit on top of the seventy-two thousand.', 'And after-tax contributions can fill the leftover room, if your plan allows them.'] },
  ],
});
