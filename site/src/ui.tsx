import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * Titre composé mot à mot : chaque mot monte à l'entrée dans l'écran.
 * Le texte vient du dictionnaire et peut contenir une emphase <em>…</em>.
 */
export function Title({
  as = 'h2',
  html,
  id,
  className = '',
  lang,
  cache,
}: {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  html: string;
  id?: string;
  className?: string;
  lang?: string;
  /** Texte lu par les moteurs et les lecteurs d'écran, invisible à l'œil (ex. « Amane — Conciergerie privée à Paris »). */
  cache?: string;
}) {
  let i = 0;
  const words = (text: string, key: string): ReactNode[] =>
    text
      .split(/([ \n\t]+)/)
      .filter(Boolean)
      .map((p, k) =>
        /^[ \n\t]+$/.test(p) ? (
          ' '
        ) : (
          <span className="w" key={key + k}>
            <span className="c" style={{ '--i': i++ } as CSSProperties}>
              {p}
            </span>
          </span>
        ),
      );
  const parts = html.split(/(<em>.*?<\/em>)/).filter(Boolean);
  return createElement(
    as,
    { id, lang, className: `split rv ${className}`.trim() },
    cache ? <span className="vh" key="cache">{cache + ' — '}</span> : null,
    parts.map((part, k) => {
      const m = /^<em>(.*)<\/em>$/.exec(part);
      return m ? <em key={k}>{words(m[1], 'e' + k)}</em> : words(part, 'p' + k);
    }),
  );
}

/** Texte du dictionnaire avec emphase <em>…</em>, rendu sans découpage. */
export function Rich({ html }: { html: string }) {
  return html
    .split(/(<em>.*?<\/em>)/)
    .filter(Boolean)
    .map((part, k) => {
      const m = /^<em>(.*)<\/em>$/.exec(part);
      return m ? <em key={k}>{m[1]}</em> : part;
    });
}

/**
 * Un abonné lit (mesures, position du défilement) et renvoie, s'il a quelque chose à changer,
 * une fonction qui écrit. Toutes les lectures de la page se font avant toutes les écritures :
 * un seul recalcul de styles par image, jamais de mise en page forcée entre deux abonnés.
 */
type Write = () => void;
type FrameFn = () => Write | void;
const subs = new Set<FrameFn>();

function run() {
  const writes: Write[] = [];
  subs.forEach((f) => {
    const w = f();
    if (w) writes.push(w);
  });
  writes.forEach((w) => w());
}

/**
 * Deux régimes.
 *  Sans défilement doux (tactile, réduire les animations) : l'événement « scroll » demande une image,
 *  servie dans la même mise à jour de l'écran.
 *  Avec Lenis : une seule boucle d'images fait avancer Lenis puis, dans la même image, tous les abonnés.
 *  Le cadre épinglé et ce que les abonnés écrivent bougent ensemble, sans une image de retard.
 */
let lenis: { raf(t: number): void } | null = null;
let ticking = false;
let dirty = true;
let lastY = NaN;

function tick() {
  ticking = false;
  dirty = false;
  lastY = scrollY;
  run();
}
function request() {
  if (lenis) {
    dirty = true;
    return;
  }
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(tick);
}
function loop(t: number) {
  if (!lenis) return;
  lenis.raf(t);
  if (dirty || scrollY !== lastY) tick();
  requestAnimationFrame(loop);
}

/** Demande une image hors défilement (une image décodée vient d'arriver, par exemple). */
export const refreshFrame = () => request();

/** Confie la boucle d'images à Lenis (ou la lui reprend, avec null). */
export function setSmoothScroll(l: { raf(t: number): void } | null) {
  const had = !!lenis;
  lenis = l;
  dirty = true;
  if (l && !had) requestAnimationFrame(loop);
  if (!l) request();
}

let resizeObs: ResizeObserver | undefined;

/** Un seul écouteur de défilement pour toute la page ; chaque abonné est appelé au plus une fois par image. */
export function useScrollFrame(fn: FrameFn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    const f = () => ref.current();
    if (subs.size === 0) {
      addEventListener('scroll', request, { passive: true });
      addEventListener('resize', request);
      // La page change de hauteur (polices, images, filtres) sans que l'on défile : on remesure.
      resizeObs = typeof ResizeObserver === 'function' ? new ResizeObserver(request) : undefined;
      resizeObs?.observe(document.body);
    }
    subs.add(f);
    request();
    return () => {
      subs.delete(f);
      if (subs.size === 0) {
        removeEventListener('scroll', request);
        removeEventListener('resize', request);
        resizeObs?.disconnect();
      }
    };
  }, []);
}

/** Défilement doux (Lenis), partagé pour pouvoir le suspendre quand le menu couvre la page. */
export const smooth: { lenis: { stop(): void; start(): void; destroy(): void } | null } = { lenis: null };

export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () =>
  typeof matchMedia === 'function' && matchMedia('(hover:hover) and (pointer:fine)').matches;
