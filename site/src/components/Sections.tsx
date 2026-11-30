import type { CSSProperties, ReactNode } from 'react';
import { CHAPTERS, FLEET, SLOGAN, numerals, type Dict, type Lang } from '../i18n';
import { Logotype, Sceau } from '../brand';
import { asset } from '../config';
import { Rich, Title } from '../ui';
import { Loop } from './Loop';
import { PAGES, PAGES_EN, chemin } from '../seo';
import { LIGNE_LEGALE } from '../societe';

type Props = { d: Dict; lang: Lang };

/**
 * Deuxième temps de l'histoire, juste après la porte : la maison se présente.
 * Un manifeste en grand, dont les mots s'allument au fil du défilement, comme une voix qui raconte ;
 * puis l'arche du logo, où passent les arcades de Rivoli, s'élargit jusqu'à occuper l'écran :
 * on entre dans Paris, et le premier chapitre commence. Le mouvement est mené par src/story.ts.
 */
export function Maison({ d, lang }: Props) {
  const num = numerals(lang);
  const promises: [string, string][] = [
    [d.p1t, d.p1],
    [d.p2t, d.p2],
    [d.p3t, d.p3],
  ];
  return (
    <section className="maison" id="maison" data-tone="page" aria-labelledby="mt">
      <div className="maison__recit">
        <p className="k eb rv">{d.mk}</p>
        <Title id="mt" html={d.mt} className="maison__titre" />
        <p className="maison__texte">
          {d.mp.split(/\s+/).map((mot, i) => (
            <span className="mm" key={i}>
              {mot}{' '}
            </span>
          ))}
        </p>
      </div>
      <figure className="maison__ecran">
        <div className="maison__fenetre">
          <Loop name="rivoli" />
        </div>
        <Sceau className="maison__sceau" />
        <figcaption>{d.bp}</figcaption>
      </figure>
      <div className="wrap">
        <div className="promises">
          {promises.map(([t, p], i) => (
            <div className="rv" key={i}>
              <b aria-hidden="true">{num[i]}</b>
              <strong>{t}</strong>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Un chapitre : une ouverture sobre sur une ligne (un filet d'or, le chiffre en italique, le titre, une phrase),
 * puis son grand film et ses autres services en lignes courtes. Chaque chapitre est un peu plus chaud que le précédent (--ton) : la nuit de l'arrivée cède
 * au velours. Le mouvement d'entrée change d'un chapitre à l'autre (src/story.ts, data-entree).
 */
export function Chapitre({ d, lang, index, children }: Props & { index: number; children: ReactNode }) {
  const [title, text] = d.chapters[index];
  const c = CHAPTERS[index];
  const id = `chapitre-${c.id}`;
  const num = numerals(lang)[index];
  return (
    <section
      className="chapitre"
      id={id}
      data-tone="page"
      aria-labelledby={`${id}-t`}
      style={{ '--ton': (index / (CHAPTERS.length - 1)).toFixed(3) } as CSSProperties}
    >
      <header className="chapitre__tete" data-tone="dark" data-entree={index % 4}>
        <span className="chapitre__regle" aria-hidden="true" />
        <div className="chapitre__grille">
          <span className="chapitre__num" aria-hidden="true">
            {num}
          </span>
          <div>
            <p className="k">
              {d.chap} {num}
            </p>
            <Title id={`${id}-t`} html={title} />
          </div>
          <p className="lead">{text}</p>
        </div>
      </header>
      <div className="chapitre__films">{children}</div>
    </section>
  );
}

type FilmProps = {
  id: string;
  name: string;
  portrait?: string;
  kicker: string;
  title: string;
  line: string;
  cta: string;
  onAsk?: () => void;
  /** Numéro du chapitre, déjà écrit dans la numérotation de la langue (« II »). */
  rank?: string;
  /** Image à droite plutôt qu'à gauche : un film sur deux, pour le rythme. */
  flip?: boolean;
  /** Mention sous le texte (liste des cabinets partenaires). */
  note?: string;
  /**
   * Composition, pour que deux films voisins ne se ressemblent pas :
   *  cadre  le film dans un cadre fileté, le texte à côté
   *  arche  le film dans l'arche du logo, plus étroite, le texte à côté
   *  large  le film d'un bord à l'autre de l'écran, le texte posé dessus
   */
  forme?: 'cadre' | 'arche' | 'large';
  /**
   * Premier film d'un chapitre : il arrive derrière deux vantaux bordeaux scellés du cachet,
   * qui s'écartent au défilement pour le révéler (styles.css, « Vantaux »).
   */
  ouvre?: boolean;
};

/**
 * Un service : son film dans un cadre fileté d'or, et à côté (en dessous sur téléphone) ce qu'il propose.
 * Le logotype reste dans l'angle du cadre, quel que soit le recadrage.
 */
export function Film({
  id,
  name,
  portrait,
  kicker,
  title,
  line,
  cta,
  onAsk,
  rank,
  flip,
  note,
  forme = 'cadre',
  ouvre,
}: FilmProps) {
  return (
    <article
      className={`film film--${forme}${flip ? ' flip' : ''}${ouvre ? ' film--ouvre' : ''}`}
      id={id}
      data-tone={forme === 'large' ? 'dark' : undefined}
      aria-labelledby={`${id}-t`}
    >
      <div className="film__cadre rv">
        <Loop name={name} portrait={portrait} />
        {ouvre && (
          <span className="vantaux" aria-hidden="true">
            <i className="vantail g" />
            <i className="vantail d" />
            <Sceau className="vantaux__sceau" />
          </span>
        )}
        <div className="coin" aria-hidden="true">
          {rank && (
            <p className="rang">
              {rank} <i />
            </p>
          )}
          <Logotype className="griffe" decorative />
        </div>
      </div>
      <div className="film__texte">
        <p className="k rv">{kicker}</p>
        <Title as="h3" id={`${id}-t`} html={title} />
        <p className="ln rv">{line}</p>
        {note && <p className="note rv">{note}</p>}
        <a className="btn onbx rv" href="#demande" onClick={onAsk}>
          {cta}
        </a>
      </div>
    </article>
  );
}

export function Flotte({ d }: { d: Dict }) {
  return (
    <section className="sec" id="flotte" data-tone="page" aria-labelledby="ft">
      <div className="wrap">
        <div className="fhead">
          <div>
            <p className="k eb rv">{d.fk}</p>
            <Title id="ft" html={d.ft} />
          </div>
          <p className="lead rv">{d.fp}</p>
        </div>
        <div className="fleet">
          {FLEET.map((f) => (
            <figure className="rv" key={f.key}>
              <div className="ph" data-drift>
                <img
                  src={asset(f.img)}
                  alt={`${d[f.key][0]} — Amane, Paris`}
                  loading="lazy"
                  decoding="async"
                  width={1100}
                  height={1460}
                />
              </div>
              <figcaption>
                <b className="k">{d[f.key][0]}</b>
                <span>{d[f.key][1]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Comment ça se passe, puis les questions : à gauche les quatre temps d'une demande, à droite les réponses.
 */
export function Questions({ d, lang }: Props) {
  const num = numerals(lang);
  return (
    <section className="sec" id="questions" data-tone="page" aria-labelledby="qt">
      <div className="wrap two">
        <div>
          <p className="k eb rv">{d.qk}</p>
          <Title id="qt" html={d.qt} />
          <div className="deroule" id="rituel" aria-label={d.rk}>
            <p className="k">{d.rk}</p>
            <ol className="steps">
              {d.steps.map(([t, p], i) => (
                <li className="step rv" key={i}>
                  <b aria-hidden="true">{num[i]}</b>
                  <div>
                    <strong>{t}</strong>
                    <small>{p}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="qa">
          {d.qa.map(([q, a], i) => (
            <details className="rv" key={i}>
              <summary>
                <span>{q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Une prestation sans film : son nom, une phrase, et la demande. */
type Prestation = { id: string; kicker: string; title: string; line: string; note?: string; onAsk: () => void };

/**
 * Les autres services d'un chapitre, après son grand film : des lignes courtes, côte à côte sur grand écran.
 * Chacune garde son ancre (#voitures, #chauffeur…) et ouvre la demande sur son service.
 */
export function Prestations({ items, cta }: { items: Prestation[]; cta: string }) {
  if (!items.length) return null;
  return (
    <ul className="prestations">
      {items.map((p) => (
        <li className="prestation rv" id={p.id} key={p.id}>
          <p className="k">{p.kicker}</p>
          <Title as="h3" id={`${p.id}-t`} html={p.title} />
          <p className="ln">{p.line}</p>
          {p.note && <p className="note">{p.note}</p>}
          <a className="link prestation__ask" href="#demande" onClick={p.onAsk} aria-describedby={`${p.id}-t`}>
            {cta}
          </a>
        </li>
      ))}
    </ul>
  );
}
export function Footer({ d, lang = 'fr' }: { d: Dict; lang?: string }) {
  // Pages de service : en français sur l'accueil français, en anglais sur les autres langues.
  const pages = lang === 'fr' ? PAGES : PAGES_EN;
  return (
    <footer className="pied" data-tone="bx">
      <Logotype className="pied__logo" />
      <p className="pied__devise" lang="en">
        <Rich html={SLOGAN.join(' ')} />
      </p>
      <div className="txt">
        <span>{d.fo1}</span>
        <span>{d.fo2}</span>
      </div>
      <nav aria-label="Amane">
        <a className="link" href="#services">
          {d.n1}
        </a>
        <a className="link" href="#flotte">
          {d.n3}
        </a>
        <a className="link" href="#questions">
          {d.n4}
        </a>
        <a className="link" href="#demande">
          {d.cta}
        </a>
      </nav>
      <nav className="pied__services" aria-label={lang === 'fr' ? 'Nos services à Paris' : 'Our services in Paris'}>
        {pages.map((p) => (
          <a key={p.slug} href={chemin(p)}>
            {p.h1}
          </a>
        ))}
      </nav>
      <p className="cp">
        © 2026 Amane · {LIGNE_LEGALE} ·{' '}
        <a className="link" href="/mentions-legales/">
          {lang === 'fr' ? 'Mentions légales' : lang === 'es' ? 'Aviso legal' : lang === 'ar' ? 'إشعار قانوني' : 'Legal notice'}
        </a>
        {/* Affiché par public/mesure.js quand la mesure d'audience est active : changer son choix de cookies. */}
        <span data-cookies hidden>
          {' · '}
          <a className="link" href="#cookies">
            {lang === 'ar' ? 'ملفات تعريف الارتباط' : 'Cookies'}
          </a>
        </span>
      </p>
    </footer>
  );
}
