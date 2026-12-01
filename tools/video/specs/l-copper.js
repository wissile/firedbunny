// Copper and industrial metals (Oil, Metals & Geopolitics · lesson 3). Restates the lesson (prices as of October 21, 2026,
// as the lesson cites them). Made-up example: two 15% rallies; PMI 48 → 51 vs PMI stuck at 48. No other arithmetic.
VIDEO({
  id: 'l-copper', label: 'Oil, Metals & Geopolitics · Lesson 3', url: 'firedbunny.com/lessons/copper-and-industrial-metals',
  endLine: 'Read both rallies in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Oil, Metals & Geopolitics · lesson 3', title: ['COPPER AND ', 'INDUSTRIAL METALS'], size: 150,
      sub: 'Demand-driven moves can lead<br><span style="color:var(--gold)">the economic data</span>',
      beats: ['Copper goes into buildings, grids and machines.', 'So demand-driven moves often show where the economy is heading, before the data does.'] },

    { id: 'doctor', chap: 'Dr. Copper', type: 'cards', head: 'WHY TRADERS SAY <span style="color:var(--gold)">DR. COPPER</span>',
      cards: [{ icon: 'plug', h: 'Wiring and power', p: 'Wiring, plumbing, motors, power lines, electronics.', col: GOLD, at: [0, 0.3] },
        { icon: 'building', h: 'Where it goes', p: 'Construction and grids: about a quarter each.', col: INFO, at: [2, 0.3] },
        { icon: 'globe', h: 'China', p: 'Uses about half of all copper.', col: DN, at: [2, 3.4] }],
      beats: ['Copper carries electricity and heat, so it goes into wiring, plumbing, motors, power lines and electronics.', 'When factories and builders get busier, they buy more copper, often before official reports show the pickup. That is why traders say copper has a PhD in economics.', 'Construction and electrical infrastructure each take roughly a quarter of world copper use. And China uses about half of all copper, so Chinese building moves the price more than any other country.', 'US copper futures were about six fifty-four a pound in October 2026, up about a third in a year.'] },

    { id: 'fails', chap: 'When the signal fails', type: 'cards', head: 'WHEN THE <span style="color:var(--down)">SIGNAL FAILS</span>',
      cards: [{ icon: 'warn', h: 'Mine disruptions', p: 'A few huge mines. A strike can lift prices in a slowdown.', col: DN, at: [0, .3] },
        { icon: 'flag', h: 'Tariffs', p: 'US futures fell 22% in a day after the July 2025 tariff.', col: DN, at: [1, .3] },
        { icon: 'bolt', h: 'Long-term trends', p: 'Grids, data centers, electric cars.', col: INFO, at: [2, .3] }],
      beats: ['Most copper comes from a small number of very large mines, and a new mine can take many years to build. So copper is only a growth signal when demand moves it. A strike or flood at one big mine can push prices up even as the economy slows.', 'Tariffs too: after a fifty percent tariff on semi-finished copper products in 2025, US copper futures fell twenty-two percent in a day, their steepest drop on record.', 'And long-term trends, like power grids, data centers and electric cars, can lift demand even when factory surveys are flat. Check the PMI before reading copper as a forecast.'] },

    { id: 'others', chap: 'Other metals', type: 'cards', head: 'THE SAME <span style="color:var(--gold)">LOGIC</span>', perRow: 4, height: 400,
      cards: [{ icon: 'layers', h: 'Aluminum', p: 'Cans, cars, planes.', col: INFO, at: [0, .3] },
        { icon: 'plug', h: 'Nickel, lithium', p: 'Batteries.', col: UP, at: [0, 1.6] },
        { icon: 'building', h: 'Iron ore', p: 'Steel.', col: MUT, at: [0, 2.8] },
        { icon: 'down', h: 'Owning it', p: 'Miners or futures funds. Falls hard in recessions.', col: DN, at: [1, .3] }],
      beats: ['Aluminum, nickel, lithium and iron ore follow the same logic: demand from building and manufacturing, supply from a handful of producing countries, and big swings when either changes.', 'Most people get exposure through mining stocks or futures funds. Copper is volatile and cyclical: it tends to fall hard in recessions.'] },

    { id: 'example', chap: 'Example', type: 'versus', kick: 'Example · two copper rallies of +15% · made-up numbers',
      left: { h: 'Rally A: demand', icon: 'up', col: UP, at: 0, items: ['Chinese builders and grid projects order more', 'Factory PMI climbs 48 → 51', 'A growth signal'] },
      right: { h: 'Rally B: a mine strike', icon: 'warn', col: DN, at: 2, items: ['One of the largest mines shuts', 'PMI stays at 48, new orders fall', 'Noise: it fades when the mine restarts'] },
      beats: ['Rally A: Chinese builders and power-grid projects order more. Over the next two months, the factory PMI climbs from forty-eight to fifty-one, above the fifty line.', 'Demand moved copper first, and the data followed. Cyclical stocks such as industrials and materials often do well in this phase.', 'Rally B: a strike shuts one of the world\'s largest mines. Copper jumps fifteen percent, but the PMI stays at forty-eight, and new orders keep falling. Supply moved the price, not demand, and the rally fades once the mine restarts.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'up', h: 'Every rally = growth', p: 'Strikes and tariffs move it too.', col: DN, at: 1 },
        { icon: 'globe', h: 'Ignoring China', p: 'About half of world demand.', col: DN, at: 2 },
        { icon: 'flag', h: 'Chasing tariff gaps', p: 'Policy can close them overnight.', col: DN, at: 3 },
        { icon: 'building', h: 'One miner as a bet', p: 'Its debt and mine risk too.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Reading every copper rally as a sign of growth. Strikes, tariffs and stockpiling can move it with no change in demand.', 'Ignoring China. About half of world demand comes from one country.', 'Chasing tariff-driven price gaps between US and London copper. Policy changes can close them overnight.', 'And buying a single mining stock as a copper bet, taking on that company\'s debt and mine risk.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'ASK <span style="color:var(--gold)">WHAT MOVED IT</span>',
      items: [{ icon: 'plug', h: 'Building, power and machines: demand can lead the data', col: GOLD },
        { icon: 'globe', h: 'China uses about half the world\'s copper', col: DN },
        { icon: 'clock', h: 'Supply is slow, so mine problems cause big swings', col: INFO },
        { icon: 'search', h: 'A growth signal only when demand moves it: check the PMI', col: UP }],
      beats: ['So, remember. Copper is used in building, power and machines, so demand-driven moves can lead the economic data.', 'China uses about half the world\'s copper.', 'Supply is slow to change, so mine problems can cause big price swings.', 'And copper is a growth signal only when demand moves it. Check the PMI and orders.'] },
  ],
});
