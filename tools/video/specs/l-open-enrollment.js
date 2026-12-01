// Open enrollment: pick the right plan (Company Benefits · lesson 8). Restates the lesson (2026 limits; 2027 HSA limits).
// Example: the Lees, $4,000 of expected bills. Checked: 3,500 + 20% × 500 = 3,600; 3,000 + 3,600 − 1,000 = 5,600; 2,600 ×
// 29.65% = 771 → 4,830; 1,000 + 20% × 3,000 = 1,600; 6,500 + 1,600 = 8,100 − 474 = 7,630; worst 3,000 + 10,000 − 1,000 =
// 12,000 vs 6,500 + 7,000 = 13,500; 7,630 − 4,830 = 2,800.
VIDEO({
  id: 'l-open-enrollment', label: 'Company Benefits · Lesson 8', url: 'firedbunny.com/lessons/open-enrollment-pick-the-right-plan',
  endLine: 'Compare plans with the calculator in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Company Benefits · lesson 8', title: ['OPEN ENROLLMENT: ', 'PICK THE RIGHT PLAN'], size: 128,
      sub: 'A one-hour review that <span style="color:var(--gold)">pays better</span><br>than almost anything else',
      beats: ['Once a year, you choose benefits worth thousands of dollars.', 'A one-hour review pays better than almost anything else you do.'] },

    { id: 'health', chap: 'The health plan', type: 'formula', kick: 'The yearly window, usually in the fall · in fall 2026, you choose 2027 benefits', label: 'Compare total cost, not the premium',
      formula: 'PREMIUMS + BILLS − HSA MONEY − TAX SAVED', fsize: 92,
      lines: [{ html: 'And the worst case: premiums + the out-of-pocket maximum', at: [1, .3] }, { html: 'Check that your doctors are in network', at: [1, 3.4] }],
      beats: ['Open enrollment is the yearly window to choose next year\'s benefits. Outside it, most choices are locked, unless you have a life event like marriage or a baby. For the health plan, add up your premiums and your expected share of bills.', 'Then subtract any employer HSA deposit and the tax you save, and check the worst case: premiums plus the out-of-pocket maximum. A high-deductible plan with an HSA often wins in healthy years.'] },

    { id: 'pretax', chap: 'Pre-tax accounts', type: 'cards', head: 'PRE-TAX <span style="color:var(--gold)">ACCOUNTS</span> · 2026', perRow: 4, height: 420,
      cards: [{ icon: 'heart', h: 'HSA', p: '$4,400 self, $8,750 family. Keeps growing.', col: UP, at: [0, .3] },
        { icon: 'receipt', h: 'Health FSA', p: 'Up to $3,400. Mostly use it or lose it.', col: GOLD, at: [0, 2.6] },
        { icon: 'user', h: 'Dependent care FSA', p: 'Up to $7,500 per household, up from $5,000.', col: INFO, at: [1, .3] },
        { icon: 'globe', h: 'Commuter', p: 'Up to $340 a month each, transit and parking.', col: VIOLET, at: [1, 3] }],
      beats: ['The HSA, with a high-deductible plan, keeps growing. A health FSA allows up to thirty-four hundred dollars for predictable costs, but is mostly use it or lose it.', 'The dependent care FSA now allows seventy-five hundred per household for child care while you work. And commuter benefits cover transit and parking, pre-tax.'] },

    { id: 'more', chap: 'Insurance and the rest', type: 'cards', head: 'INSURANCE, MONEY <span style="color:var(--gold)">AND BENEFICIARIES</span>',
      cards: [{ icon: 'shield', h: 'Life and disability', p: 'Free life is often 1–2× salary. Families need more.', col: INFO, at: [0, .3] },
        { icon: 'percent', h: 'Money benefits', p: 'The full 401(k) match. The ESPP window.', col: UP, at: [0, 3.4] },
        { icon: 'user', h: 'Beneficiaries', p: 'These forms override your will. Check yearly.', col: GOLD, at: [1, .3] }],
      beats: ['Review life and disability coverage: free life cover is often one or two times salary, and families usually need more. Check that your four oh one K rate still gets the full match, and enroll in the ESPP if there is one.', 'And check who is named on your four oh one K, HSA and life insurance. These forms override your will, so update them after a marriage, divorce or birth.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · the Lees pick a 2027 family plan, expecting $4,000 of bills · all-in cost', max: 16000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'HDHP, expected', sub: '$3,000 premiums, $1,000 HSA gift', v: 4830, col: UP, at: [0, .4] }, { label: 'PPO, expected', sub: '$6,500 premiums', v: 7630, col: GOLD, at: [1, .3] }, { label: 'HDHP, worst case', sub: '', v: 12000, col: '#3a6a58', at: [2, .3] }, { label: 'PPO, worst case', sub: '', v: 13500, col: DN, at: [2, 1.6] }],
      notes: [{ html: 'The HDHP costs about <b style="color:var(--up)">$2,800 less</b> expected, and less in the worst case too', at: [3, .3], top: 250 }],
      beats: ['The high-deductible plan: thirty-six hundred of bills, plus three thousand of premiums, minus a thousand dollar employer HSA deposit. Paying the rest from the HSA with pre-tax money saves about seven seventy: about forty-eight hundred all-in.', 'The PPO: sixteen hundred of bills plus sixty-five hundred of premiums, minus FSA tax savings: about seventy-six hundred.', 'In the worst case, the HDHP costs twelve thousand, and the PPO thirteen thousand five hundred.', 'So the high-deductible plan costs about twenty-eight hundred less in their expected year, and less in the worst case too.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'scale', h: 'The lowest premium', p: 'Add up the total instead.', col: DN, at: 1 },
        { icon: 'clock', h: 'Rolling over', p: 'Plans and families change.', col: DN, at: 2 },
        { icon: 'receipt', h: 'An oversized FSA', p: 'You lose the rest.', col: DN, at: 3 },
        { icon: 'user', h: 'Old beneficiaries', p: 'After marriage, divorce, a child.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Picking the plan with the lowest premium, or the lowest deductible, without adding up the total.', 'Letting benefits roll over without checking. Prices, plans and your family change every year.', 'Putting more in a health FSA than you will spend, and losing the rest.', 'And never updating beneficiaries after a marriage, divorce or new child.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ONE HOUR, <span style="color:var(--gold)">ONCE A YEAR</span>',
      items: [{ icon: 'scale', h: 'Premiums + bills + worst case − HSA money − tax saved', col: GOLD },
        { icon: 'receipt', h: 'HSA, health FSA, dependent care FSA ($7,500)', col: UP },
        { icon: 'shield', h: 'Life, disability, the 401(k) match, the ESPP', col: INFO },
        { icon: 'user', h: 'Check beneficiary forms every year', col: VIOLET }],
      beats: ['So, remember. Compare plans on premiums, plus expected bills, plus the worst case, minus HSA money and tax savings.', 'Use the HSA, health FSA and dependent care FSA to pay predictable costs with pre-tax money.', 'Review life and disability coverage, your four oh one K rate and ESPP enrollment at the same time.', 'And check beneficiary forms every year.'] },
  ],
});
