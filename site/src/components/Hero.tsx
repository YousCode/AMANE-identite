import { useEffect, useRef } from 'react';
import { SLOGAN, type Dict } from '../i18n';
import { Rich, Title, reducedMotion } from '../ui';
import { asset } from '../config';
import { Defile } from './Defile';

/**
 * Le film du prologue : la porte cochère d'un hôtel particulier, qui s'ouvre au fil du défilement (public/video/prologue*.mp4, scripts/encoder-defile.sh),
 * avec sa version cadrée en hauteur pour les téléphones tenus à la verticale (m-prologue).
 */
const FILM = 'prologue';
const POSTER = asset(`img/${FILM}-poster.jpg`);
const POSTER_PORTRAIT = asset(`img/m-${FILM}-poster.jpg`);
/** Même règle que Defile.tsx pour choisir la version en hauteur (moins de 761 px de large, écran plus haut que large). */
const EN_HAUTEUR = '(max-width: 760px) and (orientation: portrait)';
/** L'épilogue montre la même porte, refermée : la première image du film du prologue. */
/** Adoucissement « smootherstep » : le mouvement démarre et s'arrête sans à-coup. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const clamp = (x: number) => Math.min(1, Math.max(0, x));

/**
 * Prologue : « Arrive as a Guest. » On s'avance vers une porte cochère, qui s'ouvre au rythme du défilement.
 * La section est plus haute que l'écran et son image reste collée à l'écran (position: sticky, natif :
 * rien n'est épinglé par script, le doigt garde la main). En descendant, le film avance (en remontant,
 * il recule), le texte s'efface, puis la ville se fond dans le papier de la maison.
 * L'affiche (première image du film) s'affiche tout de suite ; le film la recouvre dès qu'il est prêt.
 */
export function Hero({ d }: { d: Dict }) {
  const section = useRef<HTMLElement>(null);
  /** Où en est le film, de 0 à 1 : lu par Defile à chaque image. */
  const film = useRef(0);

  useEffect(() => {
    const el = section.current;
    if (!el || reducedMotion()) return;
    el.classList.add('immersif');
    let raf = 0;
    const render = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      // 0 → 0,85 : le film défile du début à la fin ; 0,8 → 1 : la ville se fond dans le papier.
      film.current = clamp(p / 0.85);
      el.style.setProperty('--avance', ease(clamp(p / 0.6)).toFixed(3));
      el.style.setProperty('--texte', clamp(p / 0.26).toFixed(3));
      el.style.setProperty('--fondu', clamp((p - 0.8) / 0.2).toFixed(3));
    };
    const ask = () => {
      if (!raf) raf = requestAnimationFrame(render);
    };
    render();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', ask);
      removeEventListener('resize', ask);
      el.classList.remove('immersif');
    };
  }, []);

  return (
    <section className="hero" id="haut" data-tone="dark" ref={section} aria-labelledby="h1">
      <div className="pin">
        <picture>
          <source media={EN_HAUTEUR} srcSet={POSTER_PORTRAIT} width={1080} height={1920} />
          <img
            className="door"
            src={POSTER}
            alt={d.heroAlt}
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="door ville">
          <Defile name={FILM} avance={film} />
        </div>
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
 * Épilogue : « Leave with a Story. » La porte du prologue, refermée, et la devise qui s'achève,
 * juste avant le formulaire.
 */
export function Epilogue({ d }: { d: Dict }) {
  return (
    <section className="hero epilogue" id="epilogue" data-tone="dark" aria-labelledby="ep-t">
      <div className="pin">
        <picture>
          <source media={EN_HAUTEUR} srcSet={POSTER_PORTRAIT} width={1080} height={1920} />
          <img className="door" src={POSTER} alt="" width={1920} height={1080} loading="lazy" decoding="async" />
        </picture>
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
