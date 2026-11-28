import { useEffect, useRef } from 'react';
import { SLOGAN, type Dict } from '../i18n';
import { Rich, Title, reducedMotion, refreshFrame, useScrollFrame } from '../ui';
import { Sequence, cover } from '../sequence';
import { asset } from '../config';

const FRAMES = 48;
const frameUrl = (n: number) => asset(`frames/f_${String(n).padStart(3, '0')}.jpg`);

/**
 * Les images de la porte, partagées entre le prologue et l'épilogue : téléchargées une seule fois,
 * gardées compressées, décodées d'avance autour de l'image vue (src/sequence.ts).
 */
const frames = new Sequence(FRAMES);
frames.onReady = () => {
  drawnKey.hero = drawnKey.epilogue = '';
  refreshFrame();
};
const drawnKey = { hero: '', epilogue: '' };
let requested = false;

function loadFrames() {
  if (requested || reducedMotion()) return;
  requested = true;
  // Sur petit écran, une image sur deux : moitié moins de données, même mouvement.
  const step = innerWidth < 761 ? 2 : 1;
  const list: number[] = [];
  for (let n = 1; n <= FRAMES; n += step) list.push(n);
  if (list[list.length - 1] !== FRAMES) list.push(FRAMES); // la porte grande ouverte, toujours
  let next = 0;
  const loadNext = (): unknown => {
    if (next >= list.length) return;
    const n = list[next++];
    return fetch(frameUrl(n))
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((blob) => frames.set(n - 1, blob))
      .catch(() => {})
      .then(loadNext);
  };
  const start = () => {
    for (let k = 0; k < 4; k++) loadNext();
  };
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}

/**
 * Dessine sur la toile l'image `index` de la porte, ou la plus proche déjà décodée. Pas de fondu ici :
 * d'une image à l'autre, les battants bougent trop, deux images mêlées montreraient deux portes.
 * Tant que rien n'est décodé, l'image fixe posée dessous tient lieu de porte.
 */
function drawFrame(cv: HTMLCanvasElement, index: number, cw: number, ch: number, who: 'hero' | 'epilogue') {
  frames.focus(index);
  const pair = frames.around(index);
  if (!pair) return;
  const { a, A } = pair;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const w = Math.round(cw * dpr);
  const h = Math.round(ch * dpr);
  const key = `${a} ${w} ${h}`;
  if (key === drawnKey[who]) return;
  drawnKey[who] = key;
  if (cv.width !== w || cv.height !== h) {
    cv.width = w;
    cv.height = h;
  }
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  cover(ctx, A, w, h, 1);
  cv.style.opacity = '1';
}

const clamp = (x: number) => Math.min(1, Math.max(0, x));
/** Avancement du défilement dans une section épinglée, de 0 à 1 ; null si elle est hors de l'écran. */
function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  // Jusqu'à un écran de distance : les images de la porte se décodent avant qu'elle n'arrive.
  if (r.bottom < -innerHeight || r.top > innerHeight * 2) return null;
  return clamp(-r.top / Math.max(1, el.offsetHeight - innerHeight));
}

function fade(el: HTMLElement | null, visible: number, shift: number) {
  if (!el) return;
  el.style.opacity = String(visible);
  el.style.transform = `translate3d(0,${shift}px,0)`;
  // Invisible = hors de l'ordre de tabulation.
  el.style.visibility = visible <= 0 ? 'hidden' : '';
}

/**
 * Prologue : « Arrive as a Guest. » La porte cochère s'ouvre au défilement, la caméra avance,
 * puis la lumière du hall devient le papier de la page.
 */
export function Hero({ d }: { d: Dict }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const last = useRef('');

  useEffect(loadFrames, []);

  useScrollFrame(() => {
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv || reducedMotion()) return;
    const p = progress(el);
    if (p === null) return;
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    return () => {
      const text = clamp((p - 0.22) / 0.28); // le texte s'efface
      const out = clamp((p - 0.84) / 0.16); // on franchit le seuil
      const key = `${p.toFixed(3)} ${out.toFixed(3)}`;
      if (key !== last.current) {
        last.current = key;
        el.style.setProperty('--open', p.toFixed(3));
        el.style.setProperty('--out', out.toFixed(3));
        // Passé le seuil, la barre de navigation se lit sur fond clair.
        el.dataset.tone = out > 0.55 ? 'page' : 'dark';
        fade(copy.current, 1 - text, -text * 40);
      }
      drawFrame(cv, Math.round(clamp(p / 0.92) * (FRAMES - 1)), w, h, 'hero');
    };
  });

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
        <div className="copy" ref={copy}>
          <p className="k">{d.hk}</p>
          <Title as="p" className="devise" lang="en" html={SLOGAN[0]} />
          <Title as="h1" id="h1" html={d.h1} />
          <a className="btn onbx rv" href="#demande">
            {d.cta}
          </a>
        </div>
        <p className="defiler" aria-hidden="true">
          {d.scroll}
        </p>
        <span className="hint" aria-hidden="true" />
        <span className="seuil" aria-hidden="true" />
      </div>
    </section>
  );
}

/**
 * Épilogue : « Leave with a Story. » Les mêmes images, à rebours : on quitte le papier,
 * la porte se referme, et la devise s'achève.
 */
export function Epilogue({ d }: { d: Dict }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const last = useRef('');

  useEffect(loadFrames, []);

  useScrollFrame(() => {
    const el = section.current;
    const cv = canvas.current;
    if (!el || !cv || reducedMotion()) return;
    const p = progress(el);
    if (p === null) return;
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    return () => {
      const veil = 1 - clamp(p / 0.16); // le papier se dissipe
      const closed = clamp((p - 0.08) / 0.68); // la porte se referme
      const text = clamp((p - 0.6) / 0.24); // la devise apparaît
      const key = `${p.toFixed(3)}`;
      if (key !== last.current) {
        last.current = key;
        el.style.setProperty('--open', (1 - closed).toFixed(3));
        el.style.setProperty('--out', veil.toFixed(3));
        el.dataset.tone = veil > 0.55 ? 'page' : 'dark';
        fade(copy.current, text, (1 - text) * 30);
      }
      drawFrame(cv, Math.round((1 - closed) * (FRAMES - 1)), w, h, 'epilogue');
    };
  });

  return (
    <section className="hero epilogue" id="epilogue" data-tone="dark" ref={section} aria-labelledby="ep-t">
      <div className="pin">
        <img className="door" src={frameUrl(1)} alt="" width={1280} height={726} loading="lazy" decoding="async" />
        <canvas className="door" ref={canvas} aria-hidden="true" />
        <div className="copy" ref={copy}>
          <p className="k">{d.epK}</p>
          <Title as="h2" id="ep-t" className="devise" lang="en" html={SLOGAN[1]} />
          <p className="suite">
            <Rich html={d.epT} />
          </p>
          <a className="btn onbx" href="#demande">
            {d.cta}
          </a>
        </div>
        <span className="seuil" aria-hidden="true" />
      </div>
    </section>
  );
}
