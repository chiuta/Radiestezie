// Paritate i18n (static): fiecare cheie din #app-i18n are 8 traduceri nevide, fiecare cheie din #long-i18n are 7. Rulare: node tests/i18n.test.mjs
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const h = fs.readFileSync(path.join(HERE, '..', 'index.html'), 'utf8');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x ?? ''); } };
const blk = id => JSON.parse(h.match(new RegExp('<script type="application/json" id="' + id + '">([\\s\\S]*?)</script>'))[1]);
const app = blk('app-i18n'), long = blk('long-i18n');
const badApp = Object.keys(app).filter(k => !Array.isArray(app[k]) || app[k].length !== 8 || app[k].some(v => typeof v !== 'string' || !v.trim()));
t('app-i18n: toate cheile au 8 limbi nevide (' + Object.keys(app).length + ')', badApp.length === 0, badApp.slice(0, 5).join(','));
const badLong = Object.keys(long).filter(k => !Array.isArray(long[k]) || long[k].length !== 7 || long[k].some(v => typeof v !== 'string' || !v.trim()));
t('long-i18n: toate cheile au 7 traduceri nevide (' + Object.keys(long).length + ')', badLong.length === 0, badLong.slice(0, 5).join(','));
const used = [...h.matchAll(/data-lk="([^"]+)"/g)].map(m => m[1]).filter(k => !(k in long));
t('fiecare data-lk are intrare în long-i18n', used.length === 0, used.slice(0, 5).join(','));
console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
