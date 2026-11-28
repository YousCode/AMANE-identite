import { useEffect, useRef } from 'react';
import { reducedMotion, useScrollFrame } from './ui';

const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));

type Item = {
  el: HTMLElement;
  scene: boolean;
  /** La scène suivante la recouvre entièrement une fois arrivée (fond opaque). */
  covered: boolean;
  last: string;
  open: boolean;
  far: boolean;
};

const OPEN_AT = 0.72;
// Fin du fondu d'un film sur la dernière image du passage (voir « Passages » dans styles.css).
const SHOW_AT = 0.64;
/** Adoucissement « smootherstep » : départ et arrivée sans à-coup. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * Le défilement mis en scène. À chaque image, trois valeurs sont écrites en variables CSS ;
 * tout le mouvement lui-même est décrit dans styles.css.
 *
 *  .scene        --enter  0 (encore sous l'écran) → 1 (épinglée en haut)
 *                --e      la même progression, adoucie au départ et à l'arrivée (transitions)
 *                --leave  0 (épinglée) → 1 (entièrement recouverte par la scène suivante)
 *  [data-drift]  --drift  −1 (entre par le bas) → 0 (au centre) → 1 (sort par le haut)
 *  .nav          --page   avancement dans la page, de 0 à 1 (le fil d'or)
 *
 * Une scène hors de l'écran, ou entièrement recouverte par la suivante, reçoit la classe « loin » :
 * son cadre n'est plus peint, son grain ne tourne plus et son film se met en pause (Loop.tsx).
 *
 * Une scène reçoit la classe « ouvert » quand sa porte est presque grande ouverte (--enter ≥ 0,72) :
 * c'est le signal qui dévoile son texte, mot à mot. Elle la garde ensuite.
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
    items.current = [...document.querySelectorAll<HTMLElement>('.scene, [data-drift]')].map((el) => ({
      el,
      scene: el.classList.contains('scene'),
      covered: !!el.nextElementSibling?.classList.contains('scene'),
      last: '',
      open: false,
      far: false,
    }));
    // Sans animation, tout est ouvert d'emblée.
    if (reducedMotion()) items.current.forEach((it) => it.scene && it.el.classList.add('ouvert', 'montre'));
  }, []);

  useScrollFrame(() => {
    if (reducedMotion()) return;
    const vh = innerHeight;
    const list = items.current;
    const rects = list.map((it) => it.el.getBoundingClientRect());
    const p = clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - vh)).toFixed(4);

    return () => {
      list.forEach((it, i) => {
        const r = rects[i];
        if (it.scene) {
          const leave = clamp(-r.top / (r.height / 2));
          const far = r.bottom <= 0 || r.top >= vh || (it.covered && leave >= 0.999);
          if (far !== it.far) {
            it.far = far;
            it.el.classList.toggle('loin', far);
          }
        }
        if (r.bottom < -vh || r.top > vh * 2) return;
        let value: string;
        if (it.scene) {
          // Une scène fait deux écrans de haut : le premier pour arriver, le second pour être recouverte.
          const pin = r.height / 2;
          value = `${clamp(1 - r.top / vh).toFixed(3)} ${clamp(-r.top / pin).toFixed(3)}`;
        } else {
          value = clamp((vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1).toFixed(3);
        }
        if (value === it.last) return;
        it.last = value;
        if (it.scene) {
          const [enter, leave] = value.split(' ');
          it.el.style.setProperty('--enter', enter);
          it.el.style.setProperty('--e', ease(Number(enter)).toFixed(4));
          it.el.style.setProperty('--leave', leave);
          // « montre » : la scène est entièrement visible. Jusque-là son film reste sur sa première image,
          // qui est aussi la dernière du passage : le fondu se fait sur deux images identiques.
          // Un film amené par son propre passage ne se montre qu'à la fin de celui-ci.
          it.el.classList.toggle('montre', Number(enter) >= (it.el.dataset.passage ? 0.88 : SHOW_AT));
          if (!it.open && Number(enter) >= OPEN_AT) {
            it.open = true;
            it.el.classList.add('ouvert');
          }
        } else {
          it.el.style.setProperty('--drift', value);
        }
      });

      // Sur la barre seule : écrite sur <html>, la variable ferait recalculer les styles de toute la page.
      if (p !== page.current && nav.current) {
        page.current = p;
        nav.current.style.setProperty('--page', p);
      }
    };
  });
}
