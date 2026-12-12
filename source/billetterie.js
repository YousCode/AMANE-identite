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

// ---------- Une story par match (formules disponibles uniquement) ----------
const CSS1 = `
@font-face{font-family:Bodoni;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-normal.woff2')})}
@font-face{font-family:Bodoni;font-style:italic;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-italic.woff2')})}
@font-face{font-family:Jost;font-weight:400;src:url(${F('jost', 'jost-latin-400-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;background:${C.bx} url(${MOTIF}) center/360px;color:${C.pierre};font-family:Jost}
.card{position:absolute;left:60px;right:60px;top:210px;bottom:210px;background:${C.bx};box-shadow:0 0 0 2px rgba(239,231,218,.3);padding:64px 70px 0;display:flex;flex-direction:column;align-items:center;text-align:center}
.k{text-transform:uppercase;letter-spacing:.36em;font-size:22px;opacity:.8}
.lig{font-family:Bodoni;font-style:italic;font-size:46px;color:${C.or};margin:26px 0 0}
.eq{font-family:Bodoni;font-size:var(--fs);line-height:1.02;margin-top:46px}
.vs{font-family:Bodoni;font-style:italic;font-size:44px;opacity:.7;margin:14px 0}
.mid{flex:1;width:100%;display:flex;flex-direction:column;justify-content:center}
.rows{width:100%;margin-top:60px;border-top:1px solid rgba(239,231,218,.35)}
.r{display:flex;justify-content:space-between;align-items:center;padding:20px 6px;border-bottom:1px solid rgba(239,231,218,.2)}
.r span{font-size:24px;letter-spacing:.24em;text-transform:uppercase;opacity:.85;text-align:left}
@font-face{font-family:Jost;font-weight:600;src:url(${F('jost', 'jost-latin-600-normal.woff2')})}
.duel{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:start;width:100%}
.club{display:flex;flex-direction:column;align-items:center}
.b{width:230px;height:230px;border-radius:50%;display:grid;place-items:center;font-family:Jost;font-weight:600;font-size:70px;letter-spacing:.06em;margin:14px 0 40px}
.cn{font-family:Bodoni;font-size:46px;line-height:1.05}
.vs2{font-family:Bodoni;font-style:italic;font-size:52px;opacity:.75;padding-top:100px}
.dense .b{width:190px;height:190px;font-size:58px;margin-bottom:34px}.dense .vs2{padding-top:80px}
.dense .rows{margin-top:40px}.dense .r{padding:13px 6px}.dense .eq{font-size:80px!important}.dense .vs{margin:8px 0}
.r b{font-family:Bodoni;font-weight:400;font-size:60px;white-space:nowrap}
.r i{font-family:Jost;font-style:normal;font-size:22px;opacity:.7;letter-spacing:.04em;margin-left:6px}
.foot{padding:36px 0 46px}
.foot .t{font-family:Bodoni;font-size:44px;margin-bottom:18px}
.foot .k{font-size:22px;letter-spacing:.2em;opacity:.95}
.foot .s{font-size:19px;opacity:.6;margin-top:14px;letter-spacing:.04em}
`;

// Pastilles aux couleurs des clubs (code à 3 lettres, comme à la télévision) : pas de blason officiel.
const CLUBS = {
  'Arsenal': ['ARS', '#EF0107', '#FFFFFF', '#FFFFFF'],
  'Bournemouth': ['BOU', '#111111', '#FFFFFF', '#DA291C'],
  'Fulham': ['FUL', '#FFFFFF', '#111111', '#111111'],
  'Brentford': ['BRE', '#E30613', '#FFFFFF', '#FFFFFF'],
  'Manchester City': ['MCI', '#6CABDD', '#FFFFFF', '#1C2C5B'],
  'Chelsea': ['CHE', '#034694', '#FFFFFF', '#FFFFFF'],
  'Liverpool': ['LIV', '#C8102E', '#FFFFFF', '#F6EB61'],
  'Leeds': ['LEE', '#FFFFFF', '#1D428A', '#FFCD00'],
  'Crystal Palace': ['CRY', '#1B458F', '#FFFFFF', '#C4122E'],
  'Manchester United': ['MUN', '#DA291C', '#FFFFFF', '#FBE122'],
  'Málaga': ['MAL', '#0080C8', '#FFFFFF', '#FFFFFF'],
  'FC Barcelone': ['BAR', '#A50044', '#FFFFFF', '#004D98'],
  'Real Madrid': ['RMA', '#FFFFFF', '#00529F', '#FEBE10'],
  'Osasuna': ['OSA', '#D91A21', '#FFFFFF', '#0A346F'],
  'Lazio': ['LAZ', '#87D8F7', '#0B2F6B', '#FFFFFF'],
  'AS Roma': ['ROM', '#8E1F2F', '#F0BC42', '#F0BC42'],
};
const badge = (n) => { const [c, bg, fg, ring] = CLUBS[n] || [n.slice(0, 3).toUpperCase(), C.lie, C.pierre, C.pierre];
  return `<div class="club"><div class="b" style="background:${bg};color:${fg};box-shadow:0 0 0 10px ${ring},0 0 0 14px ${C.pierre},0 18px 40px rgba(0,0,0,.35)">${c}</div><div class="cn">${n}</div></div>`; };
const LAB = ['1 place', '2 places', '3 places', '4 places'];
const rowsOf = (p) => p.flatMap((v, i) => v == null ? []
  : Array.isArray(v) ? [[LAB[i], v[0]], [LAB[i] + '<br>mieux placées', v[1]]] : [[LAB[i], v]]);
const unMatch = (ligue, [n, ...p]) => {
  const [a, b] = n.split(' – ');
  const rs = rowsOf(p);
  const fs = Math.max(a.length, b.length) > 14 ? 80 : 92;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS1}</style></head><body class="${rs.length > 4 ? 'dense' : ''}"><div class="card">
  <div style="width:56px;height:64px;margin-bottom:26px">${SVG('amane-monogramme-pierre.svg')}</div>
  <div class="k">Ce week-end · places disponibles</div>
  <div class="lig">${ligue}</div>
  <div class="mid"><div class="duel">${badge(a)}<div class="vs2">vs</div>${badge(b)}</div>
  <div class="rows">${rs.map(([l, v]) => `<div class="r"><span>${l}</span><b>${v} €<i>/ place</i></b></div>`).join('')}</div></div>
  <div class="foot"><div class="t">Réservez <em>par message.</em></div>
  <div class="k">WhatsApp +33 6 63 28 99 18</div>
  <div class="s">Places côte à côte · sous réserve de disponibilité</div></div></div></body></html>`;
};
const toutes = [pl, ...LIGUES['liga-serie-a']];
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let k = 0;
for (const l of toutes) for (const m of l.matchs) slides.push([`match-${String(++k).padStart(2, '0')}-${slug(m[0])}`, unMatch(l.titre, m)]);

module.exports = { LIGUES, CLUBS };
if (require.main === module) (async () => {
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
