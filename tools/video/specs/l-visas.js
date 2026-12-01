// Visas for early retirees (Where Will You Live? · lesson 5). Restates the lesson (amounts as the lesson reports them; confirm with
// consulates). Checked: 36,000 EUR ÷ 12 ≈ 3,000 EUR ≈ 3,370 USD a month (lesson's rate); 70,000 USD ≈ 62,000 EUR.
VIDEO({
  id: 'l-visas', label: 'Where Will You Live? · Lesson 5', url: 'firedbunny.com/lessons/visas-for-early-retirees',
  endLine: 'Check each route in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Where Will You Live? · lesson 5', title: ['VISAS FOR ', 'EARLY RETIREES'], size: 170,
      sub: 'Longer than a tourist stay?<br>You need <span style="color:var(--gold)">a residence visa</span>',
      beats: ['To live abroad longer than a tourist stay, you need a residence visa.', 'Most retiree visas ask for steady passive income, or savings.'] },

    { id: 'kinds', chap: 'The visas retirees use', type: 'cards', head: 'THE VISAS <span style="color:var(--gold)">RETIREES USE</span>', perRow: 4, height: 420,
      cards: [{ icon: 'cash', h: 'Passive income', p: 'Portugal D7, Spain non-lucrative, France visitor.', col: UP, at: [1, .3] },
        { icon: 'shield', h: 'Pensioner', p: 'A lifetime pension: wait for Social Security.', col: GOLD, at: [1, 4] },
        { icon: 'bank', h: 'Savings or deposit', p: 'Spain, Mexico, Costa Rica, Thailand.', col: INFO, at: [2, .3] },
        { icon: 'x', h: 'Digital nomad', p: 'Needs work income: rarely fits.', col: DN, at: [2, 3.4] }],
      beats: ['Americans can visit Europe\'s Schengen area for up to ninety days in any hundred eighty. Living there longer needs a residence visa, and overstaying brings fines and bans.', 'Passive income visas accept dividends, interest, rent or pensions. Pensioner visas generally need a lifetime pension, so if you stop at forty-five, you wait for Social Security.', 'Savings and deposit routes accept money in the bank. Digital nomad visas need work income, so they usually do not fit a retired person.'] },

    { id: 'asks', chap: 'What every application asks', type: 'cards', head: 'WHAT EVERY <span style="color:var(--gold)">APPLICATION ASKS</span>',
      cards: [{ icon: 'receipt', h: 'Proof and papers', p: 'Bank statements, insurance, a record check, apostilles.', col: INFO, at: [0, .3] },
        { icon: 'cal', h: 'Renewals', p: 'Many require minimum time in the country.', col: GOLD, at: [0, 4] },
        { icon: 'warn', h: 'Tax residency', p: 'Living there usually makes you a tax resident.', col: DN, at: [1, .3] }],
      beats: ['Proof of income or savings, often six to twelve months of statements, health insurance, a criminal record check, and documents with official stamps and translations. Most permits must be renewed.', 'And living somewhere most of the year usually makes you a tax resident there, while the U S keeps taxing you as a citizen.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · a couple at 52 · $3,200 a month of dividends and rent · $70,000 cash · reported amounts',
      steps: [{ n: 'SPAIN', h: 'Likely, with savings', p: '€36,000 a year, or a year of funds.', col: UP, at: [0, .3] },
        { n: 'PORTUGAL', h: 'Likely', p: 'D7: roughly $1,550 a month for two.', col: UP, at: [1, .3] },
        { n: 'COSTA RICA', h: 'Rentista now', p: '$2,500 a month, or a $60,000 deposit.', col: GOLD, at: [2, .3] },
        { n: 'ASIA, MEXICO', h: 'Within reach', p: 'Thailand ≈ 800,000 baht; Mexico by balance.', col: INFO, at: [3, .3] }],
      beats: ['Spain\'s non-lucrative visa asks a couple for thirty-six thousand euros a year. Their income is a little short, but proof of sufficient funds for the first year likely qualifies them.', 'Portugal\'s D seven is reported at roughly fifteen fifty a month for a couple, so they likely qualify.', 'Pensioner visas would wait for Social Security, but Costa Rica\'s rentista route could work now.', 'Thailand\'s retirement visa and Mexico\'s balance test also look within reach. They confirm every figure with the consulates.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'A nomad visa, retired', p: 'Needs work income.', col: DN, at: 1 },
        { icon: 'cash', h: 'Withdrawals as income', p: 'Read exactly what counts.', col: DN, at: 2 },
        { icon: 'receipt', h: 'Forgetting tax residency', p: 'It usually comes with it.', col: DN, at: 3 },
        { icon: 'book', h: 'Blog figures', p: 'Amounts change every year.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Planning around a digital nomad visa after you stop working.', 'Counting portfolio withdrawals as income, when a visa wants a pension or regular payments.', 'Forgetting that becoming a resident usually makes you a tax resident too.', 'And relying on blog figures. Amounts change, and each consulate can add its own rules.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'CHECK <span style="color:var(--gold)">THE CONSULATE</span>',
      items: [{ icon: 'cal', h: 'Tourist stays are short; living needs a residence visa', col: INFO },
        { icon: 'cash', h: 'Passive income visas fit most early retirees', col: UP },
        { icon: 'bank', h: 'Savings and deposit routes, when income is low', col: GOLD },
        { icon: 'search', h: 'Confirm amounts on the official consulate page', col: VIOLET }],
      beats: ['So, remember. Tourist stays are short. Living abroad needs a residence visa.', 'Passive income visas fit most early retirees; pensioner visas wait for Social Security.', 'Savings and deposit routes can work when your income is low.', 'And always confirm the current amount on the official consulate page.'] },
  ],
});
