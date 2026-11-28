import { useEffect, useState } from 'react';
import { CHAPTERS, SERVICES, dict, numerals, type Lang } from './i18n';
import { CABINETS } from './config';
import { useScenes } from './scenes';
import { Sprite } from './brand';
import { Nav } from './components/Nav';
import { Fil } from './components/Fil';
import { Epilogue, Hero } from './components/Hero';
import { Rideau } from './components/Rideau';
import { Jeu } from './components/Jeu';
import { Realisations } from './components/Realisations';
import { Chapitre, Film, Flotte, Footer, Maison, Questions, Rituel } from './components/Sections';
import { RequestForm } from './components/RequestForm';

const FORMES = ['cadre', 'large', 'arche'] as const;

export function App({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const num = numerals(lang);
  const [service, setService] = useState(0);
  const cabinets = CABINETS.length ? `${d.eList} : ${CABINETS.join(' · ')}` : undefined;

  useScenes();
  // Le récit en mouvement (src/story.ts, avec GSAP) : chargé à part, une fois la page affichée.
  // Ce qu'il anime quitte l'apparition simple ci-dessous.
  useEffect(() => {
    let dead = false;
    let undo: (() => void) | undefined;
    import('./story').then(({ startStory }) => {
      if (!dead) undo = startStory();
    });
    return () => {
      dead = true;
      undo?.();
    };
  }, []);

  // Apparition des blocs à l'entrée dans l'écran, une seule fois.
  // Le défilement reste celui du navigateur (molette, pavé, doigt) : aucun lissage ajouté par-dessus.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -7% 0px' },
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Les films se suivent sans se ressembler : trois compositions en alternance, dans l'ordre de la page,
  // et l'image change de côté d'un film à cadre (ou en arche) au suivant.
  let k = 0;
  let side = 0;
  const mise = () => {
    const forme = FORMES[k++ % FORMES.length];
    return { forme, flip: forme !== 'large' && side++ % 2 === 1 };
  };

  return (
    <>
      <Sprite />
      <Rideau />
      <a className="skip" href="#maison">
        {d.skip}
      </a>
      <Nav d={d} lang={lang} />
      <Fil d={d} lang={lang} />
      <main>
        <Hero d={d} />
        <Maison d={d} lang={lang} />
        {/* « Services » dans le menu mène ici : les chapitres sont la carte de la maison. */}
        <div id="services">
          {CHAPTERS.map((c, ci) => (
            <Chapitre key={c.id} d={d} lang={lang} index={ci}>
              {c.services.map((id, si) => {
                const i = SERVICES.findIndex((s) => s.id === id);
                const s = SERVICES[i];
                return (
                  <Film
                    key={s.id}
                    id={s.id}
                    name={s.film}
                    portrait={s.portrait}
                    kicker={d[s.key][2]}
                    title={d[s.key][0]}
                    line={d[s.key][1]}
                    cta={d.ask}
                    onAsk={() => setService(i)}
                    rank={num[ci]}
                    {...mise()}
                    ouvre={si === 0}
                    note={s.id === 'esthetique' ? cabinets : undefined}
                  />
                );
              })}
              {/* La flotte clôt le chapitre de la route. */}
              {c.id === 'route' && <Flotte d={d} />}
              {/* Ce que la maison a créé : films, visuels et sites, à la suite du film « Création & marketing ». */}
              {c.id === 'image' && <Realisations d={d} lang={lang} />}
              {/* L'accueil à l'aéroport clôt le premier chapitre : ce n'est pas un service à part, c'est la promesse. */}
              {ci === 0 && (
                <Film
                  id="monde"
                  name="arrivee"
                  kicker={d.intl}
                  title={d.it}
                  line={d.ip}
                  cta={d.cta}
                  rank={num[ci]}
                  {...mise()}
                />
              )}
            </Chapitre>
          ))}
        </div>
        {/* Après les chapitres : comment l'histoire s'écrit, les questions, le souvenir, puis la porte se referme. */}
        <Rituel d={d} lang={lang} />
        <Questions d={d} />
        <Jeu d={d} />
        <Epilogue d={d} />
        <RequestForm d={d} lang={lang} service={service} onService={setService} />
      </main>
      <Footer d={d} />
    </>
  );
}
