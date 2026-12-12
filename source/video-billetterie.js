// Vidéo « Billetterie football · ce week-end » (story / reel 1080 × 1920, 30 i/s, sans prix).
// node video-billetterie.js  →  ../instagram/billetterie/video-billetterie-week-end.mp4
// Les matchs viennent de billetterie.js (LIGUES) ; les pastilles de CLUBS.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { LIGUES, CLUBS } = require('./billetterie.js');

const R = (p) => path.join(__dirname, '..', p);
const OUT = R('instagram/billetterie/video-billetterie-week-end.mp4');
const TMP = process.env.TMPDIR_FRAMES || path.join(require('os').tmpdir(), 'amane-frames');
const b64 = (f, mime) => `data:${mime};base64,${fs.readFileSync(f).toString('base64')}`;
const F = (pkg, file) => b64(path.join(__dirname, 'node_modules/@fontsource', pkg, 'files', file), 'font/woff2');
const SVG = (n) => fs.readFileSync(R('logos/svg/' + n), 'utf8').replace('<svg ', '<svg width="100%" height="100%" ');
const MOTIF = b64(R('logos/svg/amane-motif-arcades-bordeaux.svg'), 'image/svg+xml');
const PL = b64(R('instagram/billetterie/sources/premier-league-pierre.png'), 'image/png');
const C = { bx: '#5B1622', lie: '#3B0C15', pierre: '#EFE7DA', or: '#B8955C' };
const FPS = 30;

const badge = (n) => {
  const [c, bg, fg, ring] = CLUBS[n] || [n.slice(0, 3).toUpperCase(), C.lie, C.pierre, C.pierre];
  return `<div class="b" style="background:${bg};color:${fg};box-shadow:0 0 0 12px ${ring},0 0 0 17px ${C.pierre},0 24px 50px rgba(0,0,0,.4)">${c}</div>`;
};

// ---------- Scènes : [durée en s, html] ----------
const S = [];
const mono = (w) => `<div style="width:${w}px;height:${w * 1.15}px">${SVG('amane-monogramme-pierre.svg')}</div>`;
S.push([2.8, `<div class="sc">${mono(110)}<div class="k a1" style="margin-top:50px">Amane · Paris</div>
  <div class="t a2" style="font-size:118px;margin:34px 0 30px">Billetterie<br><em>football</em></div>
  <div class="k a3" style="font-size:28px">Ce week-end · places disponibles</div></div>`]);

const leagues = [
  { ...LIGUES['premier-league'], logo: PL },
  ...LIGUES['liga-serie-a'],
];
for (const l of leagues) {
  S.push([1.7, `<div class="sc">${l.logo ? `<img class="a1 pop" src="${l.logo}" style="width:330px">` : ''}
    <div class="t a2" style="font-size:${l.logo ? 64 : 120}px;margin-top:${l.logo ? 0 : 0}px">${l.logo ? '' : l.titre}</div>
    <div class="k a3" style="margin-top:${l.logo ? 10 : 40}px;font-size:28px">${l.pays} · ${l.matchs.length} match${l.matchs.length > 1 ? 's' : ''}</div></div>`]);
  for (const [n] of l.matchs) {
    const [a, b] = n.split(' – ');
    S.push([1.9, `<div class="sc">
      <div class="lig a1">${l.logo ? `<img src="${l.logo}" style="height:96px;display:block;margin:0 auto 18px">` : ''}${l.titre}</div>
      <div class="duel"><div class="club sl">${badge(a)}</div><div class="vs a2">vs</div><div class="club sr">${badge(b)}</div></div>
      <div class="duel" style="margin-top:0"><div class="cn a3">${a}</div><div></div><div class="cn a3">${b}</div></div>
      <div class="k a3" style="margin-top:70px;font-size:26px">Places disponibles</div></div>`]);
  }
}
const all = leagues.flatMap((l) => l.matchs.map(([n]) => n.split(' – ')));
S.push([4.2, `<div class="sc">${mono(90)}
  <div class="grid a1">${all.map(([a, b]) => `<div class="mini">${badge(a)}<span>vs</span>${badge(b)}</div>`).join('')}</div>
  <div class="t a2" style="font-size:84px;margin:60px 0 34px">Réservez<br><em>par message.</em></div>
  <div class="k a3" style="font-size:30px;letter-spacing:.2em">WhatsApp +33 6 63 28 99 18</div>
  <div class="k a3" style="font-size:24px;margin-top:22px;opacity:.7;letter-spacing:.2em">@amane.agency</div></div>`]);

