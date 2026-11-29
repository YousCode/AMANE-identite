import { useEffect, useState } from 'react';
import { CHAPTERS, SERVICES, dict, numerals, type Lang } from './i18n';
import { CABINETS } from './config';
import { useScenes } from './scenes';
import { Sprite } from './brand';
import { Nav } from './components/Nav';
import { Fil } from './components/Fil';
import { Epilogue, Hero } from './components/Hero';
import { Rideau } from './components/Rideau';
import { Realisations } from './components/Realisations';
import { Chapitre, Film, Flotte, Footer, Maison, Prestations, Questions } from './components/Sections';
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

  // Les quatre grands films ne se ressemblent pas : cadre, large, arche, cadre (src/components/Sections.tsx, Film).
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
        {/* « Services » dans le menu mène ici : quatre chapitres, un grand film chacun, puis les autres services en lignes. */}
        <div id="services">
          {CHAPTERS.map((c, ci) => {
            const items = c.services.map((id) => SERVICES.findIndex((s) => s.id === id));
            // Le voyage s'ouvre sur l'arrivée (le jet, la passerelle) : tous ses services passent en lignes.
            const lead = c.id === 'voyage' ? -1 : items[0];
            const rest = c.id === 'voyage' ? items : items.slice(1);
            return (
              <Chapitre key={c.id} d={d} lang={lang} index={ci}>
                {lead === -1 ? (
                  <Film
                    id="monde"
                    name="arrivee"
                    kicker={d.intl}
                    title={d.it}
                    line={d.ip}
                    cta={d.cta}
                    rank={num[ci]}
                    forme={FORMES[ci % FORMES.length]}
                    ouvre
                  />
                ) : (
                  <Film
                    id={SERVICES[lead].id}
                    name={SERVICES[lead].film}
                    portrait={SERVICES[lead].portrait}
                    kicker={d[SERVICES[lead].key][2]}
                    title={d[SERVICES[lead].key][0]}
                    line={d[SERVICES[lead].key][1]}
                    cta={d.ask}
                    onAsk={() => setService(lead)}
                    rank={num[ci]}
                    forme={FORMES[ci % FORMES.length]}
                    flip={ci % 2 === 1}
                    ouvre
                  />
                )}
                <Prestations
                  cta={d.ask}
                  items={rest.map((i) => ({
                    id: SERVICES[i].id,
                    kicker: d[SERVICES[i].key][2],
                    title: d[SERVICES[i].key][0],
                    line: d[SERVICES[i].key][1],
                    note: SERVICES[i].id === 'esthetique' ? cabinets : undefined,
                    onAsk: () => setService(i),
                  }))}
                />
                {/* La flotte clôt le voyage ; les réalisations suivent le film de la création. */}
                {c.id === 'voyage' && <Flotte d={d} />}
                {c.id === 'image' && <Realisations d={d} lang={lang} />}
              </Chapitre>
            );
          })}
        </div>
        {/* Après les chapitres : comment ça se passe et les questions, puis la porte se referme. */}
        <Questions d={d} lang={lang} />
        <Epilogue d={d} />        <RequestForm d={d} lang={lang} service={service} onService={setService} />
      </main>
      <Footer d={d} lang={lang} />
    </>
  );
}
