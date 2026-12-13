import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Le récit en mouvement : « Arrive as a Guest, Leave with a Story ».
 *
 * Tous les mouvements liés au défilement sont ici (GSAP + ScrollTrigger). Ils suivent le défilement du
 * navigateur sans jamais le remplacer : aucun épinglage, aucun défilement adouci. Le doigt garde la main,
 * sur téléphone comme à la souris ; remonter rejoue l'histoire à l'envers.
 *
 * Pour que la page ne se répète pas, chaque chapitre a son entrée (data-entree, de 0 à 3) et les films
 * se révèlent tour à tour en iris, en volet, en rideau ou en losange. Le premier film de chaque chapitre
 * arrive derrière la porte cochère (deux vantaux qui s'écartent).
 *
 * Sur grand écran, les révélations découpent l'image (clip-path) ; sur téléphone, elles ne bougent que
 * transform et opacity, que le téléphone calcule sans effort. Avec « réduire les animations », rien ne bouge.
 *
 * Un élément pris en charge ici perd sa classe « rv » : l'apparition simple (App.tsx) ne s'en occupe plus.
 *
 * Ce module (et GSAP avec lui) est chargé à part, une fois la page affichée (App.tsx) : le premier
 * affichage reste aussi léger qu'avant. Renvoie de quoi tout défaire.
 */
export function startStory(): () => void {
  {
    if (typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const pris = new Set<Element>();
    /** Prend l'élément en charge : il quitte l'apparition simple. */
    const own = <T extends Element>(els: T | T[] | NodeListOf<T> | null | undefined): T[] => {
      const list = !els ? [] : els instanceof Element ? [els] : [...els];
      list.forEach((el) => {
        el.classList.remove('rv', 'in', 'split');
        pris.add(el);
      });
      return list;
    };
    const words = (el: Element | null) => (el ? [...el.querySelectorAll<HTMLElement>('.c')] : []);
    const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
      ...root.querySelectorAll<T>(sel),
    ];

    const mm = gsap.matchMedia();

    mm.add({ grand: '(min-width: 761px)', petit: '(max-width: 760px)' }, (ctx) => {
      const grand = !!ctx.conditions?.grand;

      // Le prologue (Paris la nuit, au rythme du défilement) est mené par src/components/Hero.tsx.

      // ─── Chapitres : quatre entrées, en alternance ───
      $('.chapitre__tete').forEach((tete) => {
        const entree = Number(tete.dataset.entree ?? 0);
        const regle = tete.querySelector('.chapitre__regle');
        const num = tete.querySelector('.chapitre__num');
        const titre = own(tete.querySelector('h2'))[0];
        const mots = words(titre);
        const autour = own($('.k, .lead', tete));

        // Le filet d'or se trace avec le défilement.
        gsap.fromTo(
          regle,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', scrollTrigger: { trigger: tete, start: 'top 92%', end: 'top 50%', scrub: 0.6 } },
        );

        // Le chiffre : il monte, glisse, s'impose ou bascule, selon le chapitre. Lié au défilement.
        const numDe = [
          { yPercent: 70, opacity: 0 },
          { xPercent: -45, opacity: 0 },
          { scale: 1.7, opacity: 0, transformOrigin: '0% 100%' },
          { rotationX: -95, opacity: 0, transformPerspective: 700, transformOrigin: '50% 100%' },
        ][entree % 4];
        gsap.from(num, {
          ...numDe,
          ease: 'power2.out',
          scrollTrigger: { trigger: tete, start: 'top 88%', end: 'top 48%', scrub: 0.8 },
        });

        // Le titre : les mots montent, glissent penchés, éclosent au hasard ou tombent d'en haut.
        const motsDe = [
          { yPercent: 115, stagger: 0.06, duration: 1.1, ease: 'power3.out' },
          { opacity: 0, x: -34, skewX: -10, stagger: 0.05, duration: 1, ease: 'power3.out' },
          {
            opacity: 0,
            scale: 0.55,
            y: 14,
            stagger: { each: 0.05, from: 'random' as const },
            duration: 0.9,
            ease: 'back.out(1.6)',
          },
          { yPercent: -115, stagger: 0.07, duration: 1.1, ease: 'power3.out' },
        ][entree % 4];
        const tl = gsap.timeline({ scrollTrigger: { trigger: tete, start: 'top 80%', once: true } });
        tl.from(mots, motsDe).from(
          autour,
          { opacity: 0, y: 18, stagger: 0.12, duration: 0.9, ease: 'power2.out' },
          0.25,
        );
      });

      // ─── Films : une révélation différente à chaque fois, puis l'image respire dans son cadre ───
      // Les découpes finissent au-delà du cadre : son filet d'or et son ombre restent visibles.
      const revelations = grand
        ? [
            { clipPath: 'circle(14% at 50% 50%)', to: 'circle(130% at 50% 50%)' }, // iris
            { clipPath: 'inset(-20% -20% 120% -20%)', to: 'inset(-20% -20% -20% -20%)' }, // volet qui descend
            { clipPath: 'inset(-20% 50% -20% 50%)', to: 'inset(-20% -20% -20% -20%)' }, // rideau depuis le centre
            {
              clipPath: 'polygon(50% -20%, 50% -20%, 50% 120%, 50% 120%)',
              to: 'polygon(-20% -20%, 120% -20%, 120% 120%, -20% 120%)',
            }, // fente qui s'élargit
          ]
        : [];
      $('.film').forEach((film, i) => {
        const cadre = film.querySelector<HTMLElement>('.film__cadre');
        const video = film.querySelector('video');
        if (!cadre) return;
        own(cadre);

        // L'image glisse doucement dans son cadre pendant toute la traversée de l'écran.
        gsap.fromTo(
          video,
          { yPercent: -7, scale: 1.18 },
          {
            yPercent: 7,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: { trigger: cadre, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );

        const vantaux = cadre.querySelector('.vantaux');
        if (vantaux) {
          // La porte cochère : les vantaux s'écartent, le cachet s'efface.
          const porte = gsap.timeline({
            scrollTrigger: { trigger: cadre, start: 'top 82%', end: 'top 22%', scrub: 0.7 },
          });
          porte
            .to(
              vantaux.querySelector('.vantaux__sceau'),
              { opacity: 0, scale: 1.35, duration: 0.3, ease: 'power1.in' },
              0,
            )
            .to(vantaux.querySelector('.vantail.g'), { xPercent: -101, duration: 1, ease: 'power2.inOut' }, 0.1)
            .to(vantaux.querySelector('.vantail.d'), { xPercent: 101, duration: 1, ease: 'power2.inOut' }, 0.1);
        } else if (grand) {
          const r = revelations[i % revelations.length];
          gsap.fromTo(
            cadre,
            { clipPath: r.clipPath },
            {
              clipPath: r.to,
              ease: 'power2.out',
              scrollTrigger: { trigger: cadre, start: 'top 92%', end: 'top 38%', scrub: 0.6 },
            },
          );
        } else {
          // Téléphone : le cadre se pose, de trois façons.
          const de = [
            { scale: 0.86, opacity: 0.2 },
            { y: 70, opacity: 0.2 },
            { scale: 1.08, opacity: 0 },
          ][i % 3];
          gsap.from(cadre, {
            ...de,
            ease: 'power2.out',
            scrollTrigger: { trigger: cadre, start: 'top 96%', end: 'top 55%', scrub: 0.5 },
          });
        }

        // Le texte : surtitre, titre mot à mot, phrase, bouton.
        const texte = film.querySelector('.film__texte');
        if (texte) {
          const titre = own(texte.querySelector('h3'))[0];
          const reste = own($('.k, .ln, .note, .btn', texte));
          const k = reste.filter((el) => el.classList.contains('k'));
          const suite = reste.filter((el) => !el.classList.contains('k'));
          // Derrière la porte, le texte attend qu'elle soit presque ouverte.
          const declic = vantaux
            ? { trigger: cadre, start: 'top 32%', once: true }
            : { trigger: texte, start: 'top 85%', once: true };
          gsap
            .timeline({ scrollTrigger: declic })
            .from(k, { opacity: 0, x: i % 2 ? 24 : -24, duration: 0.8, ease: 'power2.out' })
            .from(words(titre), { yPercent: 115, stagger: 0.05, duration: 1, ease: 'power3.out' }, 0.1)
            .from(suite, { opacity: 0, y: 22, stagger: 0.12, duration: 0.9, ease: 'power2.out' }, 0.4);
        }
        const coin = cadre.querySelector('.coin');
        if (coin) {
          gsap.from(coin, {
            opacity: 0,
            y: 12,
            duration: 1,
            scrollTrigger: { trigger: cadre, start: 'top 60%', once: true },
          });
        }
      });

      // ─── La maison ───
      const maison = document.getElementById('maison');
      if (maison) {
        // Le manifeste : ses mots s'allument un à un, au rythme du défilement, comme une voix qui raconte.
        const texte = maison.querySelector('.maison__texte');
        gsap.fromTo(
          $('.mm', maison),
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: texte, start: 'top 82%', end: 'bottom 48%', scrub: true },
          },
        );
        // L'arche s'élargit jusqu'à occuper l'écran : on entre dans Paris.
        const fenetre = maison.querySelector('.maison__fenetre');
        const entree = { trigger: fenetre, start: 'top 88%', end: 'top 12%', scrub: true };
        gsap.fromTo(
          fenetre,
          {
            clipPath: grand
              ? 'inset(0% 37% 0% 37% round 999px 999px 0px 0px)'
              : 'inset(0% 15% 0% 15% round 999px 999px 0px 0px)',
          },
          { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'none', scrollTrigger: entree },
        );
        gsap.fromTo(
          fenetre?.querySelector('video') ?? [],
          { scale: 1.3 },
          { scale: 1, ease: 'none', scrollTrigger: entree },
        );
        // Le cachet tourne et s'efface quand l'arche s'ouvre.
        gsap.fromTo(
          maison.querySelector('.maison__sceau'),
          { xPercent: -50, yPercent: -50, rotation: -25, opacity: 1 },
          { rotation: 40, opacity: 0, ease: 'none', scrollTrigger: { ...entree, end: 'top 35%' } },
        );
        const promesses = own($('.promises > div', maison));
        gsap.from(promesses, {
          opacity: 0,
          y: 50,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: maison.querySelector('.promises'), start: 'top 85%', once: true },
        });
      }

      // ─── La flotte : les voitures se rangent, chacune avec un léger angle ───
      const voitures = own($('#flotte .fleet figure'));
      if (voitures.length) {
        gsap.from(voitures, {
          opacity: 0,
          y: 90,
          rotation: (k) => (k % 2 ? 2.5 : -2.5),
          stagger: 0.12,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#flotte .fleet', start: 'top 85%', once: true },
        });
      }

      // ─── Les autres services d'un chapitre : les lignes montent l'une après l'autre ───
      $('.prestations').forEach((liste) => {
        gsap.from(own($('.prestation', liste)), {
          opacity: 0,
          y: 44,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: liste, start: 'top 86%', once: true },
        });
      });

      // ─── Comment ça se passe : chaque étape s'allume à son tour, au fil du défilement ───
      own($('#questions .step')).forEach((step) => {
        gsap.fromTo(
          step,
          { opacity: 0.18, x: -16 },
          {
            opacity: 1,
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: step, start: 'top 86%', end: 'top 56%', scrub: 0.5 },
          },
        );
      });

      // ─── Les questions ───
      const questions = own($('#questions .qa details'));
      if (questions.length) {
        gsap.from(questions, {
          opacity: 0,
          y: 30,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: '#questions .qa', start: 'top 85%', once: true },
        });
      }

      // ─── La demande : la carte se lève vers vous, puis se compose ; les lignes directes arrivent de côté ───
      const demande = document.getElementById('demande');
      if (demande) {
        const carte = own(demande.querySelector<HTMLElement>('.card'))[0];
        const lignes = own($('.lignes li', demande));
        const vers = document.documentElement.dir === 'rtl' ? 1 : -1;
        // Une fois arrivé, chaque élément rend la main au CSS (survol, sélection, étapes).
        const net = { clearProps: 'transform,opacity' };
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: demande, start: 'top 72%', once: true },
        });
        // Le parchemin monte fermé, se fixe à l'écran et s'y déroule au rythme du défilement.
        // Une fois déroulé, il le reste, et le cachet de cire Amane s'y pose.
        const parchemin = carte?.closest<HTMLElement>('.parchemin');
        const scene = carte?.closest<HTMLElement>('.scene-parchemin');
        if (carte && parchemin && scene) {
          let fini = false;
          // La scène s'allonge : le parchemin, fixé à l'écran, a le temps de se dérouler (styles.css, « Le parchemin »).
          scene.dataset.deroulable = '';
          const deroule = gsap.fromTo(
            parchemin,
            { '--deroule': 0 },
            {
              '--deroule': 1,
              ease: 'none',
              scrollTrigger: {
                trigger: scene,
                start: 'top 70%',
                end: 'bottom bottom',
                scrub: 0.6,
                onLeave: () => finir(),
              },
            },
          );
          const finir = () => {
            if (fini) return;
            fini = true;
            deroule.scrollTrigger?.kill();
            deroule.kill();
            gsap.to(parchemin, {
              '--deroule': 1,
              duration: 0.7,
              ease: 'power2.out',
              onComplete: () => {
                carte.dataset.cachet = '';
              },
            });
          };
          // Au clavier ou par un lien direct vers un champ : le parchemin s'ouvre d'un coup.
          carte.addEventListener('focusin', finir, { once: true });
          // Arrivée par un lien « Faire une demande » (menu, bouton, page de service) : le parchemin s'ouvre en entier.
          const parLien = (e: MouseEvent) => {
            if ((e.target as Element | null)?.closest?.('a[href$="#demande"]')) finir();
          };
          document.addEventListener('click', parLien);
          if (location.hash === '#demande') finir();
        }
        tl.from(lignes, { opacity: 0, x: 44 * vers, duration: 0.9, stagger: 0.12, ...net }, 0.25);
      }

      // ─── Les autres titres de la page : mot à mot ───
      $('main h2.split, main .devise.split').forEach((h) => {
        if (pris.has(h) || h.closest('.hero:not(.epilogue)')) return;
        own(h);
        gsap.from(words(h), {
          yPercent: 115,
          stagger: 0.05,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 86%', once: true },
        });
      });
    });

    // Les polices et les images changent la hauteur de la page : on remesure une fois qu'elles sont là.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    addEventListener('load', refresh, { once: true });
    return () => {
      removeEventListener('load', refresh);
      mm.revert();
    };
  }
}
