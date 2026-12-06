import { useEffect, useRef, type MutableRefObject } from 'react';
import { asset } from '../config';
import { reducedMotion } from '../ui';

/**
 * Film mené par le défilement : la vidéo ne joue pas toute seule, son image suit la position de la page.
 * On descend, le film avance ; on remonte, il recule. Une légère inertie lisse les à-coups de la molette.
 *
 * `avance` (0 → 1) est écrit par la section qui l'accueille (Hero.tsx), à chaque image de défilement.
 * Trois fichiers MP4 (H.264, une image clé toutes les 12 images pour que chaque saut soit immédiat),
 * écrits par scripts/encoder-defile.sh :
 *   video/<nom>.mp4      1920×1080, le cas général ;
 *   video/<nom>-2k.mp4   2560×1440, écrans d'au moins 2300 pixels réels de large (sans économie de données) ;
 *   video/m-<nom>.mp4    1080×1920, téléphones tenus à la verticale (moins de 761 px de large).
 * Le MP4 seul suffit : tous les navigateurs savent y sauter d'une image à l'autre, et c'est ce que l'offre
 * OVH accepte (voir Loop.tsx).
 */
export function Defile({ name, avance }: { name: string; avance: MutableRefObject<number> }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    // « Réduire les animations » : l'affiche seule, le film n'est pas téléchargé.
    if (!v || reducedMotion()) return;
    // React n'écrit pas l'attribut muted dans le HTML pré-rendu ; sans lui, iOS refuse de préparer la vidéo.
    v.muted = true;
    v.defaultMuted = true;
    const enHauteur = innerWidth < 761 && innerHeight > innerWidth;
    const grand =
      !enHauteur &&
      innerWidth * Math.min(devicePixelRatio || 1, 2) >= 2300 &&
      !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    v.src = asset(`video/${enHauteur ? 'm-' : ''}${name}${grand ? '-2k' : ''}.mp4`);
    v.load();

    let raf = 0;
    let t = 0; // instant affiché, qui rejoint la cible en douceur
    let pret = false;
    let visible = true;
    const tick = () => {
      raf = 0;
      if (!pret || !visible) return;
      const d = v.duration || 0;
      // On s'arrête un vingtième de seconde avant la fin : certains navigateurs montrent une image noire tout au bout.
      const cible = Math.min(1, Math.max(0, avance.current)) * Math.max(0, d - 0.05);
      t += (cible - t) * 0.18;
      if (Math.abs(cible - t) < 0.002) t = cible;
      // Un seul saut à la fois : le suivant part quand l'image demandée est affichée.
      if (!v.seeking && Math.abs(v.currentTime - t) > 0.008) v.currentTime = t;
      // La boucle tourne tant que le film est à l'écran (un calcul par image, rien d'autre quand rien ne bouge).
      raf = requestAnimationFrame(tick);
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onReady = () => {
      if (pret) return;
      pret = true;
      // iOS ne dessine les sauts d'image qu'après une première lecture (muette, donc permise sans geste).
      v.play()
        .then(() => {
          v.pause();
          ask();
        })
        .catch(ask);
      v.classList.add('pret');
    };
    v.addEventListener('loadeddata', onReady);
    if (v.readyState >= 2) onReady();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) ask();
    });
    io.observe(v);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      v.removeEventListener('loadeddata', onReady);
      v.removeAttribute('src');
      v.load();
    };
  }, [name, avance]);

  return <video ref={ref} muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />;
}
