// Pages de service pour le référencement : une page par service, en français, rendue en HTML statique
// (scripts/prerender.mjs → /<slug>/index.html, dans le plan du site). Chaque page vise une recherche précise
// (« chauffeur privé Paris », « location voiture de luxe Paris »…) et renvoie vers la demande.

export type PageService = {
  slug: string;
  /** Identifiant du service dans SERVICES (i18n.ts) : ancre de la page d'accueil. */
  service: string;
  /** Affiche utilisée en illustration (public/img/<image>.jpg). */
  image: string;
  title: string;
  desc: string;
  h1: string;
  k: string;
  intro: [string, string];
  points: [string, string][];
  faq: [string, string][];
};

export const PAGES: PageService[] = [
  {
    slug: 'chauffeur-prive-paris',
    service: 'chauffeur',
    image: 'volant-poster',
    title: 'Chauffeur privé à Paris, avec ou sans voiture | Amane',
    desc: 'Chauffeur privé à Paris pour une soirée, une journée ou un séjour : chauffeurs discrets, ponctuels, français, anglais, arabe. Devis sous 24 h.',
    h1: 'Chauffeur privé à Paris',
    k: 'Conciergerie Amane · Paris',
    intro: [
      'Un chauffeur qui connaît Paris, ses entrées discrètes et ses horaires, attentif sans jamais être présent plus qu’il ne faut. Amane met à votre disposition des chauffeurs professionnels pour une soirée, une journée de rendez-vous ou toute la durée de votre séjour.',
      'Berline, SUV ou van : le véhicule est choisi selon l’occasion et le nombre de passagers. Votre interlocuteur règle l’itinéraire, les attentes et les changements de dernière minute ; vous n’avez qu’à monter.',
    ],
    points: [
      ['Mise à disposition', 'À l’heure, à la demi-journée ou à la journée, avec un chauffeur dédié qui vous attend entre deux rendez-vous.'],
      ['Transferts aéroport', 'Accueil personnalisé à Charles-de-Gaulle, Orly et Le Bourget, suivi du vol et aide aux bagages.'],
      ['Trois langues', 'Nos chauffeurs parlent français, anglais et arabe ; précisez votre langue dans la demande.'],
      ['Discrétion', 'Tenue soignée, eau et chargeurs à bord, aucune information partagée sur vos déplacements.'],
    ],
    faq: [
      ['Combien coûte un chauffeur privé à Paris ?', 'Chaque prestation est sur devis : durée, véhicule et horaires. La proposition détaille tout avant confirmation, sans surprise.'],
      ['Peut-on réserver un chauffeur le jour même ?', 'Oui, selon les disponibilités. Écrivez-nous sur WhatsApp en précisant l’heure : nous répondons souvent dans l’heure.'],
      ['Le chauffeur peut-il nous accompagner hors de Paris ?', 'Oui : Île-de-France, Normandie, Deauville ou ailleurs en France et en Europe, sur demande.'],
    ],
  },
  {
    slug: 'location-voiture-luxe-paris',
    service: 'voitures',
    image: 'jour-montaigne-poster',
    title: 'Location de voiture de luxe à Paris, livrée chez vous | Amane',
    desc: 'Location de voitures d’exception à Paris : Lamborghini Urus, Ferrari 296, Mercedes G 63, BMW M5, Classe V. Livraison à votre adresse, avec ou sans chauffeur.',
    h1: 'Location de voiture de luxe à Paris',
    k: 'Voitures d’exception · Paris',
    intro: [
      'Une Ferrari pour un week-end, un G 63 pour la semaine, une berline pour vos rendez-vous : Amane loue des voitures d’exception à Paris, livrées à l’adresse de votre choix, à votre hôtel ou à l’aéroport.',
      'Chaque véhicule est préparé, lavé et contrôlé avant la remise des clés. Vous conduisez vous-même ou confiez le volant à l’un de nos chauffeurs.',
    ],
    points: [
      ['La flotte', 'Lamborghini Urus SE, Ferrari 296 GTB, Mercedes G 63, BMW M5 Touring et Mercedes Classe V VIP.'],
      ['Livraison et reprise', 'À votre adresse, à votre hôtel ou dans les aéroports parisiens, à l’heure convenue.'],
      ['Avec ou sans chauffeur', 'Conduisez, ou laissez un chauffeur professionnel vous conduire.'],
      ['Conditions claires', 'Permis valide, pièce d’identité et dépôt de garantie par empreinte bancaire, précisés dans la proposition.'],
    ],
    faq: [
      ['Que faut-il pour louer une voiture de luxe sans chauffeur ?', 'Un permis de conduire valide, une pièce d’identité et un dépôt de garantie par empreinte bancaire. Les conditions exactes figurent dans la proposition.'],
      ['Pour quelle durée peut-on louer ?', 'De la journée à plusieurs semaines. Le tarif dépend du véhicule, de la durée et du kilométrage prévu.'],
      ['La voiture peut-elle être livrée à l’aéroport ?', 'Oui : Charles-de-Gaulle, Orly ou Le Bourget, ou directement à votre hôtel.'],
    ],
  },
  {
    slug: 'van-vip-paris',
    service: 'van',
    image: 'van-poster',
    title: 'Van VIP avec chauffeur à Paris, transferts aéroport | Amane',
    desc: 'Van VIP Mercedes Classe V avec chauffeur à Paris : transferts CDG, Orly, Le Bourget, familles et équipes jusqu’à 7 passagers. Devis sous 24 h.',
    h1: 'Van VIP avec chauffeur à Paris',
    k: 'Transferts & aéroports · Paris',
    intro: [
      'Un salon roulant pour les familles, les équipes et les arrivées à plusieurs : le van VIP Amane accueille jusqu’à sept passagers et leurs bagages, avec un chauffeur professionnel.',
      'Accueil à l’arrivée du vol, eau à bord, sièges enfants sur demande : le trajet entre l’aéroport et votre adresse devient la première étape du séjour.',
    ],
    points: [
      ['Aéroports', 'Charles-de-Gaulle, Orly et Le Bourget, avec suivi du vol et accueil personnalisé.'],
      ['Jusqu’à 7 passagers', 'Mercedes Classe V VIP, sièges en vis-à-vis, grand volume pour les bagages.'],
      ['Mise à disposition', 'Pour une journée de visites, un événement ou un déplacement en groupe.'],
      ['Familles', 'Sièges enfants et rehausseurs sur demande, à préciser lors de la réservation.'],
    ],
    faq: [
      ['Combien de passagers dans le van VIP ?', 'Jusqu’à sept passagers avec leurs bagages. Au-delà, nous organisons plusieurs véhicules.'],
      ['Le chauffeur suit-il le vol en cas de retard ?', 'Oui, l’heure d’accueil s’ajuste à l’arrivée réelle du vol.'],
      ['Peut-on réserver un aller-retour ?', 'Oui, et plusieurs trajets au cours du séjour : tout figure dans une seule proposition.'],
    ],
  },
  {
    slug: 'conciergerie-de-luxe-paris',
    service: 'conciergerie',
    image: 'cour-poster',
    title: 'Conciergerie de luxe à Paris, un seul interlocuteur | Amane',
    desc: 'Conciergerie privée de luxe à Paris : palaces, tables, billets, voitures, chauffeur et envies de dernière minute. Un seul interlocuteur, en quatre langues.',
    h1: 'Conciergerie de luxe à Paris',
    k: 'Conciergerie privée · Paris',
    intro: [
      'Toutes les portes de Paris, une seule clé. Amane est une conciergerie privée : un interlocuteur unique qui organise votre séjour, vos déplacements et vos envies, à Paris et au-delà.',
      'Palace complet, table introuvable, billets pour un match, cadeau à livrer ce soir : vous demandez, nous trouvons la porte, et vous tenons informé jusqu’au bout.',
    ],
    points: [
      ['Un seul interlocuteur', 'La même personne suit votre demande, du premier message au dernier détail.'],
      ['Tout Paris', 'Hôtels, restaurants, boutiques, événements, transports : un carnet d’adresses ouvert pour vous.'],
      ['Quatre langues', 'Le service répond en français, anglais, espagnol et arabe.'],
      ['Réactivité', 'Réponse sous vingt-quatre heures, souvent dans l’heure, et sur WhatsApp pour l’urgent.'],
    ],
    faq: [
      ['Qu’est-ce qu’une conciergerie de luxe ?', 'Un service qui prend en charge vos demandes à Paris : réservations, déplacements, séjours, cadeaux, événements. Vous n’avez qu’un interlocuteur.'],
      ['Faut-il un abonnement ?', 'Non : chaque demande fait l’objet d’une proposition sur devis.'],
      ['Comment faire une demande ?', 'Par le formulaire du site ou sur WhatsApp : l’occasion, la date, le nombre de personnes. Nous revenons vers vous avec une proposition.'],
    ],
  },
  {
    slug: 'sejour-sur-mesure-paris',
    service: 'sejours',
    image: 'salon-poster',
    title: 'Séjour sur mesure à Paris, clé en main | Amane',
    desc: 'Séjour clé en main à Paris : hôtel, voiture, chauffeur, tables, visites et shopping, composés pour vous et suivis par un seul interlocuteur.',
    h1: 'Séjour sur mesure à Paris',
    k: 'Séjours clé en main · Paris',
    intro: [
      'Voiture, chauffeur, tables et adresses : Amane compose un séjour entier à Paris, à votre rythme. Vous nous dites l’occasion et vos envies ; nous vous envoyons un programme, jour par jour.',
      'Pendant le séjour, votre interlocuteur reste joignable pour tout ajuster : une table qui se libère, un rendez-vous déplacé, une soirée improvisée.',
    ],
    points: [
      ['Le programme', 'Un déroulé clair, jour par jour, envoyé avant votre arrivée.'],
      ['Hébergement', 'Palaces, hôtels de charme ou appartements privés, selon le séjour.'],
      ['Déplacements', 'Accueil à l’aéroport, chauffeur ou voiture d’exception à disposition.'],
      ['Les adresses', 'Tables recherchées, visites privées, boutiques et soirées.'],
    ],
    faq: [
      ['Combien de temps à l’avance réserver un séjour ?', 'Idéalement deux à trois semaines, mais nous composons aussi des séjours à quelques jours.'],
      ['Le séjour peut-il être modifié en cours de route ?', 'Oui, votre interlocuteur ajuste le programme pendant tout le séjour.'],
      ['Intervenez-vous hors de Paris ?', 'Oui : Île-de-France, Normandie, Côte d’Azur et ailleurs en France et en Europe, sur demande.'],
    ],
  },
  {
    slug: 'immobilier-prestige-paris',
    service: 'immobilier',
    image: 'appartement-poster',
    title: 'Immobilier de prestige à Paris, visites privées | Amane',
    desc: 'Appartements et biens d’exception à Paris, proposés en toute confidentialité et présentés en visite privée. Location et achat, accompagnement sur mesure.',
    h1: 'Immobilier de prestige à Paris',
    k: 'L’adresse · Paris',
    intro: [
      'Des biens d’exception à Paris, souvent hors marché, proposés en toute confidentialité. Amane vous accompagne pour louer ou acheter un appartement d’exception, du premier critère à la remise des clés.',
      'Les visites sont privées, organisées à votre convenance, avec chauffeur entre deux adresses si vous le souhaitez.',
    ],
    points: [
      ['Confidentialité', 'Biens présentés discrètement, sans exposition publique.'],
      ['Visites privées', 'Organisées selon votre agenda, plusieurs biens dans la même journée.'],
      ['Location ou achat', 'Séjour de quelques mois ou acquisition, selon votre projet.'],
      ['Accompagnement', 'Un interlocuteur unique jusqu’à la signature et l’installation.'],
    ],
    faq: [
      ['Proposez-vous des appartements meublés pour quelques mois ?', 'Oui, des appartements d’exception meublés pour des séjours de moyenne durée, selon les disponibilités.'],
      ['Dans quels quartiers ?', 'Dans Paris et sa proche périphérie, selon votre recherche : dites-nous vos critères, nous présélectionnons les biens.'],
      ['Comment se passe une visite ?', 'Nous présélectionnons les biens selon vos critères, puis organisons les visites privées, avec chauffeur si vous le souhaitez.'],
    ],
  },
  {
    slug: 'reservation-restaurant-paris',
    service: 'tables',
    image: 'table-poster',
    title: 'Réservation de restaurant à Paris, tables recherchées | Amane',
    desc: 'Réservation dans les restaurants les plus demandés de Paris : tables étoilées, adresses confidentielles, dîners privés. La bonne table, au bon moment.',
    h1: 'Réservation de restaurant à Paris',
    k: 'Tables & restaurants · Paris',
    intro: [
      'La bonne table, au bon moment. Amane réserve pour vous dans les adresses les plus demandées de Paris : tables étoilées, bistrots courus, rooftops et salons privés.',
      'Dîner d’affaires, anniversaire ou soirée à deux : nous choisissons l’adresse avec vous et réglons les détails, du gâteau à la voiture du retour.',
    ],
    points: [
      ['Tables recherchées', 'Restaurants étoilés et adresses complètes des semaines à l’avance.'],
      ['Salons privés', 'Pour les dîners d’affaires et les célébrations.'],
      ['Les détails', 'Allergies, gâteau, fleurs, horaires : tout est transmis au restaurant.'],
      ['Le retour', 'Chauffeur ou voiture à la sortie, sur demande.'],
    ],
    faq: [
      ['Pouvez-vous réserver un restaurant complet ?', 'Nous faisons le maximum grâce à nos relations avec les établissements ; nous vous proposons sinon une alternative de même niveau.'],
      ['Combien de temps à l’avance faut-il demander ?', 'Le plus tôt possible pour les adresses les plus courues, mais nous trouvons souvent une table pour le soir même.'],
      ['Organisez-vous des dîners privés ?', 'Oui : salon privé, chef à domicile ou lieu privatisé, selon le nombre d’invités.'],
    ],
  },
  {
    slug: 'evenement-prive-paris',
    service: 'evenements',
    image: 'reception-poster',
    title: 'Organisation d’événements privés à Paris | Amane',
    desc: 'Dîners privés, anniversaires, réceptions à Paris : lieu, traiteur, décor, musique et accueil des invités. Nous réglons chaque détail.',
    h1: 'Organisation d’événements privés à Paris',
    k: 'Événements · Paris',
    intro: [
      'Dîners privés, anniversaires, demandes en mariage, réceptions : Amane trouve le lieu, réunit les prestataires et règle chaque détail, pour que vous n’ayez qu’à recevoir.',
      'De dix à cent invités, dans un hôtel particulier, un rooftop ou un salon privé, l’événement est composé sur mesure et suivi par un seul interlocuteur.',
    ],
    points: [
      ['Le lieu', 'Hôtels particuliers, salons privés, rooftops et lieux confidentiels.'],
      ['Les prestataires', 'Traiteur, fleurs, musique, photo et vidéo, sélectionnés pour vous.'],
      ['L’accueil', 'Voituriers, chauffeurs pour les invités, vestiaire et service.'],
      ['Le jour J', 'Un responsable sur place du début à la fin.'],
    ],
    faq: [
      ['Quels types d’événements organisez-vous ?', 'Dîners privés, anniversaires, demandes en mariage, réceptions et événements d’entreprise.'],
      ['Combien de temps à l’avance faut-il prévoir ?', 'Idéalement un mois, mais nous organisons aussi des événements en quelques jours.'],
      ['Pouvez-vous gérer le transport des invités ?', 'Oui : chauffeurs, vans VIP et voituriers pour l’arrivée et le départ.'],
    ],
  },
  {
    slug: 'personal-shopping-paris',
    service: 'shopping',
    image: 'shopping-poster',
    title: 'Personal shopping à Paris, rendez-vous privés | Amane',
    desc: 'Personal shopping à Paris : rendez-vous privés en boutique, accompagnement avenue Montaigne et rue Saint-Honoré, livraison des achats à votre hôtel.',
    h1: 'Personal shopping à Paris',
    k: 'Shopping privé · Paris',
    intro: [
      'Rendez-vous privés en boutique, accompagnement et livraison à votre hôtel : Amane organise vos journées de shopping à Paris, avenue Montaigne, rue Saint-Honoré et dans les adresses confidentielles.',
      'Vous nous dites ce que vous cherchez ; nous prévenons les maisons, réservons les créneaux et un chauffeur vous attend entre deux boutiques.',
    ],
    points: [
      ['Rendez-vous privés', 'Salons privés et sélections préparées à l’avance dans les maisons.'],
      ['Les adresses', 'Avenue Montaigne, rue Saint-Honoré, Marais et créateurs confidentiels.'],
      ['Le chauffeur', 'À disposition toute la journée, avec les achats en sécurité.'],
      ['La livraison', 'Vos achats livrés à votre hôtel ou expédiés à l’étranger.'],
    ],
    faq: [
      ['Faut-il réserver à l’avance ?', 'Quelques jours suffisent le plus souvent ; nous prévenons les boutiques et réservons les rendez-vous.'],
      ['Pouvez-vous chercher une pièce introuvable ?', 'Oui, nous interrogeons les maisons et notre réseau pour la trouver.'],
      ['Pouvez-vous faire livrer les achats à l’étranger ?', 'Oui, nous organisons la livraison à votre hôtel ou l’expédition, selon les possibilités de chaque maison.'],
    ],
  },
  {
    slug: 'sejour-esthetique-paris',
    service: 'esthetique',
    image: 'clinique-poster',
    title: 'Séjour esthétique à Paris, accueil et chauffeur | Amane',
    desc: 'Séjour esthétique à Paris pour les patients de cabinets partenaires : accueil à l’aéroport, chauffeur le jour du rendez-vous, hôtel au calme, retour serein.',
    h1: 'Séjour esthétique à Paris',
    k: 'Séjour esthétique · Paris',
    intro: [
      'Pour les patients de nos cabinets partenaires de médecine esthétique, Amane organise tout ce qui entoure le rendez-vous : accueil à l’aéroport, hôtel au calme, chauffeur le jour J et retour serein.',
      'Le séjour est pensé pour le repos et la discrétion, avec un interlocuteur joignable à tout moment, dans votre langue.',
    ],
    points: [
      ['Accueil', 'À l’aéroport et transfert jusqu’à l’hôtel, sans attente.'],
      ['Le jour du rendez-vous', 'Chauffeur aller-retour, à l’heure, en toute discrétion.'],
      ['Le repos', 'Hôtel ou appartement calme, repas livrés, rien à organiser.'],
      ['Votre langue', 'Interlocuteur en français, anglais, espagnol ou arabe.'],
    ],
    faq: [
      ['Organisez-vous les soins ?', 'Non : les soins relèvent du cabinet partenaire. Nous organisons le séjour autour du rendez-vous.'],
      ['Le séjour est-il discret ?', 'Oui, aucune information n’est partagée en dehors de ce qui est nécessaire à l’organisation.'],
      ['Combien de jours prévoir ?', 'Selon l’intervention et les conseils du praticien ; nous adaptons la durée du séjour.'],
    ],
  },
  {
    slug: 'creation-contenu-luxe-paris',
    service: 'creation',
    image: 'tournage-poster',
    title: 'Création de contenu et films de marque à Paris | Amane',
    desc: 'Films de marque, contenus pour les réseaux et sites internet pour les maisons de luxe, hôtels et restaurants : nous concevons et produisons votre image à Paris.',
    h1: 'Création de contenu et films de marque',
    k: 'Création & marketing · Paris',
    intro: [
      'Films de marque, contenus pour les réseaux sociaux, sites internet : Amane conçoit et produit l’image des maisons, hôtels, restaurants et marques qui partagent notre goût du détail.',
      'De l’idée au tournage, du montage à la mise en ligne, un seul interlocuteur suit le projet.',
    ],
    points: [
      ['Films de marque', 'Écriture, tournage et montage, à Paris et ailleurs.'],
      ['Réseaux sociaux', 'Contenus courts, photo et vidéo, pensés pour chaque plateforme.'],
      ['Sites internet', 'Sites sur mesure, rapides et élégants, en plusieurs langues.'],
      ['Tournages avec véhicules', 'Voitures d’exception et lieux à disposition pour vos productions.'],
    ],
    faq: [
      ['Pour qui réalisez-vous des contenus ?', 'Maisons de luxe, hôtels, restaurants, créateurs et marques premium.'],
      ['Pouvez-vous fournir des voitures pour un tournage ?', 'Oui : notre flotte et nos lieux sont disponibles pour vos productions.'],
      ['Combien coûte un film de marque ?', 'Sur devis, selon la durée, le nombre de jours de tournage et les lieux.'],
    ],
  },
];

/** Le déroulé commun, en trois temps. */
export const ETAPES: [string, string][] = [
  ['Vous écrivez', 'Par le formulaire ou sur WhatsApp : l’occasion, la date, le nombre de personnes.'],
  ['Nous composons', 'Votre interlocuteur vous adresse une proposition détaillée, sous vingt-quatre heures.'],
  ['Vous profitez', 'Tout est réglé ; votre interlocuteur reste joignable jusqu’au bout.'],
];
