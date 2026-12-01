// Flexible spending with guardrails (Stress-Test Your Plan · lesson 3). Restates the lesson (Guyton-Klinger 2006; Bogleheads VPW
// as the lesson cites them). Checked: 5% × 1.2 = 6%, × 0.8 = 4%; 50,000 ÷ 800,000 = 6.25%; × 0.9 = 45,000 ÷ 800,000 = 5.6%;
// 45,000 ÷ 1.2M = 3.75%; × 1.1 = 49,500.
VIDEO({
  id: 'l-guardrails', label: 'Stress-Test Your Plan · Lesson 3', url: 'firedbunny.com/lessons/flexible-spending-with-guardrails',
  endLine: 'Watch the rails work in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Stress-Test Your Plan · lesson 3', title: ['FLEXIBLE SPENDING ', 'WITH GUARDRAILS'], size: 139,
      sub: 'A plan that can bend <span style="color:var(--gold)">rarely breaks</span>',
      beats: ['A plan that can bend rarely breaks.', 'Small, rule-based cuts after bad years let you start higher, and still last.'] },

    { id: 'rules', chap: 'Guyton-Klinger', type: 'versus', kick: 'Guyton-Klinger guardrails, 2006 · start ≈ 5.2–5.6% with 65%+ in stocks',
      left: { h: 'Rate 20% above start', icon: 'down', col: DN, at: 0, items: ['Cut spending 10%', 'Capital preservation', 'Not in the last 15 years'] },
      right: { h: 'Rate 20% below start', icon: 'up', col: UP, at: 1, items: ['Give yourself a 10% raise', 'Prosperity', 'Spending follows good years'] },
      beats: ['The best-known rules come from planners Jonathan Guyton and William Klinger. If your current withdrawal rate rises more than twenty percent above where you started, cut spending by ten percent.', 'If it falls more than twenty percent below where you started, give yourself a ten percent raise.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · $1,000,000, starting at 5% · rails at 6% and 4%',
      steps: [{ n: 'START', h: '$50,000', p: '5% of $1M.', col: INFO, at: [0, .3] },
        { n: 'BEAR', h: '$800,000', p: '$50,000 is 6.25%: above the rail.', col: DN, at: [1, .3] },
        { n: 'CUT', h: '$45,000', p: '−10%: 5.6%, back inside.', col: GOLD, at: [2, .3] },
        { n: 'RECOVER', h: '$1.2M', p: '3.75%: below the rail. +10%: $49,500.', col: UP, at: [3, .3] }],
      beats: ['Start at five percent: fifty thousand dollars. The upper rail is six percent, and the lower rail four.', 'A bear market drops the portfolio to eight hundred thousand. Fifty thousand is now six and a quarter percent, above the rail.', 'So cut spending ten percent, to forty-five thousand: five point six percent, back inside the rails.', 'Years later, the portfolio reaches one point two million. Forty-five thousand is now three point seven five percent, so spending rises ten percent, to forty-nine five hundred. One cut kept the plan on track.'] },

    { id: 'vpw', chap: 'Variable percentage', type: 'cards', head: 'OTHER <span style="color:var(--gold)">FLEXIBLE METHODS</span>',
      cards: [{ icon: 'percent', h: 'VPW', p: 'A rising % of what you have: ≈ 4.1% at 40, 5.0% at 65.', col: INFO, at: [0, .3] },
        { icon: 'up', h: 'Near 6%', p: 'Morningstar: flexible methods can start near 6%.', col: UP, at: [1, .3] },
        { icon: 'warn', h: 'The price', p: 'Your income moves with the market.', col: DN, at: [1, 3.4] }],
      beats: ['The Bogleheads variable percentage method withdraws a share of whatever you have each year, rising with age: about four point one percent at forty, five at sixty-five. You can never run out early, but plan a floor for the essentials.', 'Morningstar finds flexible methods can support starting rates near six percent. The price is variable income.'] },

    { id: 'bend', chap: 'Make it bendable', type: 'versus', kick: 'Make your spending bendable · write the rules down before you retire',
      left: { h: 'Needs', icon: 'house', col: INFO, at: 0, items: ['Housing, food, insurance', 'Covered by steady income', 'Or a buffer'] },
      right: { h: 'Wants', icon: 'globe', col: GOLD, at: 0, items: ['Travel, gifts, upgrades', 'The only part that flexes', 'Delay big buys after a down year'] },
      beats: ['Split spending into needs, like housing, food and insurance, and wants, like travel, gifts and upgrades. Only wants should flex.', 'And beware one-more-year syndrome. Each extra year buys a little safety, and costs a year of freedom. Flexible rules and a cash buffer are cheaper insurance.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Ignoring the rails', p: 'When the cut arrives.', col: DN, at: 1 },
        { icon: 'house', h: 'All essentials', p: 'Nothing can be cut.', col: DN, at: 2 },
        { icon: 'down', h: 'VPW dips as failure', p: 'Plan a floor instead.', col: DN, at: 3 },
        { icon: 'clock', h: 'One more year, again', p: 'Build flexibility instead.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Setting guardrails, and then ignoring them when the cut arrives.', 'Starting at a guardrail rate when almost all your spending is essential.', 'Mistaking lower spending in bad years for failure, instead of planning a floor.', 'And working one more year again and again, instead of building a flexible plan.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'BEND, <span style="color:var(--gold)">DON\'T BREAK</span>',
      items: [{ icon: 'sliders', h: 'Small cuts after bad years: start higher, still last', col: GOLD },
        { icon: 'scale', h: '±20% from the start: cut or raise 10%', col: INFO },
        { icon: 'percent', h: 'VPW never runs out early; income moves', col: UP },
        { icon: 'user', h: 'Only wants flex. Early part-time income helps most.', col: VIOLET }],
      beats: ['So, remember. Rules that cut spending a little after bad years let you start higher, and still last.', 'Guyton-Klinger: cut ten percent if your rate rises twenty percent above the start, raise ten percent if it falls twenty percent below.', 'Variable percentage never runs out early, but your income moves with the market.', 'And only flexible spending should flex. Part-time income in the early years is one of the strongest protections there is.'] },
  ],
});
