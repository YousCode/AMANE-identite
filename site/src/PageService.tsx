import { renderToString } from 'react-dom/server';
import { Logotype, Sprite } from './brand';
import { PAGES, ETAPES, type PageService } from './seo';
import { WHATSAPP } from './config';
import { waLink } from './whatsapp';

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
@media (max-width:820px){.hero{grid-template-columns:1fr}.hero figure{height:56vw;order:-1}.points,.etapes{grid-template-columns:1fr}.tete nav .lien{display:none}}
`;

function Page({ p }: { p: PageService }) {
  const autres = PAGES.filter((x) => x.slug !== p.slug);
  const message = `Bonjour Amane, je souhaite une proposition : ${p.h1}.`;
  return (
    <>
      <Sprite />
      <header className="tete">
        <a className="logo" href="/" aria-label="Amane, accueil">
          <Logotype />
        </a>
        <nav aria-label="Navigation">
          <a className="lien" href="/#services">Services</a>
          <a className="lien" href="/#questions">Questions</a>
          <a className="btn" href="/#demande">Demande</a>
        </nav>
      </header>
      <div className="hero">
        <div className="txt">
          <p className="k">{p.k}</p>
          <h1>{p.h1}</h1>
          <p className="lead">{p.intro[0]}</p>
          <div className="actions">
            <a className="btn" href="/#demande">Faire une demande</a>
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
          <a href="/">Amane</a> › <a href="/#services">Services</a> › {p.h1}
        </p>
        <section className="intro">
          <h2>L’essentiel</h2>
          <p>{p.intro[1]}</p>
        </section>
        <section>
          <h2>Ce que nous faisons pour vous</h2>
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
          <h2>Comment ça se passe</h2>
          <ol className="etapes">
            {ETAPES.map(([t, x]) => (
              <li key={t}>
                <b>{t}</b>
                {x}
              </li>
            ))}
          </ol>
        </section>
        <section className="faq">
          <h2>Questions fréquentes</h2>
          {p.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section className="autres">
          <h2>Nos autres services à Paris</h2>
          <ul>
            {autres.map((x) => (
              <li key={x.slug}>
                <a href={`/${x.slug}/`}>{x.h1}</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <div className="appel">
        <h2>Une demande, un interlocuteur</h2>
        <p>Réponse sous vingt-quatre heures, souvent dans l’heure.</p>
        <div className="actions">
          <a className="btn" href="/#demande">Faire une demande</a>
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
        <p>Amane · Conciergerie privée à Paris · © 2026</p>
      </footer>
    </>
  );
}

function donnees(p: PageService, site: string) {
  const url = `${site}/${p.slug}/`;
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
        areaServed: [{ '@type': 'City', name: 'Paris' }, { '@type': 'AdministrativeArea', name: 'Île-de-France' }],
        provider: { '@id': `${site}/#amane` },
        availableLanguage: ['fr', 'en', 'es', 'ar'],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Amane', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: p.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: 'fr',
        mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

/** La page complète d'un service, en HTML statique (sans JavaScript). */
export function renderService(p: PageService, site: string, fonts: { bodoni: string; jost: string }) {
  const url = `${site}/${p.slug}/`;
  const body = renderToString(<Page p={p} />);
  return `<!doctype html>
<html lang="fr" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#3B0C15">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Amane">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/img/${p.image}.jpg">
<meta property="og:locale" content="fr_FR">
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

export { PAGES };
