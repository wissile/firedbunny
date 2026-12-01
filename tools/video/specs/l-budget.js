// Build a monthly budget (Money Foundations · lesson 1). Restates the lesson (years-to-FI from the lesson's tool: start from
// zero, 5% real return, 4% withdrawals). Example: $9,000 take-home. Checked: 2,600 + 900 + 350 + 700 + 350 + 300 = 5,200
// (58%); wants 2,500 (28%); 9,000 − 7,700 = 1,300 (14%); + 600 + 400 = 2,300 (26%).
VIDEO({
  id: 'l-budget', label: 'Money Foundations · Lesson 1', url: 'firedbunny.com/lessons/build-a-monthly-budget',
  endLine: 'Build your own budget with the tool in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Money Foundations · lesson 1', title: ['BUILD A ', 'MONTHLY BUDGET'], size: 180,
      sub: 'The share of your pay you save<br>decides <span style="color:var(--gold)">how many years you work</span>',
      beats: ['Early retirement starts with a monthly budget.', 'The share of your pay you save decides how many years you have to work.'] },

    { id: 'buckets', chap: 'Three buckets', type: 'donut', kick: 'Start from take-home pay · the 50/30/20 starting point', center: 'TAKE-HOME',
      parts: [{ label: 'Needs', v: 50, show: 'about 50%', col: INFO, at: [0, 4], p: 'Rent, groceries, utilities, insurance, transport.' },
        { label: 'Wants', v: 30, show: 'about 30%', col: GOLD, at: [1, .3], p: 'Eating out, travel, shopping, hobbies.' },
        { label: 'Saving', v: 20, show: 'about 20%', col: UP, at: [2, .3], p: 'Early retirees often save 40% to 60%.' }],
      beats: ['Budget from the money that actually lands in your checking account, after taxes and insurance. Needs are bills you must pay to live and work: rent, groceries, utilities, insurance, transport and minimum debt payments.', 'Wants make life better, but could stop tomorrow: eating out, travel, shopping, hobbies, most subscriptions.', 'And saving is money for your future self. The fifty-thirty-twenty rule is a popular starting point. People who retire early often save forty to sixty percent.'] },

    { id: 'first', chap: 'Pay yourself first', type: 'formula', kick: 'Saving whatever is left at month-end rarely works', label: 'On payday',
      formula: 'SAVE FIRST, THEN SPEND THE REST', fsize: 104,
      lines: [{ html: 'An automatic transfer the day your pay arrives', at: [0, 3] }, { html: 'Start small: +1 point a month, or save half of every raise', at: [1, .3] }],
      beats: ['Set an automatic transfer to savings and investments for the day your pay arrives, then spend what is left. Saving whatever remains at the end of the month rarely works, because there is rarely anything left.', 'Start small if you need to, and raise it by one percentage point a month, or save half of every raise.'] },

    { id: 'years', chap: 'The savings rate', type: 'bars', kick: 'Years of work, from zero · 5% a year after inflation · living on 4% of savings (the lesson\'s tool)', max: 60, fmt: (v) => Math.round(v) + ' yrs',
      items: [{ label: 'Save 10%', v: 51, col: '#56627e', at: [0, 4] }, { label: 'Save 20%', v: 37, col: INFO, at: [1, .3] }, { label: 'Save 30%', v: 28, col: GOLD, at: [1, 1.4] }, { label: 'Save 50%', v: 17, col: UP, at: [1, 2.6] }, { label: 'Save 65%', v: 10, col: UP, at: [1, 3.8] }],
      notes: [{ html: 'Two people with the same savings rate need about the <b style="color:var(--gold)">same years</b>', at: [2, .3], top: 250 }],
      beats: ['Saving more does two things at once: the pile grows faster, and the lifestyle it must pay for gets smaller. Save ten percent of take-home pay, and it takes about fifty-one years.', 'Twenty percent: about thirty-seven. Thirty percent: about twenty-eight. Fifty percent: about seventeen. Sixty-five percent: about ten.', 'Your income matters less than you would think. Two people with the same savings rate need about the same number of years.'] },

    { id: 'methods', chap: 'Pick a method', type: 'cards', head: 'PICK A METHOD <span style="color:var(--gold)">YOU WILL KEEP</span>', perRow: 4, height: 400,
      cards: [{ icon: 'pie', h: '50/30/20', p: 'Three buckets, little tracking.', col: INFO, at: [0, .3] },
        { icon: 'check', h: 'Zero-based', p: 'Every dollar gets a job. More control.', col: GOLD, at: [0, 2.4] },
        { icon: 'up', h: 'Pay yourself first', p: 'Automate saving, spend the rest freely.', col: UP, at: [0, 4.6] },
        { icon: 'layers', h: 'Envelopes', p: 'For categories that run over.', col: VIOLET, at: [1, .3] }],
      beats: ['Pick a method you will keep. Fifty-thirty-twenty: three buckets, little tracking. Zero-based: every dollar gets a job before the month starts. Or pay yourself first only: automate saving, then spend the rest freely.', 'Envelopes give fixed amounts to categories that tend to run over. And fix the big three first: housing, transport and food are most of a typical budget.'] },

    { id: 'couple', chap: 'Example', type: 'bars', kick: 'Example · a couple\'s $9,000 take-home month', max: 7000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Needs', sub: '58% · rent $2,600', v: 5200, col: INFO, at: [0, .4] }, { label: 'Wants', sub: '28%', v: 2500, col: GOLD, at: [0, 3.4] }, { label: 'Saving', sub: '14% · ≈ 44 years to FI', v: 1300, col: UP, at: [1, .3] }],
      notes: [{ html: '$600 less on wants, $400 less on needs: saving <b style="color:var(--up)">$2,300</b>, or 26%', at: [2, .3], top: 250 }],
      beats: ['Needs come to fifty-two hundred dollars, fifty-eight percent of take-home pay, with rent at twenty-six hundred. Wants take twenty-five hundred, or twenty-eight percent.', 'That leaves thirteen hundred a month for saving: a fourteen percent savings rate. At that pace, financial independence is about forty-four years away.', 'They move six hundred out of wants, and save four hundred on needs by switching car insurance and phone plans. Saving rises to twenty-three hundred a month, twenty-six percent, which cuts the road to about thirty-one years.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Budgeting gross pay', p: 'Use what reaches the bank.', col: DN, at: 1 },
        { icon: 'clock', h: 'Saving what\'s left', p: 'Usually nothing. Automate first.', col: DN, at: 2 },
        { icon: 'lock', h: 'Too tight', p: 'Leave room for fun and surprises.', col: DN, at: 3 },
        { icon: 'up', h: 'Lifestyle creep', p: 'Spending rises with every raise.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Budgeting from gross pay instead of take-home pay, so the plan never matches what reaches the bank account.', 'Saving whatever is left at the end of the month. There is usually nothing left, so automate saving first.', 'Making the budget so tight it breaks in week two. Leave room for fun, and for irregular costs like gifts and car repairs.', 'And letting spending rise with every raise, so the savings rate never moves.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'YOUR RATE <span style="color:var(--gold)">SETS THE DATE</span>',
      items: [{ icon: 'pie', h: 'Take-home pay, in three buckets: needs, wants, saving', col: INFO },
        { icon: 'percent', h: '50/30/20 to start. Early retirees often save 40% to 60%.', col: GOLD },
        { icon: 'clock', h: 'Your savings rate sets how many years you work', col: UP },
        { icon: 'house', h: 'Pay yourself first. Fix housing, transport and food first.', col: VIOLET }],
      beats: ['So, remember. Budget from take-home pay, in three buckets: needs, wants and saving.', 'Fifty-thirty-twenty is a starting point. Early retirees often save forty to sixty percent.', 'Your savings rate, more than your income, sets how many years you work.', 'Pay yourself first, on payday. And fix housing, transport and food before small habits.'] },
  ],
});
