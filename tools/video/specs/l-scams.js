// Scams that target savers (Protect What You Build · lesson 3). Restates the lesson (FTC and FBI IC3 2025 figures as the lesson
// cites them). No arithmetic beyond the cited figures.
VIDEO({
  id: 'l-scams', label: 'Protect What You Build · Lesson 3', url: 'firedbunny.com/lessons/scams-that-target-savers',
  endLine: 'Every defense and where to report, in the full lesson',
  scenes: [
    { id: 'intro', type: 'title', kick: 'Protect What You Build · lesson 3', title: ['SCAMS THAT ', 'TARGET SAVERS'], size: 170,
      sub: 'Slow down, and <span style="color:var(--gold)">check on your own</span>',
      beats: ['Every scam rushes you, isolates you, and asks for money you cannot get back.', 'Slow down, and check on your own.'] },

    { id: 'size', chap: 'How big the problem is', type: 'bars', kick: 'Reported fraud losses, Americans, to the FTC · billions', max: 20, fmt: (v) => '$' + v.toFixed(1) + 'B',
      items: [{ label: '2024', sub: 'all fraud', v: 12.5, col: '#56627e', at: [0, 1] }, { label: '2025', sub: 'all fraud', v: 15.9, col: DN, at: [0, 2.6] }, { label: '2025', sub: 'investment scams', v: 7.9, col: GOLD, at: [0, 5] }],
      notes: [{ html: 'FBI IC3, 2025: <b style="color:var(--down)">$20.9B</b> reported, $7.7B from people 60 and over', at: [1, .3], top: 250 }],
      beats: ['Americans reported fifteen point nine billion dollars lost to fraud in 2025, up from about twelve and a half billion. Investment scams caused the most damage: seven point nine billion.', 'The FBI counted twenty point nine billion in reported losses, seven point seven billion from people sixty and over. Savers are targets because their money can be moved quickly.'] },

    { id: 'flags', chap: 'The five red flags', type: 'cards', head: 'THE FIVE <span style="color:var(--down)">RED FLAGS</span>', perRow: 5, height: 360,
      cards: [{ icon: 'phone', h: 'Out of the blue', p: 'A call, text or new friend.', col: DN, at: [0, .3] },
        { icon: 'clock', h: 'Pressure', p: 'A deadline, a threat.', col: DN, at: [0, 2.4] },
        { icon: 'lock', h: 'Secrecy', p: '"Don\'t tell your bank."', col: DN, at: [0, 4] },
        { icon: 'card', h: 'Can\'t reverse', p: 'Gift cards, crypto, wires.', col: DN, at: [1, .3] },
        { icon: 'gem', h: 'Too good', p: 'High returns, no risk.', col: DN, at: [1, 3.4] }],
      beats: ['The five red flags. Contact out of the blue. Pressure: a deadline, or a threat of arrest. Secrecy: do not tell your bank.', 'Payment you cannot reverse: gift cards, crypto, wires, cash to a courier. And too good to be true.'] },

    { id: 'kinds', chap: 'The scams to know', type: 'cards', head: 'THE SCAMS <span style="color:var(--gold)">TO KNOW</span>', perRow: 4, height: 420,
      cards: [{ icon: 'building', h: 'Impostors', p: 'Fake bank, IRS, police. Caller ID can be faked.', col: DN, at: [0, .3] },
        { icon: 'heart', h: 'Investment, romance', p: 'Fake profits, then a fee to withdraw.', col: DN, at: [0, 4] },
        { icon: 'user', h: 'Family emergencies', p: 'Sometimes an AI-cloned voice.', col: DN, at: [1, .3] },
        { icon: 'phone', h: 'Phishing', p: 'Copies real companies to steal codes.', col: DN, at: [1, 3] }],
      beats: ['Impostors pose as your bank, the IRS or the police, and caller ID can be faked. A friendly stranger introduces a trading app that shows fake profits, and the ending is always a fee to withdraw.', 'Panicked family calls, sometimes with an AI-cloned voice. And texts that copy real companies to steal logins.'] },

    { id: 'example', chap: 'Example', type: 'timeline', kick: 'Example · the "safe account" call',
      steps: [{ n: 'CALL', h: 'Your bank\'s name', p: 'They read your card\'s last four digits.', col: DN, at: [0, .3] },
        { n: 'ASK', h: 'Move $48,000', p: 'To a "safe account". Tell no one.', col: DN, at: [1, .3] },
        { n: 'FLAGS', h: 'Four of five', p: 'Real banks never ask this.', col: GOLD, at: [2, .3] },
        { n: 'HANG UP', h: 'Call the card\'s number', p: 'Your account is fine.', col: UP, at: [3, .3] }],
      beats: ['Your phone shows your bank\'s name. The caller says your account was hacked, and reads the last four digits of your card.', 'They say a branch employee is involved, so tell no one, and move forty-eight thousand dollars to a safe account today.', 'Unexpected, pressure, secrecy, and moving money to protect it. Real banks never ask you to move money to keep it safe.', 'You hang up and call the number on the back of your card. Your account is fine, and the forty-eight thousand never moved.'] },

    { id: 'defend', chap: 'Defenses', type: 'cards', head: 'DEFENSES <span style="color:var(--up)">THAT WORK</span>', perRow: 4, height: 420,
      cards: [{ icon: 'phone', h: 'Hang up, call back', p: 'On a number you already trust.', col: UP, at: [0, .3] },
        { icon: 'lock', h: 'Freeze your credit', p: 'Free at all three bureaus.', col: INFO, at: [0, 4] },
        { icon: 'shield', h: 'Two-factor', p: 'Never read a code to anyone.', col: GOLD, at: [1, .3] },
        { icon: 'user', h: 'A family code word', p: 'And a trusted contact at your broker.', col: VIOLET, at: [1, 2.6] }],
      beats: ['The biggest losses happen when people send the money themselves, and no lock stops that. The defense is a habit: hang up and call back on a number you trust. A credit freeze stops new accounts in your name.', 'Two-factor authentication protects your logins. And a family code word unmasks fake emergency calls.'] },

    { id: 'mistakes', chap: 'Mistakes', type: 'cards', head: '4 MISTAKES <span style="color:var(--down)">TO AVOID</span>', perRow: 4, height: 400,
      cards: [{ icon: 'phone', h: 'Trusting caller ID', p: 'Easy to fake.', col: DN, at: 1 },
        { icon: 'user', h: '"Too careful to fall"', p: 'They target smart people.', col: DN, at: 2 },
        { icon: 'receipt', h: 'A fee to withdraw', p: 'The money is already gone.', col: DN, at: 3 },
        { icon: 'lock', h: 'Staying quiet', p: 'Fast reports can stop a transfer.', col: DN, at: 4 }],
      beats: ['Four mistakes to avoid.', 'Trusting caller ID or a sender name. Both are easy to fake.', 'Thinking you are too careful to fall for it. Investment scams are slow, friendly and convincing.', 'Paying a tax or fee to unlock a withdrawal. Money that needs a fee to come out is already gone.', 'And staying quiet out of embarrassment. Call your bank at once, and report at report fraud dot f t c dot gov.'] },

    { id: 'recap', chap: 'Recap', type: 'recap', head: 'HANG UP <span style="color:var(--gold)">AND VERIFY</span>',
      items: [{ icon: 'warn', h: 'Unexpected, pressure, secrecy, no reversing', col: DN },
        { icon: 'phone', h: 'Hang up; call a number you already know', col: UP },
        { icon: 'lock', h: 'Freeze, two-factor, a family code word', col: INFO },
        { icon: 'bank', h: 'Money moved? Call your bank at once', col: GOLD }],
      beats: ['So, remember. Unexpected contact, pressure, secrecy and payments you cannot reverse mark nearly every scam.', 'Hang up, then contact the company yourself, on a number or site you already know.', 'A credit freeze stops new accounts, two-factor protects logins, and a family code word beats fake-family calls.', 'And if money moved, call your bank at once, and report it.'] },
  ],
});
