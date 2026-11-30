// Écrit une page HTML complète par langue (/, /en/, /es/, /ar/), le plan du site et robots.txt.
// Lancé par `npm run build`, après les builds client et serveur de Vite.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

// Adresse publique du site. Elle sert aux balises canoniques, hreflang, au plan du site et à robots.txt :
// même un déploiement d'aperçu doit désigner le domaine officiel. SITE_URL permet de la remplacer (tests locaux).
const site = (process.env.SITE_URL || 'https://amane.paris').replace(/\/+$/, '');

const { render, renderPages, renderLegal, LANGS, LANG_META } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

// Mesure (public/mesure.js) : active seulement si un identifiant Google est fourni au build
// (variables GitHub GA4_ID, GADS_ID, GADS_CONV_DEMANDE, GADS_CONV_WHATSAPP, GADS_CONV_APPEL).
const env = (k, re) => {
  const v = String(process.env[k] || '').trim();
  return re.test(v) ? v : '';
};
const mesure = {
  ga4: env('GA4_ID', /^G-[A-Z0-9]{4,20}$/),
  ads: env('GADS_ID', /^AW-\d{6,15}$/),
  convDemande: env('GADS_CONV_DEMANDE', /^[A-Za-z0-9_-]{4,40}$/),
  convWhatsapp: env('GADS_CONV_WHATSAPP', /^[A-Za-z0-9_-]{4,40}$/),
  convAppel: env('GADS_CONV_APPEL', /^[A-Za-z0-9_-]{4,40}$/),
};
const balisesMesure =
  mesure.ga4 || mesure.ads
    ? `<script>window.AMANE_MESURE=${JSON.stringify(mesure)}</script><script src="/mesure.js" defer></script>\n`
    : '';
console.log(balisesMesure ? `mesure active (${[mesure.ga4, mesure.ads].filter(Boolean).join(', ')})` : 'mesure inactive (aucun identifiant)');
const avecMesure = (html) => (balisesMesure ? html.replace('</head>', balisesMesure + '</head>') : html);
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-->') || !template.includes('<!--head-->'))
  throw new Error('Gabarit index.html : repères absents');

for (const lang of LANGS) {
  const { html, head, dir } = render(lang, site);
  const page = template
    .replace('<html lang="fr" dir="ltr">', `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', html);
  const out = path.join(dist, LANG_META[lang].path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, avecMesure(page));
  console.log(`${LANG_META[lang].path.padEnd(5)} ${(Buffer.byteLength(page) / 1024).toFixed(1)} Ko`);
}

// Pages de service (référencement), en français : /<slug>/index.html.
const pages = renderPages(site);
for (const p of pages) {
  const out = path.join(dist, p.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, avecMesure(p.html));
}
console.log(`${pages.length} pages de service`);

// Mentions légales : la société, la facturation, les données personnelles.
const legal = renderLegal(site);
fs.mkdirSync(path.join(dist, legal.path), { recursive: true });
fs.writeFileSync(path.join(dist, legal.path, 'index.html'), avecMesure(legal.html));
console.log(`${legal.path} écrite`);

const today = new Date().toISOString().slice(0, 10);
const alternates = LANGS.map(
  (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site + LANG_META[l].path}"/>`,
).join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map(
  (l) => `  <url>
    <loc>${site + LANG_META[l].path}</loc>
    <lastmod>${today}</lastmod>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${site}/"/>
  </url>`,
).join('\n')}
${pages
  .map((p) => {
    // Paires fr/en : chaque page cite sa jumelle et elle-même ; la française sert de version par défaut.
    const alts = p.alt
      ? [
          { lang: p.lang, path: p.path },
          { lang: p.alt.lang, path: p.alt.path },
        ]
          .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${site}${a.path}"/>`)
          .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${p.lang === 'fr' ? p.path : p.alt.path}"/>`)
          .join('\n') + '\n'
      : '';
    return `  <url>\n    <loc>${site}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n${alts}  </url>`;
  })
  .join('\n')}
  <url>
    <loc>${site}${legal.path}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
);
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`,
);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('sitemap.xml, robots.txt → ' + site);
