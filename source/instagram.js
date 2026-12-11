// Kit Instagram d'Amane : photo de profil, 9 posts (3:4), couvertures « à la une », stories.
// node instagram.js  →  ../instagram/
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const R = (p) => path.join(__dirname, '..', p);
const OUT = R('instagram');
const b64 = (f, mime) => `data:${mime};base64,${fs.readFileSync(f).toString('base64')}`;
const F = (pkg, file) => b64(path.join(__dirname, 'node_modules/@fontsource', pkg, 'files', file), 'font/woff2');
const SVG = (n) => fs.readFileSync(R('logos/svg/' + n), 'utf8').replace('<svg ', '<svg width="100%" height="100%" ');
const IMG = (p) => b64(R(p), 'image/jpeg');
const MOTIF = b64(R('logos/svg/amane-motif-arcades-bordeaux.svg'), 'image/svg+xml');

const C = { bx: '#5B1622', lie: '#3B0C15', pierre: '#EFE7DA', creme: '#F6F1E8', noir: '#15110F', or: '#B8955C' };

const CSS = `
@font-face{font-family:Bodoni;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-normal.woff2')})}
@font-face{font-family:Bodoni;font-style:italic;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-italic.woff2')})}
@font-face{font-family:Jost;font-weight:300;src:url(${F('jost', 'jost-latin-300-normal.woff2')})}
@font-face{font-family:Jost;font-weight:400;src:url(${F('jost', 'jost-latin-400-normal.woff2')})}
*{margin:0;box-sizing:border-box}
html,body{width:100%;height:100%}
.f{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden}
.t{font-family:Bodoni;font-weight:400;text-align:center;letter-spacing:.01em;line-height:1.08}
.t em{font-style:italic}
.k{font-family:Jost;font-weight:400;text-transform:uppercase;letter-spacing:.42em;text-align:center}
.foot{position:absolute;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:22px}
.ph{background-size:cover;background-repeat:no-repeat}
.grain:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.28));pointer-events:none}
`;
const page = (body, bg = C.bx) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body style="background:${bg}">${body}</body></html>`;

// Pied de post : monogramme + label, centré sur la zone visible en grille 3:4
const foot = (col, label = 'Amane · Paris', bottom = 120) =>
  `<div class="foot" style="bottom:${bottom}px"><div style="width:54px;height:62px">${SVG('amane-monogramme-pierre.svg').replace(/#EFE7DA/g, col)}</div><div class="k" style="font-size:20px;color:${col}">${label}</div></div>`;

const photo = (src, pos) => `<div class="f ph grain" style="background-image:url(${IMG(src)});background-position:${pos}"></div>`;

// ---------- 9 posts, 1080 × 1440 (format 3:4 de la grille Instagram) ----------
// Numérotés dans l'ordre de PUBLICATION : 01 est publié en premier et finit en bas à droite.
const posts = [
  ['01-sur-rendez-vous', page(`<div class="f"><div class="t" style="font-size:118px;color:${C.pierre}">Sur rendez-vous.</div><div class="k" style="font-size:24px;color:${C.pierre};opacity:.75;margin-top:56px">Lien en bio</div>${foot(C.pierre)}</div>`)],
  ['02-photo-salon-prive', page(photo('references/boucles/table-fin.jpg', '84% 50%'))],
  ['03-toutes-les-portes', page(`<div class="f"><div class="t" style="font-size:112px;color:${C.bx}">Toutes les portes<br><em>de Paris.</em></div>${foot(C.bx, 'Conciergerie privée')}</div>`, C.creme)],
  ['04-photo-23h', page(photo('references/boucles/m-chauffeur-fin.jpg', '50% 45%'))],
  ['05-sceau', page(`<div class="f" style="background:${C.bx} url(${MOTIF}) center/360px"><div style="width:560px;height:560px;background:${C.bx};padding:70px;border-radius:50%">${SVG('amane-sceau-or.svg')}</div></div>`)],
  ['06-photo-remise-de-cle', page(photo('references/boucles/cles-fin.jpg', '86% 55%'))],
  ['07-certaines-portes', page(`<div class="f"><div class="t" style="font-size:104px;color:${C.pierre}">Certaines portes<br>ne s'ouvrent<br><em>qu'une fois.</em></div>${foot(C.pierre)}</div>`, C.noir)],
  ['08-photo-fenetre-sur-paris', page(photo('references/boucles/m-appartement-fin.jpg', '50% 40%'))],
  ['09-monogramme', page(`<div class="f"><div style="width:520px;height:598px">${SVG('amane-monogramme-pierre.svg')}</div></div>`)],
];

// ---------- Photo de profil, 1080 × 1080 (Instagram la recadre en cercle) ----------
// Monogramme « petite taille » (coupe optique pour avatar et favicon) :
// arche extérieure épaissie, filet intérieur et double base supprimés, losange agrandi,
// hampes fines du A et filet-serrure épaissis. Même dessin, lisible jusqu'à 24 px.
const petit = (col) => SVG('amane-monogramme-pierre.svg')
  .replace(/#EFE7DA/g, col)
  .replace('stroke-width="22"', 'stroke-width="46"')
  .replace(/<path d="M45 1260[^>]*\/>/, '')
  .replace('<path d="M500 51 l26 34 l-26 34 l-26 -34 Z" stroke="none"/>', '<path d="M500 20 l44 56 l-44 56 l-44 -56 Z" stroke="none"/>')
  .replace('<rect x="-60" y="1256" width="1120" height="14" stroke="none"/>', '<rect x="-60" y="1250" width="1120" height="36" stroke="none"/>')
  .replace(/<rect x="-30" y="1282"[^>]*\/>/, '')
  .replace('<path stroke="none" transform="translate(119.64 492) scale(0.74)"', '<path stroke-width="22" stroke-linejoin="round" transform="translate(119.64 492) scale(0.74)"');
for (const [n, col] of [['pierre', C.pierre], ['bordeaux', C.bx]])
  fs.writeFileSync(R(`logos/svg/amane-monogramme-petite-taille-${n}.svg`), petit(col).replace('<svg width="100%" height="100%" ', '<svg '));

// Variante : logo principal (arche + AMANE). Le nom devient minuscule dans le cercle : à garder en second choix.
const avatarLogo = page(`<div class="f"><div style="width:860px;height:645px;margin-top:-10px">${SVG('amane-logo-principal-pierre.svg')}</div></div>`);
// Photo de profil : coupe petite taille, la plus grande possible dans le cercle (marge de sécurité ~8 %).
const avatar = page(`<div class="f"><div style="width:590px;height:678px;margin-top:-6px">${petit(C.pierre)}</div></div>`);

// ---------- Couvertures « à la une », 1080 × 1920 (seul le cercle central est vu) ----------
const cover = (inner) => page(`<div class="f" style="background:${C.bx} url(${MOTIF}) center/300px"><div style="width:720px;height:720px;border-radius:50%;background:${C.bx};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px rgba(239,231,218,.35)">${inner}</div></div>`);
const letter = (l) => `<div class="t" style="font-size:340px;color:${C.pierre};margin-top:-30px">${l}</div>`;
const covers = [
  ['a-la-une-1-maison', cover(`<div style="width:300px;height:345px">${SVG('amane-monogramme-pierre.svg')}</div>`)],
  ['a-la-une-2-voitures', cover(letter('V'))],
  ['a-la-une-3-chauffeurs', cover(letter('C'))],
  ['a-la-une-4-sejours', cover(letter('S'))],
  ['a-la-une-5-demande', cover(`<div style="width:400px;height:400px">${SVG('amane-sceau-pierre.svg')}</div>`)],
];

// ---------- Stories, 1080 × 1920 (texte hors des 250 px du haut et du bas) ----------
const stories = [
  ['story-1-demande', page(`<div class="f" style="background:${C.bx} url(${MOTIF}) center/360px"><div style="background:${C.bx};padding:110px 80px;width:860px;display:flex;flex-direction:column;align-items:center;box-shadow:0 0 0 2px rgba(239,231,218,.3)">
    <div class="k" style="font-size:24px;color:${C.pierre};opacity:.8">Conciergerie privée · Paris</div>
    <div class="t" style="font-size:84px;color:${C.pierre};margin:60px 0">Une demande ?<br><em>Un message suffit.</em></div>
    <div class="k" style="font-size:30px;color:${C.pierre};letter-spacing:.24em">WhatsApp 06 63 28 99 18</div>
    <div class="k" style="font-size:26px;color:${C.pierre};opacity:.75;margin-top:26px">amane.paris · @amane.agency</div></div></div>`)],
  ['story-2-23h', page(`<div class="f ph grain" style="background-image:url(${IMG('references/boucles/m-chauffeur-fin.jpg')});background-position:center"><div style="position:absolute;left:0;right:0;bottom:520px;display:flex;flex-direction:column;align-items:center"><div class="t" style="font-size:74px;color:${C.pierre};text-shadow:0 2px 30px rgba(0,0,0,.6)">Une voiture vous attend,<br><em>à vingt-trois heures.</em></div></div>${foot(C.pierre, 'Amane · Paris', 270)}</div>`)],
];

// ---------- Annonce du compte : logo Amane + glyphe Instagram (à partager sur WhatsApp, site, e-mail) ----------
// Glyphe Instagram en blanc uni, sans déformation (règles de marque de Meta : noir, blanc ou dégradé officiel).
const IG = `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="#FFFFFF" stroke-width="8"><rect x="6" y="6" width="88" height="88" rx="26"/><circle cx="50" cy="50" r="21"/><circle cx="75.5" cy="24.5" r="5.2" fill="#FFFFFF" stroke="none"/></svg>`;
const annonce = (h) => page(`<div class="f" style="background:${C.bx} url(${MOTIF}) center/360px"><div style="background:${C.bx};width:860px;padding:${h > 1500 ? 120 : 80}px 70px;display:flex;flex-direction:column;align-items:center;box-shadow:0 0 0 2px rgba(239,231,218,.3)">
  <div style="width:${h > 1500 ? 230 : 170}px;height:${h > 1500 ? 265 : 196}px">${SVG('amane-monogramme-pierre.svg')}</div>
  <div class="t" style="font-size:${h > 1500 ? 84 : 66}px;color:${C.pierre};margin:${h > 1500 ? 70 : 44}px 0 ${h > 1500 ? 60 : 40}px">Amane est <em>sur Instagram.</em></div>
  <div style="display:flex;align-items:center;gap:30px"><div style="width:${h > 1500 ? 84 : 70}px;height:${h > 1500 ? 84 : 70}px">${IG}</div><div style="font-family:Jost;font-weight:400;font-size:${h > 1500 ? 54 : 46}px;color:#FFFFFF;letter-spacing:.04em">@amane.agency</div></div>
  <div class="k" style="font-size:22px;color:${C.pierre};opacity:.7;margin-top:${h > 1500 ? 60 : 40}px">Conciergerie privée · Paris</div></div></div>`);
const annonces = [['annonce-instagram-story', annonce(1920), 1080, 1920], ['annonce-instagram-carre', annonce(1080), 1080, 1080]];

(async () => {
  fs.mkdirSync(path.join(OUT, 'posts'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'a-la-une'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'stories'), { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const shot = async (html, file, w, h) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.setContent(html, { waitUntil: 'load' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: file, type: 'jpeg', quality: 95 });
    await p.close();
  };
  await shot(avatar, path.join(OUT, 'photo-de-profil.jpg'), 1080, 1080);
  await shot(avatarLogo, path.join(OUT, 'photo-de-profil-variante-logo-complet.jpg'), 1080, 1080);
  for (const [n, h] of posts) await shot(h, path.join(OUT, 'posts', n + '.jpg'), 1080, 1440);
  for (const [n, h] of covers) await shot(h, path.join(OUT, 'a-la-une', n + '.jpg'), 1080, 1920);
  for (const [n, h] of stories) await shot(h, path.join(OUT, 'stories', n + '.jpg'), 1080, 1920);
  fs.mkdirSync(path.join(OUT, 'annonce'), { recursive: true });
  for (const [n, h, w, hh] of annonces) await shot(h, path.join(OUT, 'annonce', n + '.jpg'), w, hh);

  // Aperçu du profil : la grille telle qu'elle apparaîtra (dernier publié en haut à gauche)
  const order = posts.map(([n]) => n).reverse();
  const cells = order.map((n) => `<div style="aspect-ratio:3/4;background:url(${b64(path.join(OUT, 'posts', n + '.jpg'), 'image/jpeg')}) center/cover"></div>`).join('');
  const hl = covers.map(([n], i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="width:96px;height:96px;border-radius:50%;padding:3px;box-shadow:0 0 0 1px #ccc"><div style="width:100%;height:100%;border-radius:50%;background:url(${b64(path.join(OUT, 'a-la-une', n + '.jpg'), 'image/jpeg')}) center/150%"></div></div><div style="font:13px system-ui">${['Maison', 'Voitures', 'Chauffeurs', 'Séjours', 'Demande'][i]}</div></div>`).join('');
  const prev = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:system-ui;color:#000}</style></head><body><div style="width:600px;padding:28px 0 0">
   <div style="display:flex;gap:28px;align-items:center;padding:0 20px"><div style="width:110px;height:110px;border-radius:50%;background:url(${b64(path.join(OUT, 'photo-de-profil.jpg'), 'image/jpeg')}) center/cover"></div>
   <div><div style="font-size:20px;font-weight:600">amane.agency</div><div style="display:flex;gap:22px;margin-top:10px;font-size:14px"><span><b>9</b> publications</span><span><b>0</b> followers</span></div></div></div>
   <div style="padding:16px 20px 0;font-size:14px;line-height:1.4"><b>Amane · Conciergerie Paris</b><br><span style="color:#737373">Service de conciergerie</span><br>Voitures d'exception, chauffeurs, séjours.<br>Un seul interlocuteur, à toute heure.<br>Sur rendez-vous · Paris XVI · FR EN ES AR<br><span style="color:#00376b">amane.paris</span></div>
   <div style="display:flex;gap:18px;padding:22px 20px">${hl}</div>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${cells}</div></div></body></html>`;
  const p = await b.newPage({ viewport: { width: 600, height: 400 }, deviceScaleFactor: 2 });
  await p.setContent(prev, { waitUntil: 'load' });
  await p.screenshot({ path: path.join(OUT, 'apercu-profil.jpg'), type: 'jpeg', quality: 90, fullPage: true });
  await b.close();
  console.log('ok →', OUT);
})();
