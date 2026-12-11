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
// Bulles = la zone vue est le carré central (1080 × 1080) recadré en cercle, affiché ~66 px.
// Pictogrammes au trait, épaisseur calée sur la coupe petite taille du monogramme : lisibles à 56–66 px.
const ICO = {
  voitures: '<path d="M7 63 V55 Q8 50 16 49 L29 47 Q37 38 47 37 H63 Q71 38 79 47 L88 49 Q93 51 93 56 V63"/><path d="M33 47 H75"/><path d="M33 63 H67 M7 63 H18 M82 63 H93"/><circle cx="25.5" cy="63.5" r="7.5"/><circle cx="74.5" cy="63.5" r="7.5"/>',
  chauffeur: '<circle cx="50" cy="50" r="33"/><circle cx="50" cy="52" r="8"/><path d="M17.5 46 Q50 36 82.5 46"/><path d="M42 54 L22 64 M58 54 L78 64 M50 60 V83"/>',
  van: '<path d="M8 65 V39 Q8 31 16 31 H68 Q74 31 78 36 L91 52 V65"/><path d="M8 47 H86"/><path d="M40 31 V47 M62 31 V47"/><path d="M34 65 H66 M8 65 H18 M83 65 H91"/><circle cx="26" cy="65.5" r="7.5"/><circle cx="75" cy="65.5" r="7.5"/>',
  shopping: '<path d="M22 37 H78 L82 85 H18 Z"/><path d="M37 46 V30 Q37 17 50 17 Q63 17 63 30 V46"/>',
  // clé Amane : l'anneau reprend l'arche de la porte cochère, avec la serrure
  sejours: '<path d="M12 66 V47 A14 14 0 0 1 40 47 V66 Z"/><path d="M40 57 H89 M78 57 V68 M88 57 V65"/><circle cx="26" cy="51" r="3.6" fill="currentColor" stroke="none"/><path d="M26 52 L23.2 60.5 H28.8 Z" fill="currentColor" stroke="none"/>',
  conciergerie: '<path d="M18 68 Q18 37 50 37 Q82 37 82 68 Z"/><path d="M11 76 H89"/><path d="M50 37 V30 M43 28 H57"/><path d="M33 56 Q36 47 44 44"/>',
  demande: '<path d="M14 29 H86 V75 H14 Z"/><path d="M14 29 L50 56 L86 29"/><circle cx="50" cy="56" r="8" fill="currentColor"/>',
};
const pictogram = (k) => `<svg viewBox="0 0 100 100" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" style="color:${C.pierre}">${ICO[k]}</svg>`;
// Bulle « sceau » : centre bordeaux velours (dégradé discret), couronne au motif Arcades ton sur ton,
// double filet pierre comme le sceau, losange de l'arche en haut. Le pictogramme reste sur fond uni : lisible à 66 px.
const cover = (inner, size = 430) => page(`<div class="f" style="background:${C.lie}">
  <div style="position:absolute;left:50%;top:50%;width:1080px;height:1080px;margin:-540px 0 0 -540px;border-radius:50%;background:${C.bx} url(${MOTIF}) center/250px"></div>
  <div style="position:absolute;left:50%;top:50%;width:1080px;height:1080px;margin:-540px 0 0 -540px;border-radius:50%;background:radial-gradient(circle,transparent 62%,rgba(59,12,21,.55) 100%)"></div>
  <div style="position:absolute;left:50%;top:50%;width:950px;height:950px;margin:-475px 0 0 -475px;border-radius:50%;box-shadow:inset 0 0 0 9px ${C.pierre}"></div>
  <div style="position:absolute;left:50%;top:50%;width:740px;height:740px;margin:-370px 0 0 -370px;border-radius:50%;background:radial-gradient(circle at 50% 42%,#6B1C2A 0%,${C.bx} 55%,#4C111C 100%);box-shadow:0 0 0 4px rgba(239,231,218,.75),0 0 0 26px ${C.bx},0 0 0 29px rgba(239,231,218,.35)"></div>
  <div style="position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-492px 0 0 -17px;background:${C.pierre};transform:rotate(45deg) scaleY(1.25)"></div>
  <div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center">${inner}</div></div>`);
