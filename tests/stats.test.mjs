// Poteca — rezumatul statisticilor copiabil (2.5.0). Rulare: node tests/stats.test.mjs  (Playwright din /opt/node-tools; CHROMIUM_PATH opțional)
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || '/opt/node-tools/package.json');
const {chromium} = require('playwright');
const APP = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1280, height: 800}, locale: 'en-US', permissions: ['clipboard-read', 'clipboard-write']});
const net = []; await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.dismiss());
await p.goto(APP); await p.waitForSelector('body[data-ready]');
await p.click('#btn-demo'); await p.waitForTimeout(500);
await p.evaluate(() => window.Poteca.setSetting('lang', 'en'));
const txt = await p.evaluate(() => { const P = window.Poteca; return P.statsText(P.selTrack()); });
const lines = txt.split('\n');
t('rezumat: prima linie = numele traseului', lines.length > 10 && lines[0].length > 0, lines[0]);
t('rezumat: linii «etichetă: valoare»', lines.slice(1).every(l => /^.+: .+$/.test(l)), lines.filter(l => !/^.+: .+$/.test(l)));
t('rezumat: conține distanța și câștigul de altitudine', /Distance: /.test(txt) && /(Total ascent|Ascent|gain)/i.test(txt), txt.slice(0, 300));
const rows = await p.evaluate(() => { const P = window.Poteca; return P.statRows(P.selTrack(), P.analyze(P.selTrack(), P.params())).length; });
t('statRows == rândurile din grila de statistici', rows === (await p.$$eval('#stats-grid > div', d => d.length)), rows);
await p.evaluate(() => document.querySelector('#tab-stats').click());
await p.click('#btn-stats-copy');
await p.waitForTimeout(300);
const clip = await p.evaluate(() => navigator.clipboard.readText()).catch(() => null);
t('butonul copiază rezumatul în clipboard', clip === txt, clip && clip.slice(0, 80));
t('mesaj de confirmare afișat', /copied/i.test(await p.textContent('#status')));
for (const l of ['ro', 'fr', 'it', 'es', 'pt', 'hu', 'de']) {
  await p.evaluate(x => window.Poteca.setSetting('lang', x), l);
  const lab = await p.textContent('#btn-stats-copy');
  t('buton tradus în ' + l, lab.trim().length > 3 && !/^Copy summary$/.test(lab), lab);
}
t('fără erori JS', errs.length === 0, errs); t('fără cereri de rețea', net.length === 0, net);
await b.close(); console.log(`\n${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
