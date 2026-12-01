// Health care and insurance abroad (Retiring Abroad · lesson 4). Restates the lesson (2026 Part B 202.90; visa rules as the lesson
// reports them). Checked: 202.90 × 12 = 2,434.80.
VIDEO({
  id: 'l-expat-health', label: 'Retiring Abroad · Lesson 4', url: 'firedbunny.com/lessons/health-care-and-insurance-abroad',
  endLine: 'Check each country\'s rules in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Retiring Abroad · lesson 4', title: ['HEALTH CARE AND ', 'INSURANCE ABROAD'], size: 144,
      sub: 'Cover comes <span style="color:var(--gold)">in layers</span>',
      beats: ['Abroad, health cover comes in layers.', 'A main plan, cover for the gaps, a plan for U S trips, and a Medicare decision at sixty-five.'] },

    { id: 'medicare', lsize: 33, chap: 'Medicare stays home', type: 'formula', kick: 'Medicare generally doesn\'t pay for care outside the U.S.', label: 'Part B in 2026',
      formula: '$202.90 A MONTH', fsize: 140,
      lines: [{ html: 'Drop it and return later: <b style="color:var(--down)">+10%</b> for each full 12 months you could have had it', at: [0, 4] }, { html: 'Keep it to keep the door home open, or drop it on purpose', at: [1, .3] }],
      beats: ['Medicare generally does not pay for care outside the U S. Part B costs two hundred two ninety a month in 2026. Drop it, and if you return later, the premium rises ten percent for each full year you could have had it.', 'Many people keep Part B to keep the door home open; others drop it on purpose. Decide before you go.'] },

    { id: 'main', chap: 'Your main cover', type: 'cards', head: 'YOUR VISA OFTEN <span style="color:var(--gold)">DECIDES IT</span>', perRow: 4, height: 420,
      cards: [{ icon: 'heart', h: 'France', p: 'Public PUMa after ≈ 3 months, plus a top-up.', col: INFO, at: [0, .3] },
        { icon: 'shield', h: 'Spain', p: 'Spanish private cover, no copays. Not travel insurance.', col: GOLD, at: [0, 3] },
        { icon: 'building', h: 'Costa Rica', p: 'Residents join the national CAJA.', col: UP, at: [0, 5.4] },
        { icon: 'bank', h: 'Thailand LTR', p: '$50,000 of cover, or $100,000 in the bank.', col: VIOLET, at: [1, .3] }],
      beats: ['France opens its public system after about three months of residence, and most add a top-up. Spain\'s non-lucrative visa requires Spanish private insurance with no copays. Costa Rica\'s legal residents are reported to join the national system.', 'Visa rules change often, so check the consulate\'s current list before you buy anything.'] },

    { id: 'kinds', chap: 'Travel vs expat plans', type: 'versus', kick: 'Two kinds of private cover',
      left: { h: 'Travel medical', icon: 'globe', col: DN, at: 0, items: ['Cheap for young travelers', 'Excludes pre-existing conditions', 'Not full health insurance'] },
      right: { h: 'International expat plan', icon: 'shield', col: UP, at: 1, items: ['Built for living abroad', 'Price rises with age; excluding the U.S. costs less', 'Check lifetime renewal'] },
      beats: ['Nomad and travel medical plans are cheap for young travelers, but exclude pre-existing conditions and limit time at home. Fine for a healthy thirty-year-old, not as the only cover at sixty.', 'International expat plans are built for living abroad. Compare several insurers, and check whether the plan can be renewed for life.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Pat retires to Valencia at 62 · made-up',
      steps: [{ n: 'MAIN', h: 'Spanish private cover', p: 'No copays, as the visa requires.', col: GOLD, at: [0, .3] },
        { n: 'TRIPS', h: 'Travel medical', p: 'For three weeks a year in the U.S.', col: INFO, at: [1, .3] },
        { n: 'AT 65', h: 'Part B?', p: '$202.90 a month, or a penalty later.', col: DN, at: [2, .3] },
        { n: 'DECIDE', h: 'Drops it', p: '≈ $2,435 a year to her Spanish plan.', col: UP, at: [3, .3] }],
      beats: ['For Spain\'s non-lucrative visa, she buys Spanish private health insurance with no copays or deductibles.', 'She visits family in the U S three weeks a year, so she buys travel medical cover for those trips.', 'At sixty-five, she must decide on Part B: two hundred two ninety a month, or a penalty if she moves back later.', 'She plans to stay for good, so she drops it, and puts the money toward her Spanish plan. Three layers, chosen on purpose.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Medicare abroad', p: 'It generally doesn\'t pay.', col: DN, at: 1 },
        { icon: 'globe', h: 'A nomad plan at 60', p: 'Not full insurance.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Buying before the visa', p: 'Check what it requires.', col: DN, at: 3 },
        { icon: 'clock', h: 'The Part B penalty', p: 'If you might move back.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Assuming Medicare will pay for care abroad.', 'Relying on a nomad plan as full health insurance in your fifties or sixties.', 'Buying a policy before checking what your visa requires.', 'And ignoring the Part B late-enrollment penalty, when you might move back.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'COVER <span style="color:var(--gold)">IN LAYERS</span>',
      items: [{ icon: 'x', h: 'Medicare generally doesn\'t cover care abroad', col: DN },
        { icon: 'shield', h: 'Your visa often decides your main cover', col: GOLD },
        { icon: 'globe', h: 'Travel medical isn\'t full health insurance', col: INFO },
        { icon: 'cal', h: 'Decide on Part B before 65', col: UP }],
      beats: ['So, remember. Medicare generally does not cover care outside the U S.', 'Your visa often decides your main cover: Spain wants private insurance with no copays, and France opens its public system after a few months.', 'Travel medical plans exclude pre-existing conditions, and are not full health insurance.', 'And decide on Part B before sixty-five.'] },
  ],
});
