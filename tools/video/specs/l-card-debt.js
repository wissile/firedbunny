// Credit card debt: get out, stay out (Debt & Credit · lesson 2). Restates the lesson (August 2026 average APR; payoff figures
// from the lesson's widget). Checked: 29,200 − 5,410 = 23,790; 29,200 − 5,660 = 23,540; 5,660 − 5,410 = 250 (≈ 240 in the
// lesson's rounding).
VIDEO({
  id: 'l-card-debt', label: 'Debt & Credit · Lesson 2', url: 'firedbunny.com/lessons/credit-card-debt-get-out-stay-out',
  endLine: 'Plan your own payoff in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Debt & Credit · lesson 2', title: ['CREDIT CARD DEBT: ', 'GET OUT, STAY OUT'], size: 131,
      sub: 'Paying it off is a <span style="color:var(--gold)">guaranteed return</span>',
      beats: ['Card interest runs above twenty percent.', 'Paying it off is a guaranteed return no investment can match.'] },

    { id: 'goal', chap: 'The goal', type: 'formula', kick: 'Pay the full statement balance every month, and you pay no interest', label: 'Accounts charged interest, August 2026',
      formula: 'AVERAGE APR 22.36%', fsize: 130,
      lines: [{ html: 'Paying off a 22% card = a guaranteed 22% return', at: [0, 4] }, { html: 'The exception to keep: your <b style="color:var(--gold)">401(k) match</b>', at: [1, .3] }],
      beats: ['Use cards for convenience and rewards, then pay the full statement balance every month, and you pay no interest at all. Carry a balance, and the rate is brutal: twenty-two point three six percent on average. Paying it off is like earning a guaranteed twenty-two percent.', 'The one thing worth keeping while you pay down cards is your four oh one K match, an instant fifty to a hundred percent return.'] },

    { id: 'minimum', chap: 'The minimum trap', type: 'bars', kick: '$5,000 at 22.36% · the minimum = interest + 1% of the balance', max: 10000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Minimum only', sub: 'about 19 years', v: 8100, col: DN, at: [0, 2] }, { label: '$200 a month', sub: 'under 3 years', v: 1800, col: UP, at: [1, .3] }],
      beats: ['Many cards set the minimum at the month\'s interest plus one percent of the balance. On five thousand dollars, paying only that takes about nineteen years, and costs about eighty-one hundred in interest.', 'A fixed two hundred a month clears it in under three years, for about eighteen hundred.'] },

    { id: 'methods', chap: 'Avalanche or snowball', type: 'versus', kick: 'Pay minimums on everything, then the extra goes to one card',
      left: { h: 'Avalanche', icon: 'percent', col: GOLD, at: 0, items: ['The highest APR first', 'Always saves the most interest'] },
      right: { h: 'Snowball', icon: 'up', col: INFO, at: 1, items: ['The smallest balance first', 'A faster first win', 'The plan you keep is the best one'] },
      beats: ['Avalanche: pay minimums on everything, then put every extra dollar on the highest APR. It always saves the most interest.', 'Snowball: put the extra on the smallest balance first. You clear a card sooner, and that win keeps many people going. Both roll each paid-off card\'s payment into the next.'] },

    { id: 'plan', chap: 'A plan that sticks', type: 'timeline', kick: 'A plan that sticks',
      steps: [{ n: '01', h: 'Stop adding', p: 'Out of your phone wallet and stores.', col: DN, at: [0, .3] },
        { n: '02', h: '$500–1,000 cushion', p: 'So a flat tire stays off the card.', col: GOLD, at: [0, 2.6] },
        { n: '03', h: 'List and pick', p: 'Balances, APRs, minimums.', col: INFO, at: [1, .3] },
        { n: '04', h: 'Automate', p: 'A fixed payment above the minimums.', col: UP, at: [1, 2.4] },
        { n: '05', h: 'Cut the rate', p: 'A 0% transfer, or ask the issuer.', col: VIOLET, at: [1, 4.4] }],
      beats: ['Stop adding: take the card out of your phone wallet and online stores. Build a small cushion, so a flat tire does not land on the card again.', 'List every debt with its balance, APR and minimum, and pick a method. Automate a fixed payment above the minimums. And stop the interest: move the balance to a zero percent card if you qualify, or ask the issuer for a lower rate.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · three cards, $15,500 · 19.9%, 29.99% and 24.24% APR · total interest', max: 35000, fmt: (v) => '$' + Math.round(v).toLocaleString('en-US'),
      items: [{ label: 'Minimums only', sub: 'about 24½ years', v: 29200, col: DN, at: [0, .4] }, { label: 'Avalanche, $700/mo', sub: 'debt-free in 30 months', v: 5410, col: GOLD, at: [1, .3] }, { label: 'Snowball, $700/mo', sub: '31 months · first win month 6', v: 5660, col: INFO, at: [2, .3] }],
      notes: [{ html: 'Either plan saves about <b style="color:var(--up)">$23,500 to $23,800</b>', at: [3, .3], top: 250 }],
      beats: ['Paying only the minimums, the debt takes about twenty-four and a half years to clear, and costs about twenty-nine thousand two hundred in interest.', 'Avalanche, with seven hundred a month, pays the twenty-nine point nine nine percent card first. Debt-free in thirty months, for about fifty-four hundred of interest.', 'Snowball pays the twelve hundred dollar card first, gone in month six. Debt-free in thirty-one months, for about fifty-seven hundred. Avalanche saves a bit more, and snowball gives a first win nine months sooner.', 'Either plan saves about twenty-three and a half thousand dollars, compared with paying only the minimums.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Only the minimum', p: 'Most of it is interest.', col: DN, at: 1 },
        { icon: 'candle', h: 'Investing at 22% debt', p: 'Pay the card. Keep the match.', col: DN, at: 2 },
        { icon: 'layers', h: 'Consolidate, then reuse', p: 'Two debts instead of one.', col: DN, at: 3 },
        { icon: 'warn', h: 'No cushion', p: 'Every surprise goes back on.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Paying only the minimum. Most of each payment goes to interest, and the balance barely moves.', 'Investing in a taxable account while carrying a twenty-two percent card. Pay the card first, and keep only the four oh one K match going.', 'Paying off cards with a consolidation loan, then using the cards again.', 'And having no cash cushion, so every surprise bill goes right back on the card.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'GET OUT, <span style="color:var(--gold)">STAY OUT</span>',
      items: [{ icon: 'check', h: 'Pay the full statement balance and never pay interest', col: UP },
        { icon: 'percent', h: 'Paying off a 22% card is a guaranteed 22% return', col: GOLD },
        { icon: 'scale', h: 'Avalanche saves the most. Snowball wins faster.', col: INFO },
        { icon: 'sliders', h: 'Automate a fixed payment, and stop adding charges', col: VIOLET }],
      beats: ['So, remember. Pay the full statement balance every month, and you never pay card interest.', 'Paying off a twenty-two percent card is a guaranteed twenty-two percent return.', 'Avalanche, highest APR first, saves the most. Snowball, smallest balance first, gives faster wins.', 'And automate a fixed payment above the minimums, and stop adding new charges.'] },
  ],
});
