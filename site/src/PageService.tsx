import { renderToString } from 'react-dom/server';
import { Logotype, Sprite } from './brand';
import { PAGES, PAGES_EN, ETAPES, ETAPES_EN, chemin, TOUTES, type PageService } from './seo';

/** Textes de l'interface des pages de service. */
const UI = {
  fr: {
    accueil: '/', demande: '/#demande', services: '/#services', questions: '/#questions',
    nServices: 'Services', nQuestions: 'Questions', nDemande: 'Demande', cta: 'Faire une demande',
    essentiel: 'L’essentiel', pour: 'Ce que nous faisons pour vous', comment: 'Comment ça se passe',
    faq: 'Questions fréquentes', autres: 'Nos autres services à Paris', appelT: 'Une demande, un interlocuteur',
    appelP: 'Réponse sous vingt-quatre heures, souvent dans l’heure.', pied: 'Amane · Conciergerie privée à Paris · © 2026',
    message: (h: string) => `Bonjour Amane, je souhaite une proposition : ${h}.`, locale: 'fr_FR', etapes: ETAPES,
  },
  en: {
    accueil: '/en/', demande: '/en/#demande', services: '/en/#services', questions: '/en/#questions',
    nServices: 'Services', nQuestions: 'Questions', nDemande: 'Request', cta: 'Make a request',
    essentiel: 'In short', pour: 'What we do for you', comment: 'How it works',
    faq: 'Frequently asked questions', autres: 'Our other services in Paris', appelT: 'One request, one point of contact',
    appelP: 'Reply within twenty-four hours, often within the hour.', pied: 'Amane · Private concierge in Paris · © 2026',
    message: (h: string) => `Hello Amane, I would like a proposal: ${h}.`, locale: 'en_GB', etapes: ETAPES_EN,
  },
};
import { WHATSAPP, CONTACT_EMAIL } from './config';
import { waLink } from './whatsapp';
import { ADRESSE, ADRESSE_LD, LIGNE_LEGALE, SOCIETE } from './societe';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Feuille de style des pages de service : courte, en ligne, aux couleurs de la maison. */
const CSS = `
:root{--bx:#5B1622;--bxp:#3B0C15;--or:#B8955C;--orf:#94733F;--creme:#F6F1E8;--pierre:#EFE7DA;--encre:#15110F;--gris:#6B5E52}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--creme);color:var(--encre);font:400 17px/1.7 Jost,system-ui,sans-serif}
a{color:inherit}img{max-width:100%;display:block}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.tete{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px clamp(16px,4vw,48px);background:var(--bxp);color:var(--creme)}
.tete .logo svg{height:34px;width:auto;color:var(--creme)}
.tete nav{display:flex;gap:18px;align-items:center;font-size:12px;letter-spacing:.2em;text-transform:uppercase}
.tete nav a{text-decoration:none;opacity:.85}.tete nav a:hover{opacity:1}
.btn{display:inline-block;padding:14px 26px;border:1px solid var(--or);background:var(--bx);color:var(--creme);text-decoration:none;font:500 12px Jost,sans-serif;letter-spacing:.22em;text-transform:uppercase}
.btn.ghost{background:transparent;color:var(--bx)}
.tete .btn{padding:10px 16px}
.hero{display:grid;grid-template-columns:1.05fr .95fr;min-height:min(78vh,720px);background:var(--bxp);color:var(--creme)}
.hero .txt{padding:clamp(32px,6vw,88px) clamp(16px,5vw,72px);display:flex;flex-direction:column;justify-content:center;gap:18px}
.k{font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--or);margin:0}
h1{font:400 clamp(38px,5.2vw,68px)/1.05 'Bodoni Moda',Georgia,serif;margin:0}
.hero p.lead{font-size:clamp(17px,1.4vw,20px);color:#E9DFCF;max-width:34em;margin:0}
.hero .actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:6px}
.hero .actions .ghost{color:var(--creme)}
.hero figure{margin:0;position:relative;overflow:hidden}
.hero figure img{width:100%;height:100%;object-fit:cover}
main{max-width:1060px;margin:0 auto;padding:clamp(40px,7vw,96px) clamp(16px,4vw,40px)}
section{margin:0 0 clamp(48px,7vw,88px)}
h2{font:400 clamp(28px,3.4vw,42px)/1.15 'Bodoni Moda',Georgia,serif;color:var(--bx);margin:0 0 20px}
.intro p{font-size:clamp(17px,1.3vw,19px);max-width:44em}
.points{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;list-style:none;padding:0;margin:0}
.points li{background:#fff;border:1px solid #E3D6BD;padding:24px 24px 22px;position:relative}
.points li::before{content:"";position:absolute;inset:6px;border:1px solid rgba(184,149,92,.28);pointer-events:none}
.points h3{font:400 22px 'Bodoni Moda',Georgia,serif;color:var(--bx);margin:0 0 6px}
.points p{margin:0;color:#3A2E27}
.etapes{counter-reset:e;list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.etapes li{counter-increment:e;border-top:1px solid var(--or);padding-top:16px}
.etapes li::before{content:counter(e,upper-roman);display:block;font:italic 400 26px 'Bodoni Moda',serif;color:var(--or)}
.etapes b{display:block;font:500 13px Jost,sans-serif;letter-spacing:.18em;text-transform:uppercase;margin:4px 0}
.faq details{border-bottom:1px solid #E3D6BD;padding:16px 0}
.faq summary{cursor:pointer;font:400 20px 'Bodoni Moda',Georgia,serif;color:var(--bx);list-style:none}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";float:right;color:var(--or)}
.faq details[open] summary::after{content:"–"}
.faq p{margin:10px 0 0;color:#3A2E27}
.appel{background:var(--bxp);color:var(--creme);text-align:center;padding:clamp(40px,6vw,72px) 20px}
.appel h2{color:var(--creme)}.appel p{color:#E9DFCF;margin:0 0 24px}
.appel .actions{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}.appel .ghost{color:var(--creme)}
.autres ul{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:10px}
.autres a{display:inline-block;padding:9px 14px;border:1px solid #D9C9A8;text-decoration:none;font-size:14px;color:var(--bx);background:#fff}
.autres a:hover{border-color:var(--or)}
.ariane{font-size:13px;color:var(--gris);margin:0 0 28px}.ariane a{color:var(--gris)}
footer{background:var(--encre);color:#C9B48C;text-align:center;padding:36px 20px;font-size:14px}
footer em{font-family:'Bodoni Moda',serif;color:var(--or)}
footer .legal{font-size:12px;color:#9C8A6A;max-width:60em;margin:14px auto 0;line-height:1.6}footer .legal a{color:#C9B48C}
.mentions{max-width:820px}.mentions h1{color:var(--bx);margin:0 0 32px}.mentions section{margin-bottom:40px}.mentions h2{font-size:clamp(24px,2.6vw,30px)}
.mentions dl{display:grid;grid-template-columns:minmax(0,14em) 1fr;gap:8px 20px;margin:18px 0}.mentions dt{color:var(--gris);font-size:14px;letter-spacing:.06em}.mentions dd{margin:0}
@media (max-width:620px){.mentions dl{grid-template-columns:1fr;gap:2px}.mentions dd{margin-bottom:10px}}
@media (max-width:820px){.hero{grid-template-columns:1fr}.hero figure{height:56vw;order:-1}.points,.etapes{grid-template-columns:1fr}.tete nav .lien{display:none}}
`;

