// Stories « Billetterie football » aux couleurs d'Amane, 1080 × 1920.
// node billetterie.js  →  ../instagram/billetterie/
// Les prix se modifient dans LIGUES ci-dessous ; null = formule non proposée.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const R = (p) => path.join(__dirname, '..', p);
const OUT = R('instagram/billetterie');
const b64 = (f, mime) => `data:${mime};base64,${fs.readFileSync(f).toString('base64')}`;
const F = (pkg, file) => b64(path.join(__dirname, 'node_modules/@fontsource', pkg, 'files', file), 'font/woff2');
const SVG = (n) => fs.readFileSync(R('logos/svg/' + n), 'utf8').replace('<svg ', '<svg width="100%" height="100%" ');
const MOTIF = b64(R('logos/svg/amane-motif-arcades-bordeaux.svg'), 'image/svg+xml');
const C = { bx: '#5B1622', lie: '#3B0C15', pierre: '#EFE7DA', or: '#B8955C' };

// [match, 1 place, 2 places, 3 places, 4 places] — prix par place, en euros.
// Une cellule peut être [prix, prix mieux placé].
const LIGUES = {
  'premier-league': { titre: 'Premier League', pays: 'Angleterre', matchs: [
    ['Arsenal – Bournemouth', 175, 195, 225, 250],
    ['Fulham – Brentford', 125, [140, 170], 175, 180],
    ['Manchester City – Chelsea', 95, 115, 120, 130],
    ['Liverpool – Leeds', 235, 275, null, null],
    ['Crystal Palace – Manchester United', 155, 175, 185, 195],
  ] },
  'liga-serie-a': [
    { titre: 'LaLiga', pays: 'Espagne', matchs: [
      ['Málaga – FC Barcelone', 230, null, 370, null],
      ['Real Madrid – Osasuna', 145, 155, 185, 175],
    ] },
    { titre: 'Serie A', pays: 'Italie', matchs: [
      ['Lazio – AS Roma', 370, null, null, null],
    ] },
  ],
};

const CSS = `
@font-face{font-family:Bodoni;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-normal.woff2')})}
@font-face{font-family:Bodoni;font-style:italic;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-italic.woff2')})}
@font-face{font-family:Jost;font-weight:400;src:url(${F('jost', 'jost-latin-400-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:${C.bx} url(${MOTIF}) center/360px;color:${C.pierre};font-family:Jost}
.card{position:absolute;left:60px;right:60px;top:200px;bottom:200px;background:${C.bx};box-shadow:0 0 0 2px rgba(239,231,218,.3);padding:64px 56px 0;display:flex;flex-direction:column}
.t{font-family:Bodoni;font-weight:400;line-height:1.05}
.k{text-transform:uppercase;letter-spacing:.36em;font-size:20px;opacity:.75}
.head{text-align:center}
.head .t{font-size:76px;margin:22px 0 10px}
.cols{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;margin:44px 0 6px;padding-bottom:16px;border-bottom:1px solid rgba(239,231,218,.35)}
.cols div{font-size:19px;letter-spacing:.24em;text-transform:uppercase;opacity:.75}
.lig{font-family:Bodoni;font-style:italic;font-size:44px;color:${C.or};text-align:center;margin:34px 0 0}
.m{padding:22px 0 18px;border-bottom:1px solid rgba(239,231,218,.18)}
.m .n{font-family:Bodoni;font-size:40px;text-align:center;margin-bottom:12px}
.p{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;font-size:36px;align-items:start}
.p .x{opacity:.3}
.p small{display:block;font-size:17px;opacity:.75;letter-spacing:.06em;margin-top:2px}
.foot{margin-top:auto;padding:30px 0 44px;text-align:center}
.foot .t{font-size:40px;margin-bottom:18px}
.foot .k{font-size:21px;letter-spacing:.2em;opacity:.9}
.foot .s{font-size:18px;opacity:.6;margin-top:14px;letter-spacing:.04em}
`;

const cell = (v) => v == null ? '<div class="x">—</div>'
  : Array.isArray(v) ? `<div>${v[0]} €<small>${v[1]} € mieux placés</small></div>` : `<div>${v} €</div>`;
const match = ([n, ...p]) => `<div class="m"><div class="n">${n}</div><div class="p">${p.map(cell).join('')}</div></div>`;
const cols = `<div class="cols"><div>1 place</div><div>2 places</div><div>3 places</div><div>4 places</div></div>`;
const ligue = (l, titre = true) => (titre ? `<div class="lig">${l.titre}</div>` : '') + l.matchs.map(match).join('');

const page = (head, body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="card">
  <div class="head"><div style="width:56px;height:64px;margin:0 auto">${SVG('amane-monogramme-pierre.svg')}</div>${head}</div>
  ${cols}${body}
  <div class="foot"><div class="t">Réservez <em>par message.</em></div>
  <div class="k">WhatsApp +33 6 63 28 99 18</div>
  <div class="s">Prix par place · places côte à côte · sous réserve de disponibilité</div></div></div></body></html>`;

const pl = LIGUES['premier-league'];
const slides = [
  ['billetterie-1-premier-league', page(`<div class="t">Premier <em>League</em></div><div class="k">Billetterie · ${pl.pays}</div>`, ligue(pl, false))],
  ['billetterie-2-liga-serie-a', page(`<div class="t">LaLiga <em>&amp;</em> Serie A</div><div class="k">Billetterie · Espagne · Italie</div>`, LIGUES['liga-serie-a'].map((l) => ligue(l)).join(''))],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, h] of slides) {
    await p.setContent(h, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, n + '.jpg'), type: 'jpeg', quality: 95 });
  }
  await b.close();
  console.log('ok →', OUT);
})();
