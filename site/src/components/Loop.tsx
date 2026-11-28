import { useEffect, useRef } from 'react';
import { reducedMotion } from '../ui';
import { asset } from '../config';
import DEUX_K from '../films-2k.json';

/**
 * Boucle vidéo muette, chargée à la demande : l'affiche arrive à deux écrans de distance,
 * le téléchargement de la vidéo commence à un écran, et la lecture ne tourne que
 * lorsque la section est visible. Loin de l'écran, la vidéo est déchargée.
 *
 * Sur grand écran (au moins 2300 pixels réels de large), les films qui en ont une reçoivent leur
 * version 1440p (`<nom>-2k.webm`, liste dans src/films-2k.json, écrite par scripts/encoder-films.sh),
 * sauf si le visiteur a demandé à économiser ses données. Si l'appareil perd plus de 15 % des images
 * (films à 60 i/s trop lourds à décoder), le film passe à la version suivante sans revenir au début :
 * 1440p → 1080p WebM → MP4, et la suite de la visite garde ce palier.
 */
// Palier de décodage pour la suite de la visite, relevé quand un film perd trop d'images à la lecture :
// 0 = 1440p permis, 1 = 1080p WebM, 2 = MP4 (H.264, décodé par la puce de presque tous les appareils).
let palier = 0;
// Le navigateur ne lit pas le MP4 (sans H.264) : le palier 2 n'existe pas pour lui.
let mp4Ko = false;
const grandEcran = () =>
  palier === 0 &&
  innerWidth * Math.min(devicePixelRatio || 1, 2) >= 2300 &&
  !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

export function Loop({ name, portrait = '' }: { name: string; portrait?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // React n'écrit pas l'attribut muted dans le HTML pré-rendu : sans lui, la lecture automatique est refusée.
    v.muted = true;
    v.defaultMuted = true;
    const still = reducedMotion();
    const canWebm = v.canPlayType('video/webm; codecs="vp9"') !== '';
    const pick = () => (portrait && innerWidth < 761 && innerHeight > innerWidth ? portrait : name);
    let loaded = '';
    let shown = false;
    // Dans une scène, le film attend sur sa première image qu'elle soit entièrement visible
    // (classe « montre », src/scenes.ts) : c'est celle sur laquelle le passage s'est arrêté.
    const scene = v.closest('.scene');
    let montre = !scene || scene.classList.contains('montre');
    // « loin » : la scène est hors de l'écran ou recouverte par la suivante. Le film s'arrête sans revenir au début.
    let loin = !!scene?.classList.contains('loin');
    // Lecture seulement si la vidéo est chargée, visible, et l'onglet au premier plan.
    const sync = () => {
      if (loaded && shown && montre && !loin && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const classes = new MutationObserver(() => {
      const nowLoin = scene!.classList.contains('loin');
      if (nowLoin !== loin) {
        loin = nowLoin;
        sync();
      }
      const now = scene!.classList.contains('montre');
      if (now === montre) return;
      montre = now;
      // Qu'elle apparaisse ou s'efface, la scène se retrouve sur sa première image.
      if (!still && v.readyState > 0) v.currentTime = 0;
      sync();
    });
    if (scene) classes.observe(scene, { attributes: true, attributeFilter: ['class'] });

    const poster = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        v.poster = asset(`img/${pick()}-poster.jpg`);
        poster.disconnect();
      },
      { rootMargin: '200% 0px' },
    );
    const near = new IntersectionObserver(
      ([e]) => {
        if (still) return;
        if (e.isIntersecting) {
          const n = pick();
          if (loaded === n) return;
          loaded = n;
          const grand = canWebm && (DEUX_K as string[]).includes(n) && grandEcran();
          // Repli en cascade si un fichier ne se lit pas : 1440p → 1080p WebM → MP4, et du MP4 vers le WebM
          // si l'on y était venu par le palier (navigateur sans H.264).
          let webmKo = false;
          v.onerror = () => {
            if (loaded !== n || !canWebm) return;
            if (v.src.endsWith('-2k.webm')) v.src = asset(`video/${n}.webm`);
            else if (v.src.endsWith('.webm')) {
              webmKo = true;
              v.src = asset(`video/${n}.mp4`);
            } else if (!webmKo) {
              mp4Ko = true;
              palier = Math.min(palier, 1);
              v.src = asset(`video/${n}.webm`);
            } else return;
            sync();
          };
          v.preload = 'auto'; // à un écran de distance, on commence à télécharger
          v.src = asset(`video/${n}${grand ? '-2k' : ''}.${canWebm && palier < 2 ? 'webm' : 'mp4'}`);
          sync();
        } else if (loaded) {
          loaded = '';
          v.pause();
          v.removeAttribute('src');
          v.load();
        }
      },
      { rootMargin: '100% 0px' },
    );
    const visible = new IntersectionObserver(
      ([e]) => {
        if (still) return;
        shown = e.isIntersecting;
        sync();
      },
      { threshold: 0.1 },
    );
    // Version trop lourde pour cet appareil : palier suivant, au même instant du film.
    let check = 0;
    const onPlaying = () => {
      clearTimeout(check);
      const src = v.src;
      if (!src.endsWith('.webm') || typeof v.getVideoPlaybackQuality !== 'function') return;
      const q0 = v.getVideoPlaybackQuality();
      check = window.setTimeout(() => {
        const q = v.getVideoPlaybackQuality();
        const total = q.totalVideoFrames - q0.totalVideoFrames;
        if (v.paused || v.src !== src || total < 60) return;
        if ((q.droppedVideoFrames - q0.droppedVideoFrames) / total <= 0.15) return;
        const deuxK = src.endsWith('-2k.webm');
        if (!deuxK && mp4Ko) return;
        palier = Math.max(palier, deuxK ? 1 : 2);
        const t = v.currentTime;
        v.src = src.replace(deuxK ? /-2k\.webm$/ : /\.webm$/, deuxK ? '.webm' : '.mp4');
        v.addEventListener('loadedmetadata', () => (v.currentTime = t), { once: true });
        sync();
      }, 3000);
    };
    v.addEventListener('playing', onPlaying);
    const onHide = () => {
      if (!still) sync();
    };
    document.addEventListener('visibilitychange', onHide);
    [poster, near, visible].forEach((o) => o.observe(v));
    return () => {
      [poster, near, visible, classes].forEach((o) => o.disconnect());
      v.removeEventListener('playing', onPlaying);
      clearTimeout(check);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [name, portrait]);

  return <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
