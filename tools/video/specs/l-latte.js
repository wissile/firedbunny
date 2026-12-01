// Small habits, big numbers (Money Foundations · lesson 3). Restates the lesson (7% a year, invested monthly, a long-run
// assumption). Checked: 6.25 × 5 × 52 = 1,625; FV of 1,625/12 a month at 7%/12: 10 y ≈ 23,400, 20 y ≈ 70,500, 30 y ≈ 165,200;
// 2 × 6.25 × 365 = 4,562.50; 2 × 1.30 × 365 = 949; 2 × 0.75 × 365 = 547.50; 4,015 and 401.50 saved; 900 ÷ 4,015 ≈ 3 months,
// 900 ÷ 401.50 ≈ 2.2 years; 30 y: ≈ 408,000 and ≈ 40,800; 900 grown ≈ 7,300.
VIDEO({
  id: 'l-latte', label: 'Money Foundations · Lesson 3', url: 'firedbunny.com/lessons/small-habits-big-numbers',
  endLine: 'Price your own habits in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Money Foundations · lesson 3', title: ['SMALL HABITS, ', 'BIG NUMBERS'], size: 180,
      sub: 'Priced by the year and invested for decades,<br>it gets <span style="color:var(--gold)">surprisingly big</span>',
      beats: ['Small daily spending is easy to ignore.', 'Priced by the year, and invested for decades, it gets surprisingly big.'] },

    { id: 'year', chap: 'Price it by the year', type: 'formula', kick: 'Price it by the year', label: 'A $6.25 latte, five workdays a week',
      formula: '$6.25 × 5 × 52 = $1,625', fsize: 130,
      lines: [{ html: 'Two pods a day at $1.10: about $800 a year', at: [0, 4] }, { html: 'A $15 takeout lunch, 3 times a week: <b style="color:var(--gold)">$2,340</b>', at: [0, 6.4] }],
      beats: ['A six twenty-five latte five workdays a week is sixteen hundred twenty-five dollars a year. Two coffee pods a day at a dollar ten is about eight hundred. A fifteen dollar takeout lunch three times a week is twenty-three forty. None of these feels big on the day.'] },

    { id: 'future', chap: 'In future dollars', type: 'bars', kick: '$1,625 a year, invested monthly at 7% a year · an assumption, not a promise', max: 200000, fmt: (v) => '$' + Math.round(v / 1000) + 'K',
      items: [{ label: '10 years', v: 23000, col: INFO, at: [0, 3] }, { label: '20 years', v: 71000, col: GOLD, at: [0, 4.4] }, { label: '30 years', v: 165000, col: UP, at: [0, 5.8] }],
      beats: ['Money you do not spend can be invested. Sixteen twenty-five a year, invested monthly at seven percent, grows to about twenty-three thousand dollars in ten years, seventy-one thousand in twenty, and one hundred sixty-five thousand in thirty.', 'That is the real price of the habit.'] },

    { id: 'where', chap: 'Café, pods or a machine?', type: 'cards', head: 'CAFÉ, PODS <span style="color:var(--gold)">OR A MACHINE?</span>',
      cards: [{ icon: 'cash', h: 'Café to home', p: '$5–7 a drink, vs well under $1. The big win.', col: UP, at: [0, .3] },
        { icon: 'layers', h: 'Pods to beans', p: '$1–1.50 vs $0.50–1. A small saving.', col: GOLD, at: [0, 3.4] },
        { icon: 'heart', h: 'Choose, don\'t just cut', p: 'Keep what you value. Drop what you barely notice.', col: INFO, at: [1, .3] }],
      beats: ['Café to home is the big win: a café latte costs five to seven dollars, and the same drink at home costs well under one. Pods to whole beans saves much less.', 'And cutting every small joy usually fails within a month. Keep the habits you truly value, and drop the ones you barely notice. Housing, cars and food matter more than any coffee.'] },

    { id: 'three', chap: 'Example', type: 'bars', kick: 'Example · two coffees a day, a year of each · machine and grinder $900', max: 6000, fmt: (v) => '$' + v.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 }),
      items: [{ label: 'Café', sub: '2 × $6.25 × 365', v: 4562.5, col: DN, at: [0, .4] }, { label: 'Pods', sub: '2 × $1.30 × 365', v: 949, col: GOLD, at: [0, 3] }, { label: 'Home espresso', sub: '2 × $0.75 × 365', v: 547.5, col: UP, at: [0, 5.4] }],
      notes: [{ html: 'Payback on $900: about <b style="color:var(--up)">3 months</b> vs café · about <b>2.2 years</b> vs pods', at: [1, .3], top: 250 }],
      beats: ['Café: two drinks a day at six twenty-five is forty-five sixty-two fifty a year. Pods: nine forty-nine. Home espresso: five forty-seven fifty, after a nine hundred dollar machine.', 'Café to machine saves about four thousand a year, so the machine pays back in about three months. Pods to machine saves about four hundred, so it takes over two years.'] },

    { id: 'decades', chap: 'Example', type: 'formula', kick: 'Each yearly saving, invested monthly at 7% for 30 years, minus the $900 machine grown (≈ $7,300)', label: 'The habit, not the gadget',
      formula: 'CAFÉ ≈ $401,000 · PODS ≈ $33,500', fsize: 104,
      lines: [{ html: 'Every $1,000 a year ≈ <b style="color:var(--gold)">$100,000</b> after 30 years at 7%', at: [0, 4] }],
      beats: ['Invested for thirty years, the café saving grows to about four hundred thousand dollars, and the pod saving to about thirty-three thousand, after counting what the machine money would have grown to. The real money is in the habit you change, not the gadget.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'x', h: 'Cutting everything', p: 'Then quitting a month later.', col: DN, at: 1 },
        { icon: 'cash', h: 'Machine and café', p: 'Just one more cost.', col: DN, at: 2 },
        { icon: 'house', h: 'Coffee over rent', p: 'The big costs matter more.', col: DN, at: 3 },
        { icon: 'phone', h: 'Silent repeats', p: 'Delivery fees, subscriptions.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Cutting every small pleasure at once, and giving up on the budget a month later. Cut what you do not value.', 'Buying an expensive machine, and still buying café drinks, so the machine is just one more cost.', 'Obsessing over coffee, while a car payment or rent eats most of the budget.', 'And forgetting delivery fees and subscriptions: they repeat quietly every month.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'PRICE IT <span style="color:var(--gold)">BY THE YEAR</span>',
      items: [{ icon: 'cal', h: '$6 a day is about $2,200 a year', col: GOLD },
        { icon: 'up', h: '$1,000 a year, 30 years at 7%: about $100,000', col: UP },
        { icon: 'cash', h: 'Café to home is the big saving. Pods to beans is small.', col: INFO },
        { icon: 'heart', h: 'Keep the habits you love. Drop the ones you don\'t notice.', col: VIOLET }],
      beats: ['So, remember. Multiply small habits by a year: six dollars a day is about twenty-two hundred dollars a year.', 'Invested monthly at seven percent for thirty years, every thousand dollars a year grows to about a hundred thousand.', 'Café to home is the big saving. Pods to beans is a small one.', 'And keep the habits you love, and drop the ones you do not notice.'] },
  ],
});
