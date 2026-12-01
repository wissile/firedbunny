// Why a banking relationship pays (Banking & Cards · lesson 1). Restates the lesson (Chase's 2026 tiers and October 2026
// yields, as the lesson cites them). Example: Maya brings $160,000. Checked: 150,000 × 3.8% = 5,700; 160,000 × 0.01% = 16;
// × 3.8% = 6,080; 6,080 − 16 = 6,064; 20,000 × 3.79% = 758; 10 × $8 + 3% × 2,000 + 3 × $25 = 80 + 60 + 75 = 215.
VIDEO({
  id: 'l-bank-tiers', label: 'Banking & Cards · Lesson 1', url: 'firedbunny.com/lessons/why-a-banking-relationship-pays',
  endLine: 'Compare every tier in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Banking & Cards · lesson 1', title: ['WHY A BANKING ', 'RELATIONSHIP PAYS'], size: 148,
      sub: 'Fees disappear, perks appear.<br>And the money <span style="color:var(--gold)">doesn\'t have to sit idle</span>.',
      beats: ['Keep enough with one bank group, and fees disappear while perks appear.', 'Investments count too, so the money does not have to sit idle.'] },

    { id: 'tiers', chap: 'The tiers', type: 'timeline', kick: 'Chase, as one example · most big banks run a similar ladder · 2026', head: 'THE <span style="color:var(--gold)">LADDER</span>',
      steps: [{ n: 'TOTAL', h: '$15 a month', p: 'Waived with $500 of direct deposits.', col: '#56627e', at: [0, 0.3] },
        { n: 'PREMIER PLUS', h: '$15,000', p: 'No Chase ATM fee worldwide. No FX fee on debit.', col: INFO, at: [0, 3.4] },
        { n: 'PRIVATE CLIENT', h: '$150,000', p: 'ATM refunds, free wires, a banker.', col: GOLD, at: [1, 0.3] },
        { n: 'JPM PRIVATE CLIENT', h: '$1,000,000+', p: 'A senior team and concierge.', col: VIOLET, at: [1, 3.4] }],
      beats: ['Chase is a clear example. Total Checking costs fifteen dollars a month, waived with five hundred dollars of direct deposits. Premier Plus is waived at a fifteen thousand dollar average balance, with no Chase fee at any ATM worldwide.', 'Private Client is waived at a hundred fifty thousand dollars, with ATM fee refunds, free wires and a dedicated banker.', 'And J P Morgan Private Client is for people bringing a million or more. The old seventy-five thousand dollar Sapphire tier is closed to new accounts.'] },

    { id: 'counts', chap: 'What counts', type: 'cards', head: 'WHAT <span style="color:var(--gold)">COUNTS</span>',
      cards: [{ icon: 'bank', h: 'Linked deposits', p: 'Checking, savings, CDs, money market accounts.', col: INFO, at: [0, .3] },
        { icon: 'candle', h: 'Investments', p: 'Qualifying investments held with J.P. Morgan.', col: UP, at: [0, 3] },
        { icon: 'x', h: 'Not counted', p: '529 plans, donor-advised funds, some retirement plans.', col: DN, at: [1, .3] }],
      beats: ['Chase uses your average balance across linked accounts: checking, savings, CDs and money market accounts, plus qualifying investments held with J P Morgan.', 'Five twenty-nine plans, donor-advised funds and certain retirement plan accounts do not count, so confirm before you move money.'] },

    { id: 'idle', lsize: 38, chap: 'The hidden cost', type: 'formula', kick: 'Private Client checking pays 0.01% · money market funds paid about 3.8% (October 2026)', label: '$150,000 parked in checking',
      formula: '≈ $5,700 A YEAR GIVEN UP', fsize: 120,
      lines: [{ html: 'The fix: a cash cushion; the rest <b style="color:var(--up)">invested</b>, where it still counts', at: [1, .3] }],
      beats: ['The hidden cost is idle cash. Private Client checking pays one hundredth of a percent a year, while a money market fund paid about three point eight percent. Keep a hundred fifty thousand in checking, and you give up roughly fifty-seven hundred dollars a year.', 'The fix: keep a cash cushion at the bank, and hold the rest as investments at J P Morgan, where it still counts, and keeps growing.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · Maya brings $160,000 · interest given up each year', max: 8000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'All in checking', sub: 'earns ≈ $16 at 0.01%', v: 6064, col: DN, at: [0, .4] }, { label: '$20,000 cushion', sub: '$140,000 invested', v: 758, col: GOLD, at: [1, .3] }, { label: 'Fees saved', sub: 'ATMs abroad, FX, 3 wires', v: 215, col: UP, at: [2, .3] }],
      notes: [{ html: 'Way one costs over <b style="color:var(--down)">$6,000</b> a year to save $215', at: [2, 4], top: 250 }],
      beats: ['Way one: all hundred sixty thousand goes into checking. It qualifies, but at three point eight percent elsewhere, it would have earned about six thousand more a year.', 'Way two: she keeps twenty thousand in checking as a cushion, and invests a hundred forty thousand at J P Morgan. She still qualifies, and her idle cash costs only about seven hundred sixty a year.', 'The perks she uses, ATM and exchange fees abroad and three wires, save about two hundred fifteen a year. Way two keeps her money working, and still unlocks the perks.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'bank', h: 'Parking a fortune', p: 'At 0.01%, to reach a tier.', col: DN, at: 1 },
        { icon: 'x', h: 'Planning on Sapphire', p: 'Closed to new accounts.', col: DN, at: 2 },
        { icon: 'search', h: '"Everything counts"', p: '529s and DAFs don\'t.', col: DN, at: 3 },
        { icon: 'down', h: 'Forgetting markets move', p: 'A drop can bring the fee back.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Parking a large sum in near-zero checking just to reach a tier, and losing thousands a year of interest.', 'Planning around the seventy-five thousand dollar Sapphire tier. It is closed to new accounts.', 'Assuming every account counts. Five twenty-nine plans and donor-advised funds do not.', 'And forgetting that investments move. A market drop that pushes you under a hundred fifty thousand can bring the monthly fee back.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PERKS, <span style="color:var(--gold)">NOT IDLE CASH</span>',
      items: [{ icon: 'layers', h: 'Total, Premier Plus $15K, Private Client $150K, JPM $1M+', col: INFO },
        { icon: 'x', h: 'Sapphire Checking ($75K) is closed to new accounts', col: DN },
        { icon: 'candle', h: 'Qualifying investments count, so money can stay invested', col: UP },
        { icon: 'percent', h: 'Checking pays 0.01%: idle cash is the hidden price', col: GOLD }],
      beats: ['So, remember. For new customers, the tiers are Total Checking, Premier Plus at fifteen thousand, Private Client at a hundred fifty thousand, and J P Morgan Private Client at a million plus.', 'Sapphire Checking, at seventy-five thousand, is closed to new accounts.', 'Qualifying J P Morgan investments count toward the balance, so most of the money can stay invested.', 'And checking pays one hundredth of a percent. Idle cash is the hidden price of the perks.'] },
  ],
});
