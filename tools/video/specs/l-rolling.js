// Rolling options (Options & the Wheel · lesson 10). Example from the lesson: sold a $57.50 put for $0.95 with DEMO at $60; with
// 7 days left DEMO is $54; buying back costs $3.60 (closing loses $2.65 = $265); roll out: sell a $57.50 put 42 days out for
// $4.55 = $95 net credit for 35 more days; total kept $0.95 − $3.60 + $4.55 = $1.90; cost if assigned $55.60. Down and out to a
// $55 put for about $2.95 = $65 debit.
VIDEO({
  id: 'l-rolling', label: 'Options & the Wheel · Lesson 10', url: 'firedbunny.com/lessons/rolling-options',
  endLine: 'Try different rolls in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Options & the Wheel · lesson 10', title: ['ROLLING ', 'OPTIONS'], size: 200,
      sub: 'It buys <span style="color:var(--gold)">time</span>.<br>It does not erase risk.',
      beats: ['A roll is two trades: closing the option you sold, and selling a new one.', 'So judge the new trade on its own merits.'] },

    { id: 'choices', chap: 'Three choices', type: 'cards', head: 'YOUR PUT IS <span style="color:var(--down)">IN TROUBLE</span>',
      cards: [{ icon: 'pie', h: 'Let it run', p: 'And probably be assigned the shares.', col: INFO, at: [0, 3] },
        { icon: 'x', h: 'Buy it back', p: 'And take the loss.', col: DN, at: [0, 5] },
        { icon: 'cal', h: 'Roll', p: 'Buy it back and, in the same order, sell a new put with a later expiration.', col: GOLD, at: [0, 6.6] }],
      beats: ['Say you sold a put, and the stock has fallen toward or below your strike. You can let it run and probably be assigned, buy it back and take the loss, or roll: buy it back, and in the same order, sell a new put with a later expiration.'] },

    { id: 'credit', chap: 'Credit or debit', type: 'versus', kick: 'What the roll pays or costs',
      left: { h: 'Net credit', icon: 'coin', col: UP, at: 0, items: ['The new option pays more than the old one costs', 'Usually, because it has more time left'] },
      right: { h: 'Net debit', icon: 'receipt', col: DN, at: 1, items: ['The new option pays less', 'You are paying to keep the trade alive'] },
      beats: ['The new option usually pays more than the old one costs to buy back, because it has more time left. That difference is a net credit.', 'If the new option pays less, the roll is a net debit: you are paying to keep the trade alive.'] },

    { id: 'kinds', chap: 'Kinds of roll', type: 'cards', head: 'THREE <span style="color:var(--gold)">COMMON ROLLS</span>',
      cards: [{ icon: 'cal', h: 'Out', p: 'Same strike, later date. Most premium, same risk.', col: GOLD, at: [0, .4] },
        { icon: 'down', h: 'Down and out', p: 'Puts: a lower strike, later date. Buy cheaper if assigned, but less premium.', col: INFO, at: [0, 3.4] },
        { icon: 'up', h: 'Up and out', p: 'Covered calls: a higher strike, later date. More room to rise, less premium.', col: UP, at: [1, .3] }],
      beats: ['The common versions. Out: the same strike, a later date. Most premium, same risk. Down and out, for puts: a lower strike, a later date. You would buy cheaper if assigned, but the new put pays less.', 'And up and out, for covered calls: a higher strike, a later date. More room for the stock to rise, but less premium.'] },

    { id: 'example', chap: 'Example', type: 'formula', kick: 'Example · rolling a $57.50 put on DEMO out · DEMO is a made-up stock', label: 'Keep score with total premium kept',
      formula: 'DEMO $54 · 7 DAYS LEFT', fsize: 104,
      lines: [{ html: '<span style="color:var(--up)">+$0.95</span>  sold the $57.50 put, DEMO at $60', at: [0, .3] }, { html: '<span style="color:var(--down)">−$3.60</span>  buy it back (closing now loses $265)', at: [1, .3] }, { html: '<span style="color:var(--up)">+$4.55</span>  sell a $57.50 put, 42 days out', at: [2, .3] }, { html: '<b style="color:var(--gold)">=$1.90</b>  kept → cost if assigned $57.50 − $1.90 = <b style="color:var(--gold)">$55.60</b>', at: [3, .3] }],
      big: { html: '+$95 CREDIT · 35 MORE DAYS', col: UP, at: [2, 3.6] }, bsize: 76,
      beats: ['Here is an example. You sold a fifty-seven fifty put for ninety-five cents when DEMO was sixty. With seven days left, DEMO is at fifty-four.', 'Buying the put back costs three sixty. Closing now would lose two hundred sixty-five dollars.', 'You roll out: buy it back for three sixty, and sell a fifty-seven fifty put forty-two days out, for four fifty-five. That is a ninety-five dollar net credit, for thirty-five more days.', 'Keep score with the total premium kept: ninety-five cents, minus three sixty, plus four fifty-five, is one ninety. If you are assigned later at fifty-seven fifty, your cost is fifty-five sixty.', 'Rolling down and out to a fifty-five put would have paid about two ninety-five instead: a sixty-five dollar debit, for a lower strike.', 'The roll bought thirty-five days and ninety-five dollars. DEMO still has to recover above fifty-five sixty by then, for you to come out ahead.'] },

    { id: 'test', chap: 'When to roll', type: 'versus', kick: 'The test: would you open the new trade today, with no position?',
      left: { h: 'Can make sense', icon: 'check', col: UP, at: 0, items: ['You still like the stock at the strike', 'The roll is for a credit', 'No earnings date you want to avoid'] },
      right: { h: 'Makes less sense', icon: 'x', col: DN, at: 1, items: ['To avoid admitting a mistake', 'Paying debits again and again', 'Months of cash tied up to save a small loss'] },
      beats: ['These are rules of thumb, not facts. Rolling can make sense when you still like the stock at the strike, the roll is for a credit, and the new expiration does not cross an earnings date you want to avoid.', 'It makes less sense when you are rolling to avoid admitting a mistake, paying debits again and again, or tying up your cash for months to save a small loss. If you would not sell the new option today with no position, rolling is just postponing a decision.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'receipt', h: 'Debit after debit', p: 'Rolling again and again to avoid taking a loss.', col: DN, at: 1 },
        { icon: 'search', h: 'Only the latest premium', p: 'Forgetting what the buy-backs cost.', col: DN, at: 2 },
        { icon: 'cal', h: 'Into earnings', p: 'Rolling across a report without meaning to.', col: DN, at: 3 },
        { icon: 'x', h: 'A stock you no longer want', p: 'Still rolling puts on it.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Rolling for a debit again and again, to avoid taking a loss.', 'Counting only the latest premium, and forgetting what the buy-backs cost.', 'Rolling into an earnings date without meaning to.', 'And rolling a put on a stock you no longer want to own.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'TIME, <span style="color:var(--gold)">NOT A FIX</span>',
      items: [{ icon: 'cal', h: 'A roll = buy back the old option + sell a later one', p: 'Credit rolls bring in money. Debit rolls cost money.', col: GOLD },
        { icon: 'warn', h: 'Rolling buys time. It does not remove the stock\'s risk.', col: DN },
        { icon: 'receipt', h: 'Track total premium kept to know your real cost', p: 'And ask whether you would open the new trade on its own.', col: INFO }],
      beats: ['So, remember. A roll is buying back the old option, and selling a later one. Credit rolls bring in money. Debit rolls cost money.', 'Rolling buys time. It does not remove the stock\'s risk.', 'Track the total premium kept to know your real cost, and ask whether you would open the new trade on its own.'] },
  ],
});
