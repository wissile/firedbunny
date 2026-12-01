// Wills, beneficiaries and trusts (Protect What You Build · lesson 2). Restates the lesson (2026 exemption $15M, gift $19,000;
// made-up family). Checked: 150,000 + 60,000 = 210,000 to probate.
VIDEO({
  id: 'l-estate', label: 'Protect What You Build · Lesson 2', url: 'firedbunny.com/lessons/wills-beneficiaries-and-trusts',
  endLine: 'Check every road in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Protect What You Build · lesson 2', title: ['WILLS, BENEFICIARIES ', 'AND TRUSTS'], size: 128,
      sub: 'Most money passes by <span style="color:var(--gold)">beneficiary forms</span>',
      beats: ['Most money passes by beneficiary forms, not your will.', 'Keep the forms current, then use a will or trust for everything else.'] },

    { id: 'roads', chap: 'The roads money takes', type: 'cards', head: 'THE ROADS <span style="color:var(--gold)">MONEY TAKES</span>', perRow: 4, height: 420,
      cards: [{ icon: 'receipt', h: 'Beneficiary form', p: '401(k), IRA, HSA, life insurance.', col: GOLD, at: [0, .3] },
        { icon: 'bank', h: 'TOD and POD', p: 'Bank and brokerage accounts name heirs too.', col: INFO, at: [0, 3.4] },
        { icon: 'user', h: 'Joint ownership', p: 'The survivor simply keeps it.', col: UP, at: [0, 6] },
        { icon: 'book', h: 'The will', p: 'Everything else, through probate.', col: DN, at: [1, .3] }],
      beats: ['Retirement accounts and life insurance go to whoever is named on the form. Bank and brokerage accounts can name heirs the same way, payable or transfer on death. Jointly owned property simply stays with the other owner.', 'Everything else goes through your will, and the court process called probate. With no will, state law decides.'] },

    { id: 'forms', chap: 'Forms beat the will', type: 'cards', head: 'THE FORM <span style="color:var(--down)">BEATS THE WILL</span>',
      cards: [{ icon: 'cal', h: 'Review after life events', p: 'Marriage, divorce, birth or death.', col: GOLD, at: [0, .3] },
        { icon: 'layers', h: 'Primary and contingent', p: 'A backup on every account.', col: INFO, at: [0, 4] },
        { icon: 'heart', h: 'Not minors directly', p: 'A trust or UTMA custodian. Never "my estate".', col: UP, at: [1, .3] }],
      beats: ['If your will says everything to your spouse, but an old IRA form names your sister, your sister gets the IRA. Review every form after a marriage, divorce, birth or death, and name a backup beneficiary on each.', 'Minors cannot take money directly: name a trust or a custodian. And avoid naming your estate.'] },

    { id: 'docs', chap: 'Will, trust, powers', type: 'cards', head: 'THE <span style="color:var(--gold)">DOCUMENTS</span>', perRow: 4, height: 420,
      cards: [{ icon: 'heart', h: 'Will', p: 'Names guardians for your children, and an executor.', col: GOLD, at: [0, .3] },
        { icon: 'lock', h: 'Living trust', p: 'Skips probate, privately. Only if funded.', col: INFO, at: [0, 4] },
        { icon: 'user', h: 'Power of attorney', p: 'Someone to pay bills if you can\'t.', col: UP, at: [1, .3] },
        { icon: 'shield', h: 'Health directive', p: 'Who speaks with doctors. A HIPAA release.', col: VIOLET, at: [1, 2.6] }],
      beats: ['With young children, the most important line in a will names their guardian. A revocable living trust skips probate and keeps things private, but only for assets you actually retitle into it.', 'And while you are alive: a durable power of attorney, and a healthcare directive. Without them, your family may need a court-ordered guardianship.'] },

    { id: 'tax', lsize: 33, chap: 'Taxes at death', type: 'formula', kick: 'Taxes at death · 2026', label: 'Federal estate and gift tax exemption, per person',
      formula: '$15,000,000', fsize: 150,
      lines: [{ html: 'Gifts up to $19,000 per person a year: no return needed', at: [0, 4] }, { html: 'Taxable stocks: a <b style="color:var(--up)">step-up</b> in basis · inherited IRAs: emptied within 10 years', at: [1, .3] }],
      beats: ['The federal estate tax exemption is fifteen million dollars per person in 2026, so very few estates owe it. Some states have much lower thresholds.', 'Stocks inherited in a taxable account get a step-up in basis. Inherited traditional IRAs are taxed as income, and most non-spouse heirs must empty them within ten years.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · Dan, 52, remarried · made-up',
      steps: [{ n: 'WILL', h: 'Split three ways', p: 'His wife Maya and two children.', col: INFO, at: [0, .3] },
        { n: 'FORM', h: '$300,000 to his ex', p: 'Work life insurance, signed 2009.', col: DN, at: [1, .3] },
        { n: 'PROBATE', h: '$210,000 stuck', p: 'Brokerage and bank: no TOD, no POD.', col: DN, at: [2, .3] },
        { n: 'FIX', h: 'An afternoon', p: 'New forms, TOD and POD, a talk about the 401(k).', col: UP, at: [3, .3] }],
      beats: ['Dan\'s new will splits everything between his wife, Maya, and his two children from his first marriage.', 'But his work life insurance form, signed in 2009, still names his ex-wife. Workplace plans pay whoever the form names.', 'And his brokerage and bank accounts have no transfer-on-death, so two hundred ten thousand goes through probate.', 'The fix takes an afternoon: a new form naming Maya and a trust for the children, transfer-on-death on the accounts. Then the will only handles the leftovers.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Old forms', p: 'The form wins over the will.', col: DN, at: 1 },
        { icon: 'heart', h: 'Children named directly', p: 'Use a trust or custodian.', col: DN, at: 2 },
        { icon: 'lock', h: 'An unfunded trust', p: 'Probate anyway.', col: DN, at: 3 },
        { icon: 'user', h: 'Only planning for death', p: 'Skipping power of attorney.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Never updating beneficiary forms after a divorce, marriage or new child.', 'Naming young children directly as beneficiaries, instead of a trust or custodian.', 'Paying for a living trust, and never retitling accounts and the home into it.', 'And planning only for death, skipping the power of attorney and healthcare directive.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'THE FORMS <span style="color:var(--gold)">DECIDE</span>',
      items: [{ icon: 'receipt', h: 'Forms, TOD, POD and joint ownership decide most of it', col: GOLD },
        { icon: 'heart', h: 'A will names guardians, and handles the rest', col: UP },
        { icon: 'lock', h: 'A funded living trust skips probate', col: INFO },
        { icon: 'scale', h: '$15 million exemption: focus on paperwork', col: VIOLET }],
      beats: ['So, remember. Beneficiary forms, transfer-on-death and joint ownership decide most of where money goes. Check them every year.', 'A will names guardians for your children, and handles whatever has no other road.', 'A funded revocable living trust skips probate and keeps things private.', 'And with a fifteen million dollar exemption, most families should focus on paperwork, not estate tax.'] },
  ],
});
