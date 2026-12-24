// Posts des fêtes : carrousel Réveillon, carrousel « Le 31 à Paris », post « 2027 ». 1080 × 1440 (3:4).
// node posts-fetes.js  →  ../instagram/posts-fetes/
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const R = (p) => path.join(__dirname, '..', p);
const OUT = R('instagram/posts-fetes');
const b64 = (f, mime) => `data:${mime};base64,${fs.readFileSync(f).toString('base64')}`;
const F = (pkg, file) => b64(path.join(__dirname, 'node_modules/@fontsource', pkg, 'files', file), 'font/woff2');
const SVG = (n) => fs.readFileSync(R('logos/svg/' + n), 'utf8').replace('<svg ', '<svg width="100%" height="100%" ');
const IMG = (p) => b64(R(p), 'image/jpeg');
const MOTIF = b64(R('logos/svg/amane-motif-arcades-bordeaux.svg'), 'image/svg+xml');
const C = { bx: '#5B1622', lie: '#3B0C15', pierre: '#EFE7DA', or: '#B8955C' };
const B = 'references/boucles/';

const CSS = `
@font-face{font-family:Bodoni;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-normal.woff2')})}
@font-face{font-family:Bodoni;font-style:italic;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-italic.woff2')})}
@font-face{font-family:Jost;font-weight:400;src:url(${F('jost', 'jost-latin-400-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1440px;overflow:hidden;background:${C.bx};color:${C.pierre};font-family:Jost}
.ph{position:absolute;left:0;right:0;top:0;background-size:cover;background-repeat:no-repeat}
.ph:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 70%,rgba(59,12,21,.55));}
.tx{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 110px}
.t{font-family:Bodoni;font-weight:400;line-height:1.05}
.t em{font-style:italic}
.k{text-transform:uppercase;letter-spacing:.36em;font-size:20px;opacity:.8}
.p{font-size:31px;line-height:1.45;opacity:.92;margin-top:26px;max-width:820px}
.n{font-family:Bodoni;font-style:italic;color:${C.or};font-size:40px;margin-bottom:16px}
.sw{position:absolute;right:56px;bottom:46px;font-size:19px;letter-spacing:.3em;text-transform:uppercase;opacity:.6}
.mono{width:54px;height:62px;margin:0 auto}
`;
const doc = (body) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${body}</body></html>`;

// Photo en haut (toujours réduite, jamais agrandie), texte sur bordeaux en bas
const split = (src, pos, h, inner, swipe = false) => doc(`
  <div class="ph" style="height:${h}px;background-image:url(${IMG(src)});background-position:${pos}"></div>
  <div class="tx" style="height:${1440 - h}px">${inner}</div>${swipe ? '<div class="sw">Glissez →</div>' : ''}`);

// Page typographique sur velours bordeaux
const plain = (inner) => doc(`<div style="position:absolute;inset:0;background:${C.bx} url(${MOTIF}) center/360px"></div>
  <div style="position:absolute;inset:70px;background:${C.bx};box-shadow:0 0 0 2px rgba(239,231,218,.3);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 90px">${inner}</div>`);

const contact = `<div class="k" style="font-size:26px;letter-spacing:.2em;opacity:.95;margin-top:54px">WhatsApp +33 6 63 28 99 18</div>
  <div class="k" style="margin-top:18px;opacity:.65">amane.paris · @amane.agency</div>`;

const POSTS = {
  '1-reveillon': [
    split(B + 'reception-fin.jpg', '50% 40%', 1000, `<div class="k">24 décembre</div><div class="t" style="font-size:96px;margin-top:24px">Le Réveillon,<br><em>à Paris.</em></div>`, true),
    split(B + 'table-debut.jpg', '40% 60%', 900, `<div class="n">Une table</div><div class="t" style="font-size:64px">Pour deux <em>ou pour douze.</em></div><div class="p">Dites-nous le quartier, l'ambiance et le budget : nous cherchons pour vous.</div>`),
    split(B + 'jour-montaigne-fin.jpg', '45% 50%', 900, `<div class="n">La voiture</div><div class="t" style="font-size:64px">On vous dépose,<br><em>on vous attend.</em></div><div class="p">Personne ne cherche un taxi à une heure du matin.</div>`),
    plain(`<div class="mono">${SVG('amane-monogramme-pierre.svg')}</div><div class="t" style="font-size:92px;margin-top:60px">Il est encore <em>temps.</em></div>
      <div class="p" style="margin-top:36px">Écrivez-nous l'occasion, la date et le nombre de personnes. Une seule personne vous répond.</div>${contact}`),
  ],
  '2-le-31-a-paris': [
    split(B + 'rivoli-fin.jpg', '60% 50%', 1000, `<div class="k">31 décembre</div><div class="t" style="font-size:96px;margin-top:24px">Le 31,<br><em>à Paris.</em></div><div class="k" style="margin-top:28px;opacity:.65">Trois façons de le passer</div>`, true),
    split(B + 'm-table-debut.jpg', '50% 45%', 900, `<div class="n">1 · À table</div><div class="t" style="font-size:64px">Passer minuit <em>à table.</em></div><div class="p">La réservation, l'heure, et la voiture au retour.</div>`),
    split(B + 'van-debut.jpg', '50% 50%', 900, `<div class="n">2 · En voiture</div><div class="t" style="font-size:64px">Un chauffeur <em>toute la nuit.</em></div><div class="p">Du dîner à la fête, de la fête à l'hôtel. Il vous attend à chaque adresse.</div>`),
    split(B + 'salon-fin.jpg', '35% 50%', 900, `<div class="n">3 · Chez vous</div><div class="t" style="font-size:64px">Minuit <em>sur les toits.</em></div><div class="p">Un appartement avec vue sur Paris, pour la nuit ou pour la semaine.</div>`),
    plain(`<div class="mono">${SVG('amane-monogramme-pierre.svg')}</div><div class="t" style="font-size:92px;margin-top:60px">Laquelle<br><em>sera la vôtre ?</em></div>
      <div class="p" style="margin-top:36px">Dites-nous comment vous voyez la nuit. Nous organisons le reste.</div>${contact}`),
  ],
  '3-2027': [
    plain(`<div class="mono" style="width:70px;height:80px">${SVG('amane-monogramme-pierre.svg')}</div>
      <div class="t" style="font-size:300px;margin-top:70px;letter-spacing:.02em">2027</div>
      <div style="width:120px;height:2px;background:${C.or};margin:40px auto 48px"></div>
      <div class="t" style="font-size:66px">Toutes les portes<br>de Paris, <em>toute l'année.</em></div>
      <div class="k" style="margin-top:70px;opacity:.7">Amane · Paris</div>`),
  ],
};

const render = async (posts, out) => {
  const br = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const p = await br.newPage({ viewport: { width: 1080, height: 1440 } });
  for (const [dir, slides] of Object.entries(posts)) {
    fs.mkdirSync(path.join(out, dir), { recursive: true });
    for (const [i, h] of slides.entries()) {
      await p.setContent(h, { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: path.join(out, dir, `slide-${i + 1}.jpg`), type: 'jpeg', quality: 95 });
    }
  }
  await br.close();
  console.log('ok →', out);
};

module.exports = { split, plain, contact, SVG, C, B, R, render };
if (require.main === module) render(POSTS, OUT);
