import type { Lang } from './i18n';

/**
 * Les réalisations montrées dans la partie « Création & marketing » : films, visuels et sites.
 *
 * Pour en ajouter une : déposer l'image dans public/realisations/ (JPEG, 1440 px de large),
 * le film éventuel en MP4 dans public/video/, puis ajouter une entrée ci-dessous.
 *
 * Un site (kind 2) s'affiche dans la vitrine en relief, l'un après l'autre, en alternant les côtés.
 * Son image peut être une capture de la page entière (1440 px de large, aussi haute que la page,
 * moins de 600 Ko) : elle défile alors dans la fenêtre pendant que le visiteur descend.
 *
 *  kind     0 film · 1 visuel · 2 site (les libellés traduits sont dans `wKinds`, src/i18n.ts)
 *  title    le nom de la réalisation, tel qu'il est signé (non traduit)
 *  client   pour qui elle a été faite. Ne citer un client ou un partenaire qu'avec son accord.
 *           Seulement des travaux pour des clients : les créations de la maison pour elle-même n'y figurent pas.
 *  roles    ce que la maison a fait, affiché en petites bulles. Clés traduites dans `wRoles`
 *           (da, film, montage, photo, identite, illustration, design, dev, seo, social, crm) ;
 *           tout autre texte est affiché tel quel.
 *  avec     avec qui le projet a été mené (partenaires, studios, agences), affiché en bulles « Avec … »
 *  note     une phrase sur le projet, par langue ; le français sert de repli.
 *  img      l'image de la tuile et de la visionneuse
 *  video    film lu au survol et dans la visionneuse
 *  href     adresse du site, ouverte dans un nouvel onglet
 *  format   place dans la grille : large (deux tiers), etroit (un tiers, en hauteur), tiers, demi
 */
export type Realisation = {
  id: string;
  kind: 0 | 1 | 2;
  title: string;
  client: string;
  year: string;
  roles: string[];
  avec?: string[];
  note?: Partial<Record<Lang, string>>;
  img: string;
  video?: string;
  href?: string;
  format: 'large' | 'etroit' | 'tiers' | 'demi';
};

export const REALISATIONS: Realisation[] = [
  {
    id: 'site-kiess',
    kind: 2,
    title: 'kiess.fr',
    client: 'Kiess',
    year: '2026',
    roles: ['design', 'dev'],
    note: {
      fr: 'Le site de préinscription d’une application de rencontre où la photo se mérite.',
      en: 'The pre-registration site of a dating app where the photo has to be earned.',
      es: 'El sitio de preinscripción de una aplicación de citas donde la foto se gana.',
      ar: 'موقع التسجيل المسبق لتطبيق تعارف تُكشف فيه الصورة تدريجياً.',
    },
    img: 'realisations/kiess.jpg',
    href: 'https://kiess.fr/',
    format: 'large',
  },
  {
    id: 'site-nopaperplease',
    kind: 2,
    title: 'nopaperplease.com',
    client: 'NoPaperPlease',
    year: '2026',
    roles: ['design', 'dev', 'crm'],
    note: {
      fr: 'La nouvelle plateforme qui dépose les œuvres à la Sacem : l’artiste crée, crédite, répartit et signe, NoPaperPlease dépose. Et derrière, le CRM où l’équipe suit chaque dossier.',
      en: 'The new platform that registers works with Sacem: the artist creates, credits, splits and signs, NoPaperPlease files. Behind it, the CRM where the team follows every case.',
      es: 'La nueva plataforma que registra las obras en la Sacem: el artista crea, acredita, reparte y firma, NoPaperPlease deposita. Y detrás, el CRM donde el equipo sigue cada expediente.',
      ar: 'المنصّة الجديدة التي تودِع الأعمال لدى «ساسيم»: الفنان يُنشئ ويُسنِد ويوزّع الحقوق ويوقّع، و«نو بيبر بليز» تودِع. ومن خلفها نظام CRM يتابع فيه الفريق كل ملف.',
    },
    img: 'realisations/nopaperplease.jpg',
    href: 'https://nopaperplease.com/',
    format: 'large',
  },
  {
    id: 'crm-al-asli',
    kind: 2,
    title: 'CRM · Cabinet Al Asli',
    client: 'Cabinet Al Asli',
    year: '2026',
    roles: ['design', 'dev'],
    avec: ['ADAT'],
    note: {
      fr: 'Un CRM sur mesure pour un cabinet d’avocats d’affaires, pensé comme un bureau : mandats, délais de procédure, honoraires, conflits d’intérêts.',
      en: 'A bespoke CRM for a business law firm, designed like a desktop: mandates, procedural deadlines, fees, conflicts of interest.',
      es: 'Un CRM a medida para un bufete de abogados de empresa, concebido como un escritorio: mandatos, plazos procesales, honorarios, conflictos de intereses.',
      ar: 'نظام CRM مصمَّم خصيصاً لمكتب محاماة في قانون الأعمال، على هيئة سطح مكتب: التوكيلات، والآجال الإجرائية، والأتعاب، وتعارض المصالح.',
    },
    img: 'realisations/crm-al-asli.jpg',
    href: 'https://adat-black.vercel.app/demos/cabinet-al-asli',
    format: 'large',
  },
];
