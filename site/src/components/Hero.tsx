import { useEffect, useRef } from 'react';
import { SLOGAN, type Dict } from '../i18n';
import { Rich, Title, reducedMotion } from '../ui';
import { asset } from '../config';

const FRAMES = 48;
const OPEN_MS = 2800;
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

/**
 * Prologue : « Arrive as a Guest. » Un seul écran. Le rideau s'écarte, puis la porte cochère
 * s'ouvre d'elle-même sur la cour éclairée. Le défilement reste celui du navigateur, du premier geste.
 */
export function Hero({ d }: { d: Dict }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv || reducedMotion()) return;
    let dead = false;
    let raf = 0;
    let shown = 0;
    const show = (i: number) => {
      shown = i;
      drawFrame(cv, i);
    };
    Promise.all([loadFrames(), curtainOpen()]).then(() => {
      if (dead) return;
      // Déjà descendu dans la page : la porte est simplement ouverte, sans animation hors de vue.
      if (scrollY > innerHeight) {
        el.style.setProperty('--porte', '1');
        return show(FRAMES - 1);
      }
      let t0 = 0;
      const tick = (now: number) => {
        if (dead) return;
        if (!t0) t0 = now;
        const p = ease(Math.min(1, (now - t0) / OPEN_MS));
        el.style.setProperty('--porte', p.toFixed(3));
        show(Math.round(p * (FRAMES - 1)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      // Le temps que les vantaux du rideau quittent l'écran.
      setTimeout(() => (raf = requestAnimationFrame(tick)), 350);
    });
    const onResize = () => shown && show(shown);
    addEventListener('resize', onResize);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      removeEventListener('resize', onResize);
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
          <Title as="h1" id="h1" html={d.h1} />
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