function Page({ p }: { p: PageService }) {
  const L = UI[p.lang || 'fr'];
  const memes = p.lang === 'en' ? PAGES_EN : PAGES;
  const autres = memes.filter((x) => x.slug !== p.slug);
  const message = L.message(p.h1);
  return (
    <>
      <Sprite />
      <header className="tete">
        <a className="logo" href={L.accueil} aria-label="Amane">
          <Logotype />
        </a>
        <nav aria-label="Navigation">
          <a className="lien" href={L.services}>{L.nServices}</a>
          <a className="lien" href={L.questions}>{L.nQuestions}</a>
          <a className="btn" href={L.demande}>{L.nDemande}</a>
        </nav>
      </header>
      <div className="hero">
        <div className="txt">
          <p className="k">{p.k}</p>
          <h1>{p.h1}</h1>
          <p className="lead">{p.intro[0]}</p>
          <div className="actions">
            <a className="btn" href={L.demande}>{L.cta}</a>
            {WHATSAPP && (
              <a className="btn ghost" href={waLink(message)} rel="noopener">
                WhatsApp
              </a>
            )}
          </div>
        </div>
        <figure>
          <img src={`/img/${p.image}.jpg`} alt={`${p.h1} — Amane`} width={1280} height={720} fetchPriority="high" />
        </figure>
      </div>
      <main>
        <p className="ariane">
          <a href={L.accueil}>Amane</a> › <a href={L.services}>{L.nServices}</a> › {p.h1}
        </p>
        <section className="intro">
          <h2>{L.essentiel}</h2>
          <p>{p.intro[1]}</p>
        </section>
        <section>
          <h2>{L.pour}</h2>
          <ul className="points">
            {p.points.map(([t, x]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{L.comment}</h2>
          <ol className="etapes">
            {L.etapes.map(([t, x]) => (
              <li key={t}>
                <b>{t}</b>
                {x}
              </li>
            ))}
          </ol>
        </section>
        <section className="faq">
          <h2>{L.faq}</h2>
          {p.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section className="autres">
          <h2>{L.autres}</h2>
          <ul>
            {autres.map((x) => (
              <li key={x.slug}>
                <a href={chemin(x)}>{x.h1}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <div className="appel">
        <h2>{L.appelT}</h2>
        <p>{L.appelP}</p>
        <div className="actions">
          <a className="btn" href={L.demande}>{L.cta}</a>
          {WHATSAPP && (
            <a className="btn ghost" href={waLink(message)} rel="noopener">
              WhatsApp
            </a>
          )}
        </div>
      </div>
      <footer>
        <p>
          <em>Arrive as a Guest. Leave with a Story.</em>
        </p>
        <p>{L.pied}</p>
        <Legal lang={p.lang || 'fr'} />
      </footer>
    </>
  );
}

/** La ligne légale et le lien vers les mentions, en bas de chaque page. */
function Legal({ lang }: { lang: 'fr' | 'en' }) {
  return (
    <p className="legal">
      {LIGNE_LEGALE} · <a href="/mentions-legales/">{lang === 'en' ? 'Legal notice' : 'Mentions légales'}</a>
    </p>
  );
}

const tel = (n: string) => (n.startsWith('33') && n.length === 11 ? `+33 ${n[2]} ${n.slice(3).replace(/(\d{2})(?=\d)/g, '$1 ')}` : `+${n}`);

/** Mentions légales, conditions de facturation et données personnelles. */
function Mentions() {
  const S = SOCIETE;
  return (
    <>
      <Sprite />
      <header className="tete">
        <a className="logo" href="/" aria-label="Amane">
          <Logotype />
        </a>
        <nav aria-label="Navigation">
          <a className="btn" href="/#demande">Demande</a>
        </nav>
      </header>
      <main className="mentions">
        <p className="ariane">
          <a href="/">Amane</a> › Mentions légales
        </p>
        <h1>Mentions légales</h1>
        <section>
          <h2>Éditeur du site</h2>
          <p>
            Le site amane.paris est édité par <b>{S.raison}</b>, {S.forme} au capital de {S.capital}, immatriculée au {S.rcs} sous le
            numéro {S.siren}.
          </p>
          <dl>
            <dt>Siège social</dt>
            <dd>{ADRESSE}</dd>
            <dt>SIRET</dt>
            <dd>{S.siret}</dd>
            <dt>N° de TVA intracommunautaire</dt>
            <dd>{S.tva}</dd>
            <dt>Code NAF</dt>
            <dd>{S.naf}</dd>
            <dt>Téléphone et WhatsApp</dt>
            <dd>{tel(WHATSAPP)}</dd>
            {CONTACT_EMAIL && (
              <>
                <dt>E-mail</dt>
                <dd>{CONTACT_EMAIL}</dd>
              </>
            )}
            <dt>Directeur de la publication</dt>
            <dd>{S.directeur}</dd>
          </dl>
          <p>Amane est la marque commerciale d’{S.raison}.</p>
        </section>
        <section>
          <h2>Hébergement</h2>
          <p>Le site est hébergé par {S.hebergeur}.</p>
        </section>
        <section>
          <h2>Devis, facturation et paiement</h2>
          <p>
            Chaque prestation fait l’objet d’un devis gratuit et détaillé, en euros, hors taxes et toutes taxes comprises (TVA 20 % sur les
            prestations de services). Le devis vaut contrat dès son acceptation, en ligne ou par signature précédée de la mention « Bon pour
            accord ».
          </p>
          <p>
            Sauf mention contraire sur le devis : acompte de 30 % à la confirmation, solde à la remise des clés ou à la fin de la prestation ;
            dépôt de garantie par pré-autorisation bancaire pour les locations de véhicules. Les factures sont payables à réception, au plus tard
            à la date d’échéance qu’elles indiquent ; aucun escompte n’est accordé pour paiement anticipé.
          </p>
          <p>
            En cas de retard de paiement, des pénalités sont dues au taux de trois fois le taux d’intérêt légal, ainsi que, pour les clients
            professionnels, une indemnité forfaitaire de 40 € pour frais de recouvrement (articles L441-10 et D441-5 du Code de commerce).
          </p>
        </section>
        <section>
          <h2>Données personnelles</h2>
          <p>
            Les informations envoyées par le formulaire de demande ou sur WhatsApp (nom, coordonnées, détails de la demande) servent uniquement
            à vous répondre, à établir les devis et factures et à organiser la prestation. Elles sont conservées le temps de la relation
            commerciale, puis selon les durées légales de conservation des pièces comptables. Elles ne sont ni vendues ni cédées.
          </p>
          <p>
            Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, ou vous opposer à leur traitement, en écrivant à{' '}
            {S.raison}, {ADRESSE}
            {CONTACT_EMAIL ? `, ou à ${CONTACT_EMAIL}` : ''}. Vous pouvez aussi saisir la CNIL (cnil.fr).
          </p>
          <p>
            Mesure d’audience : aucun cookie de mesure ni de publicité n’est déposé sans votre accord, donné ou refusé dans le bandeau
            affiché à la première visite. Votre choix est conservé six mois.
          </p>
        </section>
        <section>
          <h2>Propriété intellectuelle</h2>
          <p>
            La marque Amane, le logotype, les textes, images et films de ce site sont protégés. Toute reproduction sans autorisation écrite
            d’{S.raison} est interdite.
          </p>
        </section>
      </main>
      <footer>
        <p>
          <em>Arrive as a Guest. Leave with a Story.</em>
        </p>
        <Legal lang="fr" />
      </footer>
    </>
  );
}

/** La page des mentions légales, en HTML statique. */
export function renderMentions(site: string, fonts: { bodoni: string; jost: string }) {
  const body = renderToString(<Mentions />);
  return `<!doctype html>
<html lang="fr" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#3B0C15">
<title>Mentions légales | Amane</title>
<meta name="description" content="Mentions légales d’Amane, marque d’${esc(SOCIETE.raison)} (${esc(SOCIETE.rcs)} ${esc(SOCIETE.siren)}) : éditeur, hébergement, facturation et données personnelles.">
<link rel="canonical" href="${site}/mentions-legales/">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" href="${fonts.bodoni}" crossorigin>
<style>@font-face{font-family:'Bodoni Moda';src:url(${fonts.bodoni}) format('woff2');font-weight:400;font-display:swap}@font-face{font-family:Jost;src:url(${fonts.jost}) format('woff2');font-weight:300 500;font-display:swap}${CSS.replace(/\n/g, '')}</style>
</head>
<body>
${body}
</body>
</html>
`;
}
function donnees(p: PageService, site: string) {
  const url = site + chemin(p);
  const L = UI[p.lang || 'fr'];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: p.h1,
        description: p.desc,
        url,
        image: `${site}/img/${p.image}.jpg`,
        serviceType: p.h1,
        areaServed: [
          ...(p.zone ? [{ '@type': 'Place', name: p.zone }] : []),
          { '@type': 'City', name: 'Paris' },
          { '@type': 'AdministrativeArea', name: 'Île-de-France' },
        ],
        // L'entreprise est décrite en entier sur l'accueil ; ici, l'essentiel pour que la page se suffise.
        provider: {
          '@type': 'LocalBusiness',
          '@id': `${site}/#amane`,
          name: 'Amane',
          url: `${site}/`,
          image: `${site}/og.jpg`,
          logo: `${site}/img/logo-amane.png`,
          priceRange: '€€€€',
          legalName: SOCIETE.raison,
          vatID: SOCIETE.tva,
          address: ADRESSE_LD,
        },
        availableLanguage: ['fr', 'en', 'es', 'ar'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Amane', item: site + L.accueil },
          { '@type': 'ListItem', position: 2, name: p.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: p.lang || 'fr',
        mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

/** La page complète d'un service, en HTML statique (sans JavaScript). */
export function renderService(p: PageService, site: string, fonts: { bodoni: string; jost: string }) {
  const lang = p.lang || 'fr';
  const url = site + chemin(p);
  const body = renderToString(<Page p={p} />);
  // Versions dans l'autre langue (hreflang) : la page française sert de version par défaut.
  const jumelle = p.alt ? TOUTES().find((x) => x.slug === p.alt && (x.lang || 'fr') !== lang) : undefined;
  const fr = lang === 'fr' ? p : jumelle;
  const hreflang = jumelle
    ? [p, jumelle].map((x) => `<link rel="alternate" hreflang="${x.lang || 'fr'}" href="${site + chemin(x)}">`).join('\n') +
      (fr ? `\n<link rel="alternate" hreflang="x-default" href="${site + chemin(fr)}">` : '')
    : '';
  return `<!doctype html>
<html lang="${lang}" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#3B0C15">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
${hreflang}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Amane">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/img/${p.image}.jpg">
<meta property="og:locale" content="${UI[lang].locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" href="${fonts.bodoni}" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="${fonts.jost}" crossorigin>
<style>@font-face{font-family:'Bodoni Moda';src:url(${fonts.bodoni}) format('woff2');font-weight:400;font-display:swap}@font-face{font-family:Jost;src:url(${fonts.jost}) format('woff2');font-weight:300 500;font-display:swap}${CSS.replace(/\n/g, '')}</style>
<script type="application/ld+json">${JSON.stringify(donnees(p, site)).replace(/</g, '\\u003c')}</script>
</head>
<body>
${body}
</body>
</html>
`;
}

export { PAGES, TOUTES, chemin };
