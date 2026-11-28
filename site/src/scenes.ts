import { useEffect, useRef } from 'react';
import { finePointer, reducedMotion, useScrollFrame } from './ui';

const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));

type Item = { el: HTMLElement; last: string };

/**
 * Le défilement accompagné, jamais piloté : la page défile comme toute page, et deux valeurs
 * sont écrites en variables CSS pour un léger relief (styles.css décrit le mouvement).
 *
 *  [data-drift]  --drift  −1 (entre par le bas) → 0 (au centre) → 1 (sort par le haut)
 *                         à la souris seulement : sur téléphone, les images restent immobiles.
 *  .nav          --page   avancement dans la page, de 0 à 1 (le fil d'or sous la barre)
 *
 * Les mesures sont lues dans la phase de lecture de la page (useScrollFrame), les écritures viennent après :
 * aucun recalcul de mise en page forcé.
 */
export function useScenes() {
  const items = useRef<Item[]>([]);
  const page = useRef('');
  const nav = useRef<HTMLElement | null>(null);

  useEffect(() => {
    nav.current = document.querySelector<HTMLElement>('.nav');
    if (reducedMotion() || !finePointer()) return;
    items.current = [...document.querySelectorAll<HTMLElement>('[data-drift]')].map((el) => ({ el, last: '' }));
  }, []);

  useScrollFrame(() => {
    const vh = innerHeight;
    const list = items.current;
    const rects = list.map((it) => it.el.getBoundingClientRect());
    const p = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(3);

    return () => {
      list.forEach((it, i) => {
        const r = rects[i];
        if (r.bottom < -vh || r.top > vh * 2) return;
        const value = clamp((vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1).toFixed(3);
        if (value === it.last) return;
        it.last = value;
        it.el.style.setProperty('--drift', value);
      });
      // Sur la barre seule : écrite sur <html>, la variable ferait recalculer les styles de toute la page.
      if (p !== page.current && nav.current) {
        page.current = p;
        nav.current.style.setProperty('--page', p);
      }
    };
  });
}
