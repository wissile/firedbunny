// Partners, kids and your number (Where Will You Live? · lesson 4). Restates the lesson (USDA, College Board figures as the lesson
// cites them; made-up couple). Checked: 58,000 + 2 × 15,000 + 2 × 1,100 × 12 = 114,400; 58,000 × 25 = 1.45M; 120,000 × 25 =
// 3.0M; 1.45M + 0.807M = 2.257M; 3.0M − 2.257M ≈ 743,000.
VIDEO({
  id: 'l-household', label: 'Where Will You Live? · Lesson 4', url: 'firedbunny.com/lessons/partners-kids-and-your-number',
  endLine: 'Plan your household\'s bump in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Where Will You Live? · lesson 4', title: ['PARTNERS, KIDS ', 'AND YOUR NUMBER'], size: 150,
      sub: 'Plan the bump, <span style="color:var(--gold)">not the peak forever</span>',
      beats: ['Children raise spending for about twenty years, then it falls.', 'Plan that bump on its own, instead of funding the peak forever.'] },

    { id: 'two', chap: 'Two adults, one plan', type: 'cards', head: 'TWO ADULTS, <span style="color:var(--gold)">ONE PLAN</span>',
      cards: [{ icon: 'layers', h: 'One budget', p: 'Both partners\' accounts. Two together spend less.', col: GOLD, at: [0, .3] },
        { icon: 'coin', h: 'A spousal IRA', p: 'A non-working spouse can contribute: $7,500 in 2026.', col: UP, at: [0, 3.4] },
        { icon: 'shield', h: 'Protect one income', p: 'Term life and disability insurance.', col: INFO, at: [1, .3] }],
      beats: ['Count both partners\' net worth and plan one shared budget. A partner with little or no pay can still save: a spousal IRA lets a non-working spouse contribute, based on the working spouse\'s pay.', 'And while the plan depends on one income, protect it with term life and disability insurance.'] },

    { id: 'bump', chap: 'The bump', type: 'versus', kick: 'Kid costs last roughly 18 to 22 years',
      left: { h: 'The peak forever', icon: 'x', col: DN, at: 0, items: ['Today\'s spending × 25', 'Daycare as a forever cost', 'Over-saves for decades'] },
      right: { h: 'A bump on its own', icon: 'check', col: UP, at: 1, items: ['Long-run spending × 25', 'Kid years from income, a 529, a side pot', 'College: $31K public, $65.5K private a year'] },
      beats: ['The USDA estimated roughly thirteen thousand dollars a year to raise a child, and childcare averaged about thirteen thousand two hundred in 2025. If you set your FIRE number at that peak, you over-save for the decades after they leave.', 'Instead, aim for long-run spending times twenty-five, and plan the kid years separately: from income while you work, a five twenty-nine plan, or a side pot.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · a couple spending $58,000 on themselves, with kids aged 1 and 3 · yearly spending', max: 160000, fmt: (v) => '$' + Math.round(v / 100) / 10 + 'K',
      items: [{ label: 'Today', sub: 'with daycare', v: 114400, col: DN, at: [0, .3] }, { label: 'Year 5', sub: 'childcare ends', v: 88000, col: GOLD, at: [1, .3] }, { label: 'Year 17', sub: 'two in college', v: 120000, col: DN, at: [1, 3] }, { label: 'Year 21+', sub: 'kids gone', v: 58000, col: UP, at: [2, .3] }],
      notes: [{ html: '$1.45M + $807K for the kid years = <b style="color:var(--up)">$2.26M</b>, not $3M: about $740,000 less', at: [3, .3], top: 250 }],
      beats: ['Today they spend about one hundred fourteen thousand four hundred: fifty-eight thousand for the adults, fifteen thousand per child, and childcare.', 'Childcare ends in four years, and spending falls to eighty-eight thousand. It rises again when college overlaps: about a hundred twenty thousand.', 'From year twenty-one, spending settles at fifty-eight thousand. Their long-run FIRE number is one point four five million.', 'The kid years add about eight hundred seven thousand in total. Funding the peak forever would need three million; the bump plan needs about two point two six million.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'heart', h: 'Toddler years forever', p: 'Daycare isn\'t your forever number.', col: DN, at: 1 },
        { icon: 'user', h: 'Ignoring a partner', p: 'Spousal IRA, spousal benefits.', col: DN, at: 2 },
        { icon: 'shield', h: 'No insurance', p: 'With one income carrying it all.', col: DN, at: 3 },
        { icon: 'book', h: 'College before retirement', p: 'College can be borrowed for.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Using today\'s spending, with toddlers in daycare, as your forever number.', 'Ignoring the partner with few work years. A spousal IRA and spousal Social Security both help.', 'Going without life or disability insurance while the plan rests on one income.', 'And saving for college before your own retirement. College can be borrowed for; retirement cannot.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'A <span style="color:var(--gold)">20-YEAR BUMP</span>',
      items: [{ icon: 'layers', h: 'One household budget, both records', col: GOLD },
        { icon: 'heart', h: 'Kid costs: a bump of about 20 years', col: UP },
        { icon: 'book', h: 'Childcare and college peak; a 529 helps', col: INFO },
        { icon: 'shield', h: 'Insure the income children depend on', col: VIOLET }],
      beats: ['So, remember. Plan as a household: one budget, both partners\' accounts, and both Social Security records.', 'Kid costs are a bump of about twenty years. Fund it separately from your long-run number.', 'Childcare and college are the two biggest peaks, and a five twenty-nine helps with the second.', 'And protect the plan with insurance while children depend on your income.'] },
  ],
});
