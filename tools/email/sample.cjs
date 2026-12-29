// The earnings lookup's sample company, as if it were a live lookup (for tools/emailtest.py).
const fs = require('fs'), path = require('path'), vm = require('vm');
const noop = () => {}; const c = { console, Math, JSON, Date, Intl, Promise, setTimeout: noop, location: { protocol: 'file:' }, navigator: {} }; c.window = c; c.SML = { host: 'web', store: { get: noop }, fmt: {} };
vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'mod-z-earn-data.js'), 'utf8'), c);
const m = c.SML.earn.sample(); m.sample = false; m.ticker = 'TEST'; m.cik = 320193; process.stdout.write(JSON.stringify(m));
