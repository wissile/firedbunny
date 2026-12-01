// PMI, GDP and retail sales (Economic Data & the Calendar · lesson 3). Restates the lesson as of October 2026. Made-up ISM
// example: new orders 51.2, production 49.0, employment 46.8, deliveries 50.6, inventories 45.4. Checked: sum 243.0 ÷ 5 =
// 48.6; 51.2 − 45.4 = +5.8; 0.5% a quarter ≈ 2% annualized.
VIDEO({
  id: 'l-pmi', label: 'Economic Data & the Calendar · Lesson 3', url: 'firedbunny.com/lessons/pmi-gdp-and-retail-sales',
  endLine: 'Read every part of an ISM report in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Economic Data & the Calendar · lesson 3', title: ['PMI, GDP AND ', 'RETAIL SALES'], size: 180,
      sub: 'Above <span style="color:var(--gold)">50</span> means growing',
      beats: ['PMI surveys are the fastest read on business: above fifty means growing.', 'GDP is the slower, fuller picture, and consumers drive most of it.'] },

    { id: 'pmi', lsize: 38, chap: 'What a PMI is', type: 'formula', kick: 'Purchasing managers: better, worse or the same this month?', label: 'A purchasing managers\' index',
      formula: '50 = NO CHANGE', fsize: 140,
      lines: [{ html: 'Above 50: more firms growing · below 50: more shrinking', at: [0, 4] }, { html: 'ISM Manufacturing: 1st business day · Services: 3rd · 10:00 am ET', at: [1, .3] }],
      beats: ['A PMI asks purchasing managers whether things got better, worse or stayed the same this month. The answers become an index where fifty means no change: above fifty, more firms say growing. Below fifty, more say shrinking.', 'ISM Manufacturing comes out at ten in the morning on the first business day of the month, and ISM Services on the third. Services are most of the US economy. Prices paid is published with each, and a jump there often comes before higher inflation.'] },

    { id: 'parts', chap: 'Reading the parts', type: 'cards', head: 'READING <span style="color:var(--gold)">THE PARTS</span>',
      cards: [{ icon: 'up', h: 'New orders lead', p: 'Future work. Orders above inventories: production picks up.', col: UP, at: [0, .3] },
        { icon: 'user', h: 'Employment', p: 'A hint before the jobs report.', col: INFO, at: [0, 4] },
        { icon: 'down', h: 'Runs in the 40s', p: 'One month below 50 is common. A long run in the 40s is not.', col: DN, at: [1, .3] }],
      beats: ['New orders are future work, so they tend to lead. New orders above inventories is a sign production will pick up. Employment gives a hint before the jobs report.', 'One month below fifty is common. A run of readings in the low or mid forties has often come with recessions.'] },

    { id: 'gdp', chap: 'GDP', type: 'formula', kick: 'GDP adds up everything the economy produces', label: 'Quoted at an annual rate',
      formula: '≈ 0.5% A QUARTER ≈ 2% A YEAR', fsize: 104,
      lines: [{ html: 'An advance estimate, then two revisions', at: [0, 3.4] }, { html: 'Consumer spending: roughly <b style="color:var(--gold)">two thirds</b> of it', at: [1, .3] }],
      beats: ['GDP, gross domestic product, adds up everything the economy produces: an advance estimate about a month after each quarter, then two revisions. US growth is quoted at an annual rate, so a quarter that grows about half a percent is reported as about two percent.', 'Consumer spending is roughly two thirds of it. Inventories and net exports can swing the headline, so traders watch consumer spending plus business investment for the real demand underneath.'] },

    { id: 'retail', chap: 'Retail sales', type: 'cards', head: 'RETAIL SALES <span style="color:var(--gold)">AND CONFIDENCE</span>',
      cards: [{ icon: 'basket', h: 'Retail sales', p: 'Mid-month, 8:30 am. In dollars, so prices count too.', col: GOLD, at: [0, .3] },
        { icon: 'target', h: 'The control group', p: 'No cars, gas, building materials or restaurants. It feeds GDP.', col: INFO, at: [1, .3] },
        { icon: 'heart', h: 'Confidence', p: 'How people feel, which does not always match how they spend.', col: VIOLET, at: [2, .3] }],
      beats: ['Advance retail sales come out around the middle of the month at eight thirty: an early read on consumers. They are in dollars, so part of any rise can just be higher prices.', 'The control group, which leaves out cars, gas, building materials and restaurants, is the part that feeds GDP.', 'Consumer confidence surveys show how people feel, which does not always match how they spend.'] },

    { id: 'now', chap: 'Where things stand', type: 'cards', head: 'AS OF <span style="color:var(--gold)">OCTOBER 2026</span>', perRow: 4, height: 400,
      cards: [{ icon: 'building', h: 'ISM 54.5 · 54.9', p: 'Manufacturing and services, September.', col: UP, at: [0, .3] },
        { icon: 'fire', h: 'Prices paid 77.9', p: 'Manufacturing. Cost pressure building.', col: DN, at: [0, 3] },
        { icon: 'basket', h: 'Retail +0.8%', p: 'Mostly gas. Control group +0.1%.', col: GOLD, at: [1, .3] },
        { icon: 'heart', h: 'Sentiment 46.3', p: 'Michigan, October preliminary.', col: VIOLET, at: [1, 3] }],
      beats: ['In September 2026, the ISM Manufacturing PMI was fifty-four point five, and Services fifty-four point nine: both comfortably above fifty. But prices paid hit seventy-seven point nine in manufacturing, a sign that cost pressure is building.', 'Retail sales jumped point eight percent, though much of that was gas prices: the control group rose only point one. And consumer sentiment fell to forty-six point three, among the lowest in its history. Busy businesses, gloomy households.'] },

    { id: 'example', chap: 'Example', type: 'bars', kick: 'Example · one manufacturing ISM report · made-up numbers', max: 70, fmt: (v) => v.toFixed(1),
      items: [{ label: 'New orders', v: 51.2, col: UP, at: [0, .4] }, { label: 'Production', v: 49, col: INFO, at: [0, .9] }, { label: 'Employment', v: 46.8, col: INFO, at: [0, 1.4] }, { label: 'Deliveries', v: 50.6, col: INFO, at: [0, 1.9] }, { label: 'Inventories', v: 45.4, col: DN, at: [0, 2.4] }],
      notes: [{ html: 'Headline: 243.0 ÷ 5 = <b style="color:var(--down)">48.6</b>', at: [0, 4], until: [1, 0], top: 250 }, { html: 'But new orders − inventories = <b style="color:var(--up)">+5.8</b> · prices paid jumps to 62', at: [1, .3], top: 250 }],
      beats: ['The parts come in at fifty-one point two for new orders, forty-nine for production, forty-six point eight for employment, fifty point six for deliveries, and forty-five point four for inventories. The headline is their average: forty-eight point six, below fifty.', 'But new orders minus inventories is plus five point eight. Orders are arriving faster than stock is piling up, an early sign of a turn. And prices paid jumps to sixty-two, a warning about costs.', 'Industrial stocks may rise on the orders, while bond yields tick up on the prices. One report, two stories.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'down', h: '"49 is a recession"', p: 'Direction and new orders matter more.', col: DN, at: 1 },
        { icon: 'building', h: 'Only manufacturing', p: 'Services are the bigger part.', col: DN, at: 2 },
        { icon: 'percent', h: 'Forgetting annualized', p: '2% is about 0.5% that quarter.', col: DN, at: 3 },
        { icon: 'basket', h: 'Sales without prices', p: '+3% with prices +3% is the same stuff.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Treating a PMI of forty-nine as a recession. Small dips below fifty are common. Direction and new orders matter more.', 'Watching only manufacturing. Services are the bigger part of the US economy.', 'Forgetting that US GDP is annualized. A two percent headline is about half a percent of growth in that quarter.', 'And reading retail sales without inflation in mind. Sales up three percent with prices up three percent means about the same amount of stuff.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ABOVE <span style="color:var(--gold)">50</span>',
      items: [{ icon: 'up', h: 'PMI above 50 is growing, below 50 shrinking. New orders lead.', col: UP },
        { icon: 'cal', h: 'ISM Manufacturing: 1st business day. Services: 3rd. 10:00 am ET.', col: GOLD },
        { icon: 'percent', h: 'GDP is annualized and revised twice. Consumers are two thirds.', col: INFO },
        { icon: 'shield', h: 'Strong data helps cyclicals. Weak data favors defensives.', col: VIOLET }],
      beats: ['So, remember. A PMI above fifty means growing, below fifty means shrinking, and new orders lead.', 'ISM Manufacturing comes out on the first business day, and ISM Services on the third, both at ten Eastern.', 'GDP is quoted at an annual rate, and revised twice. Consumers are about two thirds of it.', 'And strong data helps cyclical stocks, while weak data favors defensives such as utilities, staples and health care.'] },
  ],
});
