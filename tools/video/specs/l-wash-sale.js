// The wash sale rule (Taxes for Traders · lesson 3). Restates the lesson (US federal rules as the lesson states them).
// Example: 100 DEMO bought at $50; sold Nov 20 at $40; rebought Dec 5 at $42; sold in March at $55.
// Checked: (50 − 40) × 100 = 1,000 loss; 42 + 10 = 52 basis; (55 − 52) × 100 = 300; without: −1,000 + (55 − 42) × 100 =
// −1,000 + 1,300 = 300; window 30 + 1 + 30 = 61 days; Nov 20 → Dec 5 = 15 days.
VIDEO({
  id: 'l-wash-sale', label: 'Taxes for Traders · Lesson 3', url: 'firedbunny.com/lessons/wash-sale-rule',
  endLine: 'See how a rebuy moves the loss in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Taxes for Traders · lesson 3', title: ['THE WASH ', 'SALE RULE'], size: 190,
      sub: 'Rebuy within <span style="color:var(--gold)">30 days</span> of a loss sale,<br>and you can\'t claim that loss yet',
      beats: ['Buy the same stock within thirty days before or after selling it at a loss,', 'and you can\'t claim that loss yet.'] },

    { id: 'window', lsize: 38, chap: 'The window', type: 'formula', kick: 'US federal rules · general education, not tax advice', label: 'The window',
      formula: '30 + 1 + 30 = 61 DAYS', fsize: 130,
      lines: [{ html: '30 days before the loss sale, the day of the sale, 30 days after', at: [0, 3] }, { html: 'The same or a substantially identical security, <b style="color:var(--gold)">options included</b>', at: [1, .3] }, { html: 'Every account you own counts, <b style="color:var(--down)">IRAs too</b>', at: [1, 4] }],
      beats: ['The wash sale rule stops people from selling just to book a tax loss, and then buying right back. The window runs from thirty days before the sale to thirty days after it: sixty-one days in total.', 'The same or a substantially identical security triggers it, and buying options on the same stock can count too. And all your accounts count, including IRAs.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · 100 shares of DEMO, a made-up stock, bought at $50',
      steps: [{ n: 'NOV 20', h: 'Sell at $40', p: 'A $1,000 loss.', col: DN, at: [0, .3] },
        { n: 'DEC 5', h: 'Buy back at $42', p: '15 days later: inside the window.', col: GOLD, at: [1, .3] },
        { n: 'BASIS', h: '$42 + $10 = $52', p: 'The loss is added to the new shares.', col: INFO, at: [2, .3] },
        { n: 'MARCH', h: 'Sell at $55', p: '($55 − $52) × 100 = $300 taxable gain.', col: UP, at: [3, .3] }],
      beats: ['Here is an example. You own a hundred shares of DEMO, bought at fifty dollars. On November twentieth, you sell all of them at forty, for a thousand dollar loss.', 'On December fifth, fifteen days later, DEMO looks like it is bouncing, and you buy a hundred shares back at forty-two. That is inside the thirty-day window.', 'The thousand dollar loss is disallowed for now, and added to the new shares: forty-two dollars plus ten, a cost basis of fifty-two a share.', 'In March, you sell at fifty-five. Your taxable gain is three dollars a share: three hundred dollars.'] },

    { id: 'moved', chap: 'Delayed, not gone', type: 'versus', kick: 'The same $300 in total. Only the timing changes.',
      left: { h: 'Without the wash sale', icon: 'check', col: INFO, at: 0, items: ['Last year: −$1,000 claimed', 'Now: +$1,300 gain', 'Total: $300'] },
      right: { h: 'With the wash sale', icon: 'clock', col: GOLD, at: 0, items: ['Last year: nothing claimed', 'Now: +$300 gain', 'Total: $300, the tax break a year later'] },
      beats: ['Without the wash sale, you would have claimed a thousand dollar loss last year, and a thirteen hundred dollar gain now. The total is the same three hundred dollars, but the tax break arrived a year later.', 'The loss was delayed, not lost. Unless you bought the shares back in your IRA: then it would be gone for good, because IRA shares don\'t get the higher cost basis.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'clock', h: 'Automatic buys', p: 'Dividend reinvestment inside the window washes part of the loss.', col: DN, at: 1 },
        { icon: 'lock', h: 'Rebuying in your IRA', p: 'The loss is never added back.', col: DN, at: 2 },
        { icon: 'layers', h: 'A near twin', p: 'Two funds on the same index: a gray area.', col: DN, at: 3 },
        { icon: 'bolt', h: 'Call options', p: 'On the same stock, they can trigger it too.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Forgetting automatic buys. A dividend reinvestment or auto-invest plan that buys the same stock inside the window washes part of the loss.', 'Rebuying in your IRA. The loss is disallowed and never added back, so it is lost for good.', 'Swapping into a near twin. Two funds that track the exact same index are a gray area. One that tracks a different index is safer.', 'And buying call options on the same stock inside the window. Options can trigger a wash sale too.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'MIND <span style="color:var(--gold)">THE WINDOW</span>',
      items: [{ icon: 'cal', h: 'Window: 30 days before to 30 days after a loss sale', col: GOLD },
        { icon: 'search', h: 'The same or a substantially identical security, options included', col: INFO },
        { icon: 'receipt', h: 'The disallowed loss is added to the new shares\' cost basis', col: UP },
        { icon: 'lock', h: 'All your accounts count, including IRAs', col: DN }],
      beats: ['So, remember. The window runs from thirty days before to thirty days after a loss sale.', 'The same or a substantially identical security triggers it, options included.', 'The disallowed loss is added to the new shares\' cost basis.', 'And all your accounts count, including IRAs.'] },
  ],
});