const CSS = `
@font-face{font-family:Bodoni;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-normal.woff2')})}
@font-face{font-family:Bodoni;font-style:italic;src:url(${F('bodoni-moda', 'bodoni-moda-latin-400-italic.woff2')})}
@font-face{font-family:Jost;font-weight:400;src:url(${F('jost', 'jost-latin-400-normal.woff2')})}
@font-face{font-family:Jost;font-weight:600;src:url(${F('jost', 'jost-latin-600-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;background:${C.bx};color:${C.pierre};font-family:Jost}
#bg{position:absolute;inset:-200px;background:url(${MOTIF}) center/360px}
.card{position:absolute;left:60px;right:60px;top:210px;bottom:210px;background:${C.bx};box-shadow:0 0 0 2px rgba(239,231,218,.3)}
.sc{position:absolute;left:60px;right:60px;top:210px;bottom:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;opacity:0;padding:0 50px}
.t{font-family:Bodoni;font-weight:400;line-height:1.04}
.t em{font-style:italic}
.k{text-transform:uppercase;letter-spacing:.36em;font-size:22px;opacity:.85}
.lig{font-family:Bodoni;font-style:italic;font-size:52px;color:${C.or};margin-bottom:80px}
.duel{display:grid;grid-template-columns:minmax(0,1fr) 120px minmax(0,1fr);align-items:center;width:100%;margin-top:0}
.club{display:flex;justify-content:center}
.b{flex:none;width:300px;height:300px;border-radius:50%;display:grid;place-items:center;font-family:Jost;font-weight:600;font-size:92px;letter-spacing:.06em}
.vs{font-family:Bodoni;font-style:italic;font-size:64px;opacity:.8}
.cn{font-family:Bodoni;font-size:54px;line-height:1.05;margin-top:52px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:36px 56px;margin-top:70px}
.mini{display:flex;align-items:center;gap:16px}
.mini .b{width:136px;height:136px;font-size:40px;box-shadow:none!important;border:5px solid ${C.pierre}}
.mini span{font-family:Bodoni;font-style:italic;font-size:30px;opacity:.75}
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<div id="bg"></div><div class="card"></div>${S.map(([, h]) => h).join('')}
<script>
const D = ${JSON.stringify(S.map(([d]) => d))};
const st = []; let acc = 0; for (const d of D) { st.push(acc); acc += d; }
window.TOTAL = acc;
const sc = [...document.querySelectorAll('.sc')];
const eo = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
const IN = .45, OUTD = .3;
window.render = (t) => {
  document.getElementById('bg').style.transform = 'translateY(' + (-t * 6) + 'px)';
  sc.forEach((el, i) => {
    const lt = t - st[i], d = D[i], last = i === D.length - 1;
    if (lt < 0 || lt > d) { el.style.opacity = 0; return; }
    const out = last ? 1 : 1 - eo((lt - (d - OUTD)) / OUTD);
    el.style.opacity = Math.min(eo(lt / .25), out);
    const set = (q, delay, f) => el.querySelectorAll(q).forEach((n) => { const p = eo((lt - delay) / IN); f(n, p); });
    set('.a1', 0, (n, p) => { n.style.opacity = p; n.style.transform = 'translateY(' + (30 * (1 - p)) + 'px)'; });
    set('.a2', .12, (n, p) => { n.style.opacity = p; n.style.transform = 'translateY(' + (30 * (1 - p)) + 'px)'; });
    set('.a3', .26, (n, p) => { n.style.opacity = p; n.style.transform = 'translateY(' + (24 * (1 - p)) + 'px)'; });
    set('.pop', 0, (n, p) => { n.style.transform = 'scale(' + (.86 + .14 * p) + ')'; });
    set('.sl', .05, (n, p) => { n.style.opacity = p; n.style.transform = 'translateX(' + (-160 * (1 - p)) + 'px) scale(' + (.8 + .2 * p) + ')'; });
    set('.sr', .05, (n, p) => { n.style.opacity = p; n.style.transform = 'translateX(' + (160 * (1 - p)) + 'px) scale(' + (.8 + .2 * p) + ')'; });
    // léger zoom continu pendant la scène
    el.style.transform = 'scale(' + (1 + .025 * lt / d) + ')';
  });
};
</script></body></html>`;

(async () => {
  fs.rmSync(TMP, { recursive: true, force: true });
  fs.mkdirSync(TMP, { recursive: true });
  const br = await chromium.launch({ executablePath: process.env.CHROME || undefined });
  const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  const total = await p.evaluate(() => window.TOTAL);
  const n = Math.round(total * FPS);
  for (let i = 0; i < n; i++) {
    await p.evaluate((t) => window.render(t), i / FPS);
    await p.screenshot({ path: path.join(TMP, `f${String(i).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 92 });
  }
  if (process.env.STILLS) for (const t of process.env.STILLS.split(',')) {
    await p.evaluate((x) => window.render(x), +t);
    await p.screenshot({ path: path.join(TMP, `still-${t}.jpg`), type: 'jpeg', quality: 85 });
  }
  await br.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(TMP, 'f%05d.jpg'),
    '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-shortest',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k',
    '-movflags', '+faststart', OUT]);
  console.log('ok →', OUT, total.toFixed(1) + ' s', n + ' images');
})();
