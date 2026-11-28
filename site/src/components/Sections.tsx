import type { CSSProperties, ReactNode } from 'react';
import { CHAPTERS, FLEET, SERVICES, SLOGAN, numerals, type Dict, type Lang } from '../i18n';
import { Logotype, Sceau } from '../brand';
import { WHATSAPP, asset } from '../config';
import { WA_HELLO, waLink } from '../whatsapp';
import { Rich, Title } from '../ui';
import { Loop } from './Loop';

type Props = { d: Dict; lang: Lang };

/** Deuxième écran : qui est Amane. Le film des arcades de Rivoli tient dans l'arche du logo, scellé par le cachet. */
export function Maison({ d, lang }: Props) {
  const num = numerals(lang);
  const promises: [string, string][] = [
    [d.p1t, d.p1],
    [d.p2t, d.p2],
    [d.p3t, d.p3],
  ];
  return (
    <section className="sec maison" id="maison" data-tone="page" aria-labelledby="mt">
      <div className="wrap">
        <div className="maison__haut">
          <div>
            <p className="k eb rv">{d.mk}</p>
            <Title id="mt" html={d.mt} />
            <p className="lead rv">{d.mp}</p>
            <a className="link rv" href="#services">
              {d.cta2}
            </a>
          </div>
          <figure className="maison__vue rv">
            <div className="maison__cadre" data-drift>
              <div className="arche">
                <Loop name="rivoli" />
              </div>
              <Sceau className="maison__sceau" />
            </div>
            <figcaption>{d.bp}</figcaption>
          </figure>
        </div>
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
 * Nos services : une carte par service, dans l'ordre des chapitres. L'image mène au film du service ;
 * « Demander ce service » le choisit dans le formulaire ; WhatsApp ouvre la conversation, le service déjà nommé.
 */
export function ServicesIndex({ d, lang, onService }: Props & { onService: (i: number) => void }) {
  const num = numerals(lang);
  const cartes = CHAPTERS.flatMap((c, ci) =>
    c.services.map((id) => ({ ci, i: SERVICES.findIndex((s) => s.id === id) })),
  );
  return (
    <section className="sec services" id="services" data-tone="page" aria-labelledby="st">
      <div className="wrap">
        <div className="services__tete">
          <div>
            <p className="k eb rv">{d.sk}</p>
            <Title id="st" html={d.st} />
          </div>
          <p className="lead rv">{d.sn}</p>
        </div>
        <ol className="services__grille">
          {cartes.map(({ ci, i }) => {
            const s = SERVICES[i];
            const [nom, ligne] = d[s.key];
            return (
              <li className="service" key={s.id}>
                <a className="service__image" href={`#${s.id}`} tabIndex={-1} aria-hidden="true">
                  <img
                    src={asset(`img/${s.film}-poster.jpg`)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={960}
                    height={540}
                  />
                  <span className="service__chap">
                    {d.chap} {num[ci]}
                  </span>
                </a>
                <div className="service__corps">
                  <h3>
                    <a href={`#${s.id}`}>{nom}</a>
                  </h3>
                  <p>{ligne}</p>
                  <div className="service__actions">
                    <a className="btn" href="#demande" onClick={() => onService(i)}>
                      {d.ask}
                    </a>
                    {WHATSAPP && (
                      <a
                        className="btn ghost service__wa"
                        href={waLink(WA_HELLO[lang](nom))}
                        target="_blank"
                        rel="noopener"
                        aria-label={`${d.wa} — ${nom}`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                          <path d="M4.5 19.5l1.1-3.6A7.8 7.8 0 1 1 8.4 18.6z" strokeLinejoin="round" />
                        </svg>
                        <i aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/**
 * Un chapitre : une ouverture sobre sur une ligne (un filet d'or, le chiffre en italique, le titre, une phrase),
 * puis ses films. Chaque chapitre est un peu plus chaud que le précédent (--ton) : la nuit de l'arrivée cède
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

export function Rituel({ d, lang }: Props) {
  const num = numerals(lang);
  return (
    <section className="rituel" id="rituel" data-tone="bx" aria-labelledby="rt">
      <div className="wrap two">
        <div>
          <p className="k eb rv">{d.rk}</p>
          <Title id="rt" html={d.rt} />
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
        <div className="arche rv" data-drift>
          <Loop name="cles" />
        </div>
      </div>
    </section>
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
 * Le jeu de cartes de la maison. À l'arrivée dans l'écran, les cartes sortent du paquet face cachée,
 * s'ouvrent en éventail puis se retournent une à une. Au survol une carte se lève ; un clic la retourne.
 */
export function Questions({ d }: { d: Dict }) {
  return (
    <section className="sec" id="questions" data-tone="page" aria-labelledby="qt">
      <div className="wrap two">
        <div>
          <p className="k eb rv">{d.qk}</p>
          <Title id="qt" html={d.qt} />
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

export function Footer({ d }: { d: Dict }) {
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
      <p className="cp">© 2026 Amane</p>
    </footer>
  );
}
