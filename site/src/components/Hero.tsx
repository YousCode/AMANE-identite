import { useEffect, useRef } from 'react';
import { SLOGAN, type Dict } from '../i18n';
import { Rich, Title, reducedMotion } from '../ui';
import { asset } from '../config';

const FRAMES = 48;
const frameUrl = (n: number) => asset(`frames/f_${String(n).padStart(3, '0')}.jpg`);
/** Adoucissement « smootherstep » : la porte démarre et s'arrête sans à-coup. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

const frames: (HTMLImageElement | undefined)[] = [];
let ready: Promise<void> | null = null;

/** Télécharge les images de la porte ; la promesse est tenue quand toutes sont arrivées (ou ont échoué). */
function loadFrames() {
  if (ready) return ready;
  ready = new Promise<void>((resolve) => {
    // Sur petit écran, une image sur deux : moitié moins de données, même mouvement.
    const step = innerWidth < 761 ? 2 : 1;
    const list: number[] = [];
    for (let n = 1; n <= FRAMES; n += step) list.push(n);
    if (list[list.length - 1] !== FRAMES) list.push(FRAMES); // la porte grande ouverte, toujours
    let left = list.length;
    let next = 0;
    const loadNext = () => {
      if (next >= list.length) return;
      const n = list[next++];
      const img = new Image();
      img.decoding = 'async';
      const done = () => {
        if (--left === 0) resolve();
        loadNext();
      };
      img.onload = () => {
        frames[n - 1] = img;
        done();
      };
      img.onerror = done;
      img.src = frameUrl(n);
    };
    const start = () => {
      for (let k = 0; k < 6; k++) loadNext();
    };
    if (document.readyState === 'complete') start();
    else addEventListener('load', start, { once: true });
  });
  return ready;
}

/** Tenue quand le rideau de chargement s'est écarté (classe « pret » sur <html>, voir Rideau.tsx). */
function curtainOpen() {
  return new Promise<void>((resolve) => {
    const root = document.documentElement;
    if (root.classList.contains('pret')) return resolve();
    const mo = new MutationObserver(() => {
      if (!root.classList.contains('pret')) return;
      mo.disconnect();
      resolve();
    });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  });
}

/** Dessine sur la toile l'image `index`, ou la plus proche déjà chargée en reculant. */
function drawFrame(cv: HTMLCanvasElement, index: number) {
  let i = index;
  while (i > 0 && !frames[i]) i--;
  const img = frames[i];
  if (!img) return;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(cv.clientWidth * dpr);
  const h = Math.round(cv.clientHeight * dpr);
  if (cv.width !== w || cv.height !== h) {
    cv.width = w;
    cv.height = h;
  }
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  ctx.drawImage(
    img,
    (w - img.naturalWidth * s) / 2,
    (h - img.naturalHeight * s) / 2,
    img.naturalWidth * s,
    img.naturalHeight * s,
  );
  cv.style.opacity = '1';
}

const clamp = (x: number) => Math.min(1, Math.max(0, x));

/**
 * Prologue : « Arrive as a Guest. » Une ouverture immersive, au rythme du défilement du navigateur.
 * La section est plus haute que l'écran et son image reste collée à l'écran (position: sticky, natif :
 * rien n'est épinglé par script, le doigt garde la main). En descendant, la porte cochère s'ouvre,
 * le texte s'efface, on passe le seuil (la caméra avance dans la cour), puis la cour se fond dans le papier
 * de la maison. Au repos, après le rideau, la porte s'entrouvre d'elle-même pour inviter à entrer.
 */
export function Hero({ d }: { d: Dict }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv || reducedMotion()) return;
    el.classList.add('immersif');
    let dead = false;
    let raf = 0;
    let shown = -1;
    let invite = 0; // la porte entrouverte au repos (0 → 0,14)
    let pret = false;

    const render = () => {
      raf = 0;
      if (dead) return;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - innerHeight);
      const p = clamp(-r.top / span);
      // 0 → 0,6 : la porte s'ouvre ; 0,45 → 1 : on passe le seuil ; 0,8 → 1 : la cour se fond dans le papier.
      const porte = Math.max(invite, ease(clamp(p / 0.6)));
      const passe = ease(clamp((p - 0.45) / 0.55));
      el.style.setProperty('--porte', porte.toFixed(3));
      el.style.setProperty('--passe', passe.toFixed(3));
      el.style.setProperty('--texte', clamp(p / 0.26).toFixed(3));
      el.style.setProperty('--fondu', clamp((p - 0.8) / 0.2).toFixed(3));
      const i = Math.round(porte * (FRAMES - 1));
      if (pret && i !== shown) {
        shown = i;
        drawFrame(cv, i);
      }
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };

    Promise.all([loadFrames(), curtainOpen()]).then(() => {
      if (dead) return;
      pret = true;
      shown = -1;
      // La porte s'entrouvre d'elle-même, doucement, le temps que les vantaux du rideau quittent l'écran.
      let t0 = 0;
      const entrouvre = (now: number) => {
        if (dead) return;
        if (!t0) t0 = now;
        invite = 0.14 * ease(Math.min(1, (now - t0) / 1600));
        render();
        if (invite < 0.14) requestAnimationFrame(entrouvre);
      };
      setTimeout(() => requestAnimationFrame(entrouvre), 350);
    });
    render();
    addEventListener('scroll', ask, { passive: true });
    const onResize = () => {
      shown = -1;
      ask();
    };
    addEventListener('resize', onResize);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask);
      removeEventListener('resize', onResize);
      el.classList.remove('immersif');
    };
  }, []);

  return (
    <section className="hero" id="haut" data-tone="dark" ref={section} aria-labelledby="h1">
      <div className="pin">
        <img
          className="door"
          src={frameUrl(1)}
          alt={d.doorAlt}
          width={1280}
          height={726}
          fetchPriority="high"
          decoding="async"
        />
        <canvas className="door" ref={canvas} aria-hidden="true" />
        <div className="copy">
          <p className="k">{d.hk}</p>
          <Title as="p" className="devise" lang="en" html={SLOGAN[0]} />
          <Title as="h1" id="h1" html={d.h1} cache={d.metaTitle.split('|')[0].trim()} />
          <a className="btn onbx rv" href="#demande">
            {d.cta}
          </a>
        </div>
        <a className="defiler" href="#maison" aria-label={d.scroll}>
          <span aria-hidden="true">{d.scroll}</span>
          <i aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/**
 * Épilogue : « Leave with a Story. » La porte, refermée, et la devise qui s'achève,
 * juste avant le formulaire.
 */
export function Epilogue({ d }: { d: Dict }) {
  return (
    <section className="hero epilogue" id="epilogue" data-tone="dark" aria-labelledby="ep-t">
      <div className="pin">
        <img className="door" src={frameUrl(1)} alt="" width={1280} height={726} loading="lazy" decoding="async" />
        <div className="copy">
          <p className="k rv">{d.epK}</p>
          <Title as="h2" id="ep-t" className="devise" lang="en" html={SLOGAN[1]} />
          <p className="suite rv">
            <Rich html={d.epT} />
          </p>
          <a className="btn onbx rv" href="#demande">
            {d.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
