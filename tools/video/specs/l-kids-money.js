// Kids: 529s, Trump accounts and custodial Roths (Investing for Decades · lesson 5). Restates the lesson (2025 tax law rules
// as the lesson states them). Example: a newborn in March 2026. Checked: 1,000 × 1.07^18 = 3,380; 1,000 a year, 18 years at
// 7% ≈ 34,000 → ≈ 37,400; 200/month at 6%/12 for 18 years ≈ 77,500 (43,200 put in); 3,000 × (1.07^44 + 1.07^43) ≈ 113,900.
VIDEO({
  id: 'l-kids-money', label: 'Investing for Decades · Lesson 5', url: 'firedbunny.com/lessons/kids-529s-trump-accounts-and-custodial-roths',
  endLine: 'Pick the right account for each goal in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Investing for Decades · lesson 5', title: ['KIDS: 529S, TRUMP ', 'ACCOUNTS, ROTHS'], size: 139,
      sub: 'Pick the account <span style="color:var(--gold)">by the goal</span>',
      beats: ['Pick the account by the goal: a five twenty-nine for school,', 'a Roth for a working teen, and your own account for flexibility.'] },

    { id: 'first', chap: 'Your retirement first', type: 'formula', kick: 'Students can borrow for college · nobody lends you money to retire', label: 'The order',
      formula: 'YOUR RETIREMENT FIRST', fsize: 130,
      lines: [{ html: 'Emergency fund, 401(k) match, retirement saving: then the kids', at: [0, 3.4] }],
      beats: ['Your retirement comes first. Students can borrow for college, but nobody lends you money to retire. Get your own emergency fund, four oh one K match and retirement saving on track, then add accounts for your children.'] },

    { id: 'accounts', chap: 'Four accounts', type: 'cards', head: 'FOUR <span style="color:var(--gold)">ACCOUNTS</span>', perRow: 4, height: 440,
      cards: [{ icon: 'book', h: '529 plan', p: 'Tax-free for school. From 2026: $20,000 a year of K-12 tuition.', col: UP, at: [0, .3] },
        { icon: 'flag', h: 'Trump account', p: '$1,000 seed for kids born 2025–2028. Up to $5,000 a year. Locked to 18.', col: GOLD, at: [1, .3] },
        { icon: 'clock', h: 'Custodial Roth', p: 'Needs a teen\'s earned income. Up to $7,500 in 2026.', col: INFO, at: [2, .3] },
        { icon: 'user', h: 'UTMA / UGMA', p: 'The child\'s money at 18 to 21. Hurts aid.', col: DN, at: [3, .3] }],
      beats: ['A five twenty-nine grows tax-free when spent on education. From 2026, up to twenty thousand a year can go to K through twelve tuition. Spend it on anything else, and the growth is taxed plus a ten percent penalty.', 'Trump accounts, created by the 2025 tax law, give a one-time thousand dollar deposit to US-citizen children born from 2025 through 2028. Families can add up to five thousand a year, invested in US stock index funds, generally locked until eighteen.', 'A teen with earned income, like a summer job, can have a custodial Roth IRA that you manage, up to what they earned. The growth compounds tax-free for decades.', 'And a custodial UTMA account is an irrevocable gift: the child takes control at eighteen to twenty-one in most states, can spend it on anything, and it counts heavily against college aid.'] },

    { id: 'gifts', chap: 'Gifts from family', type: 'formula', kick: 'Each person can give each child, in 2026, without a gift tax return', label: 'The yearly gift exclusion',
      formula: '$19,000 PER PERSON, PER CHILD', fsize: 104,
      lines: [{ html: 'Into a 529, a Trump account, or a Roth (with earned income)', at: [0, 4] }],
      beats: ['Each person can give each child up to nineteen thousand dollars in 2026, without filing a gift tax return. Grandparents can put that toward a five twenty-nine, a Trump account, or a Roth, which still needs the child\'s earned income.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a US-citizen baby born in March 2026 · steady returns assumed · value at 18', max: 100000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Trump: the $1,000 seed', sub: '7% for 18 years', v: 3380, col: GOLD, at: [0, .4] }, { label: 'Trump + grandparents', sub: '+$1,000 a year', v: 37400, col: GOLD, at: [1, .3] }, { label: '529 at $200 a month', sub: '6%: $43,200 put in', v: 77500, col: UP, at: [2, .3] }],
      notes: [{ html: 'Plus a custodial Roth: $3,000 at 16 and at 17 → about <b style="color:var(--up)">$113,900</b> at 60, tax-free', at: [3, .3], top: 250 }],
      beats: ['The parents elect a Trump account and receive the thousand dollar seed. Left alone at seven percent for eighteen years, it grows to about thirty-four hundred.', 'Grandparents add a thousand dollars a year. That brings it to roughly thirty-seven thousand at eighteen.', 'The parents also save two hundred a month in a five twenty-nine at six percent: about seventy-seven thousand at eighteen, tax-free for college.', 'And at sixteen and seventeen the teen earns three thousand each summer, which goes into a custodial Roth. Left alone to sixty, that could grow to about a hundred fourteen thousand, all tax-free.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'book', h: 'College before you', p: 'Retirement and cushion first.', col: DN, at: 1 },
        { icon: 'user', h: 'College money in a UTMA', p: 'The child controls it.', col: DN, at: 2 },
        { icon: 'clock', h: 'A Roth with no earnings', p: 'Needs real earned income.', col: DN, at: 3 },
        { icon: 'flag', h: 'Missing the $1,000', p: 'Kids born 2025–2028.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Saving for college before your own emergency fund and retirement.', 'Putting college money in a UTMA, without realizing the child controls it as a young adult, and it hurts aid.', 'Opening a custodial Roth without real earned income to back the contributions.', 'And missing the one-time thousand dollar Trump account deposit for a child born from 2025 through 2028.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ONE JOB <span style="color:var(--gold)">PER ACCOUNT</span>',
      items: [{ icon: 'book', h: '529: education, now more K-12 costs', col: UP },
        { icon: 'flag', h: 'Trump account: a $1,000 seed, up to $5,000 a year, locked to 18', col: GOLD },
        { icon: 'clock', h: 'Custodial Roth: the strongest, with earned income', col: INFO },
        { icon: 'user', h: 'Your own retirement first', col: VIOLET }],
      beats: ['So, remember. A five twenty-nine is best for education, now including more K through twelve costs.', 'A Trump account gives eligible kids a thousand dollar seed, takes up to five thousand a year, and is locked until eighteen.', 'A custodial Roth is the strongest long-term account, but only with earned income. A UTMA is flexible, but becomes the child\'s money.', 'And your own retirement comes first, then your children\'s accounts.'] },
  ],
});