// Bulles photo, carrées 1080 × 1080 : recadrées dans les images Higgsfield à leur résolution native
// (aucun agrandissement), même étalonnage, liseré bordeaux en bord de cercle pour l'unité de la rangée.
// [fichier, largeur, hauteur, centre x, centre y, côté du carré pris dans l'original]
const photoCover = (f, W, H, cx, cy, side) => {
  const k = 1080 / side, x0 = Math.max(0, Math.min(W - side, cx - side / 2)), y0 = Math.max(0, Math.min(H - side, cy - side / 2));
  return page(`<div class="f" style="background:url(${IMG(f)}) ${-x0 * k}px ${-y0 * k}px/${W * k}px ${H * k}px no-repeat;filter:saturate(.96) contrast(1.03)">
    <div style="position:absolute;inset:0;background:radial-gradient(circle,transparent 58%,rgba(59,12,21,.22) 66%,rgba(59,12,21,.5) 71%)"></div></div>`, C.lie);
};
const HL = [
  ['amane', 'Amane', page(`<div class="f" style="background:radial-gradient(circle at 50% 42%,#6E1D2C 0%,${C.bx} 50%,${C.lie} 100%)"><div style="width:470px;height:540px;margin-top:-10px">${petit(C.pierre)}</div></div>`)],
  ['cars', 'Cars', photoCover('site/public/img/fleet-m5.jpg', 1100, 1460, 560, 900, 1000)],
  ['chauffeur', 'Chauffeur', photoCover('references/boucles/volant-fin.jpg', 1920, 1080, 1380, 540, 1080)],
  ['vip-van', 'VIP Van', photoCover('site/public/img/fleet-classev.jpg', 1100, 1460, 560, 940, 1000)],
  ['shopping', 'Shopping', photoCover('references/boucles/shopping-fin.jpg', 1920, 1084, 1430, 600, 1000)],
  ['stays', 'Stays', photoCover('references/boucles/m-appartement-fin.jpg', 1920, 3414, 980, 1750, 1500)],
  ['concierge', 'Concierge', photoCover('references/boucles/table-fin.jpg', 1920, 1084, 760, 640, 880)],
  ['contact', 'Contact', photoCover('references/boucles/cles-fin.jpg', 1920, 1084, 700, 600, 900)],
];
const covers = HL.map(([k, , h], i) => [`a-la-une-${i + 1}-${k}`, h]);

