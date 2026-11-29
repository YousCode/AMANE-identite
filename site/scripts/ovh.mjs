// Prépare dist-ovh/ : le contenu exact du dossier www/ de l'hébergement OVH.
// = le site construit (dist/) + la configuration Apache + le formulaire en PHP.
// Lancé par `npm run ovh`, après `npm run build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ovh = path.join(root, 'ovh');
const out = path.join(root, 'dist-ovh');

const must = (p, what) => {
  if (!fs.existsSync(p)) throw new Error(`OVH : ${what} introuvable (${path.relative(root, p)})`);
};
must(path.join(dist, 'index.html'), 'le site construit — lancer `npm run build` avant');
must(path.join(ovh, '.htaccess'), 'la configuration Apache');
must(path.join(ovh, 'api', 'lead.php'), 'le formulaire PHP');

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(dist, out, { recursive: true });
// Les passages (plans de caméra joués au défilement) ne sont plus utilisés par le site : 26 Mo en moins à envoyer.
fs.rmSync(path.join(out, 'passages'), { recursive: true, force: true });
// Depuis le récit en quatre chapitres, seul le premier service de chaque chapitre a son film :
// les films des autres services (lignes courtes, sans vidéo) et celui du rituel ne sont plus affichés.
// Ils restent dans public/video/ pour pouvoir revenir ; à remettre ici en sortant un nom de la liste.
const FILMS_RETIRES = ['van', 'm-van', 'jour-montaigne', 'volant', 'm-chauffeur', 'salon', 'reception', 'shopping', 'clinique', 'm-clinique', 'cour', 'cles'];
for (const nom of FILMS_RETIRES)
  for (const f of [`${nom}.mp4`, `${nom}.webm`, `${nom}-2k.webm`]) fs.rmSync(path.join(out, 'video', f), { force: true });
// Hébergement léger (offre OVH 100 Mo) : le site construit avec VITE_FILMS_MP4=1 ne lit que les MP4,
// les WebM (1080p et 1440p) ne sont pas envoyés.
if (process.env.VITE_FILMS_MP4 === '1')
  for (const f of fs.readdirSync(path.join(out, 'video')))
    if (f.endsWith('.webm')) fs.rmSync(path.join(out, 'video', f));
fs.copyFileSync(path.join(ovh, '.htaccess'), path.join(out, '.htaccess'));
// Version de PHP du dossier (multisite OVH) : 8.3, sans passer par l'espace client.
fs.copyFileSync(path.join(ovh, '.ovhconfig'), path.join(out, '.ovhconfig'));
fs.cpSync(path.join(ovh, 'api'), path.join(out, 'api'), { recursive: true });
// amane.paris/crm : la page qui affiche le CRM de l'équipe (voir .htaccess, règle 5).
fs.copyFileSync(path.join(ovh, 'crm.html'), path.join(out, 'crm.html'));

// Le modèle de configuration et les secrets ne doivent jamais se retrouver dans www/.
const interdits = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/config|\.env|\.map$/i.test(f) && !['.htaccess', '.ovhconfig'].includes(f)) interdits.push(path.relative(out, p));
  }
};
walk(out);
if (interdits.length) throw new Error('OVH : fichiers à ne pas publier dans www/ : ' + interdits.join(', '));

let n = 0;
let octets = 0;
const count = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const s = fs.statSync(p);
    if (s.isDirectory()) count(p);
    else {
      n++;
      octets += s.size;
    }
  }
};
count(out);
console.log(`dist-ovh/ prêt pour www/ : ${n} fichiers, ${(octets / 1048576).toFixed(1)} Mo`);