const storyPhoto = (src, pos, txt) => page(`<div class="f ph grain" style="background-image:url(${IMG(src)});background-position:${pos}"><div style="position:absolute;inset:auto 0 0 0;height:1000px;background:linear-gradient(transparent,rgba(21,17,15,.45) 45%,rgba(21,17,15,.78))"></div><div style="position:absolute;left:0;right:0;bottom:410px;display:flex;flex-direction:column;align-items:center"><div class="t" style="font-size:74px;color:${C.pierre};text-shadow:0 2px 30px rgba(0,0,0,.6)">${txt}</div></div>${foot(C.pierre, 'Amane · Paris', 255)}</div>`);
// ---------- Stories, 1080 × 1920 (texte hors des 250 px du haut et du bas) ----------
const stories = [
  ['story-1-demande', page(`<div class="f" style="background:${C.bx} url(${MOTIF}) center/360px"><div style="background:${C.bx};padding:110px 80px;width:860px;display:flex;flex-direction:column;align-items:center;box-shadow:0 0 0 2px rgba(239,231,218,.3)">
    <div class="k" style="font-size:24px;color:${C.pierre};opacity:.8">Conciergerie privée · Paris</div>
    <div class="t" style="font-size:84px;color:${C.pierre};margin:60px 0">Une demande ?<br><em>Un message suffit.</em></div>
    <div class="k" style="font-size:30px;color:${C.pierre};letter-spacing:.24em">WhatsApp 06 63 28 99 18</div>
    <div class="k" style="font-size:26px;color:${C.pierre};opacity:.75;margin-top:26px">amane.paris · @amane.agency</div></div></div>`)],
  ['story-2-23h', page(`<div class="f ph grain" style="background-image:url(${IMG('references/boucles/m-chauffeur-fin.jpg')});background-position:center"><div style="position:absolute;left:0;right:0;bottom:520px;display:flex;flex-direction:column;align-items:center"><div class="t" style="font-size:74px;color:${C.pierre};text-shadow:0 2px 30px rgba(0,0,0,.6)">Une voiture vous attend,<br><em>à vingt-trois heures.</em></div></div>${foot(C.pierre, 'Amane · Paris', 270)}</div>`)],
  ['story-3-vip-van', storyPhoto('references/boucles/m-van-fin.jpg', 'center', 'Toute la famille,<br><em>une seule voiture.</em>')],
  ['story-4-shopping', page(`<div class="f" style="background:${C.bx} url(${MOTIF}) center/360px"><div style="background:${C.bx};padding:70px 50px 90px;width:960px;display:flex;flex-direction:column;align-items:center;box-shadow:0 0 0 2px rgba(239,231,218,.3)">
    <div style="width:860px;height:486px;background:url(${IMG('references/boucles/shopping-fin.jpg')}) center/cover"></div>
    <div class="t" style="font-size:72px;color:${C.pierre};margin:70px 0 50px">Le chauffeur attend,<br><em>les sacs suivent.</em></div>
    <div class="k" style="font-size:22px;color:${C.pierre};opacity:.75">Shopping accompagné · Paris</div></div></div>`)],
  ['story-5-stays', storyPhoto('references/boucles/m-appartement-fin.jpg', 'center', 'Vous arrivez,<br><em>tout est prêt.</em>')],
  ['story-6-concierge', storyPhoto('references/boucles/m-table-fin.jpg', 'center', 'Une table<br><em>qui ne se réserve pas.</em>')],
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
    await p.screenshot({ path: file, type: 'jpeg', quality: 97 });
    await p.close();
  };
  await shot(avatar, path.join(OUT, 'photo-de-profil.jpg'), 1080, 1080);
  await shot(avatarLogo, path.join(OUT, 'photo-de-profil-variante-logo-complet.jpg'), 1080, 1080);
  for (const [n, h] of posts) await shot(h, path.join(OUT, 'posts', n + '.jpg'), 1080, 1440);
  for (const [n, h] of covers) await shot(h, path.join(OUT, 'a-la-une', n + '.jpg'), 1080, 1080);
  for (const [n, h] of stories) await shot(h, path.join(OUT, 'stories', n + '.jpg'), 1080, 1920);
  fs.mkdirSync(path.join(OUT, 'annonce'), { recursive: true });
  for (const [n, h, w, hh] of annonces) await shot(h, path.join(OUT, 'annonce', n + '.jpg'), w, hh);

  // Aperçu du profil : la grille telle qu'elle apparaîtra (dernier publié en haut à gauche)
  const order = posts.map(([n]) => n).reverse();
  const cells = order.map((n) => `<div style="aspect-ratio:3/4;background:url(${b64(path.join(OUT, 'posts', n + '.jpg'), 'image/jpeg')}) center/cover"></div>`).join('');
  const hl = covers.map(([n], i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="width:96px;height:96px;border-radius:50%;padding:3px;box-shadow:0 0 0 1px #ccc"><div style="width:100%;height:100%;border-radius:50%;background:url(${b64(path.join(OUT, 'a-la-une', n + '.jpg'), 'image/jpeg')}) center/cover"></div></div><div style="font:13px system-ui">${HL[i][1]}</div></div>`).join('');
  const prev = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#fff;font-family:system-ui;color:#000}</style></head><body><div style="width:600px;padding:28px 0 0">
   <div style="display:flex;gap:28px;align-items:center;padding:0 20px"><div style="width:110px;height:110px;border-radius:50%;background:url(${b64(path.join(OUT, 'photo-de-profil.jpg'), 'image/jpeg')}) center/cover"></div>
   <div><div style="font-size:20px;font-weight:600">amane.agency</div><div style="display:flex;gap:22px;margin-top:10px;font-size:14px"><span><b>9</b> publications</span><span><b>0</b> followers</span></div></div></div>
   <div style="padding:16px 20px 0;font-size:14px;line-height:1.4"><b>Amane · Paris Concierge</b><br><span style="color:#737373">Service de conciergerie</span><br>Private concierge in Paris · Conciergerie privée<br>Cars, chauffeurs, stays. One contact, day and night.<br>By appointment · EN FR ES AR<br><span style="color:#00376b">amane.paris</span></div>
   <div style="display:flex;gap:18px;padding:22px 20px;overflow:hidden">${hl}</div>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${cells}</div></div></body></html>`;
  const p = await b.newPage({ viewport: { width: 600, height: 400 }, deviceScaleFactor: 2 });
  await p.setContent(prev, { waitUntil: 'load' });
  await p.screenshot({ path: path.join(OUT, 'apercu-profil.jpg'), type: 'jpeg', quality: 90, fullPage: true });
  await b.close();
  console.log('ok →', OUT);
})();
