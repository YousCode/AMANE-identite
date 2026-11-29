// Pages de service pour le référencement : une page par service, en français, rendue en HTML statique
// (scripts/prerender.mjs → /<slug>/index.html, dans le plan du site). Chaque page vise une recherche précise
// (« chauffeur privé Paris », « location voiture de luxe Paris »…) et renvoie vers la demande.

export type PageService = {
  /** Langue de la page ; le chemin est /<slug>/ en français, /en/<slug>/ en anglais. */
  lang?: 'fr' | 'en';
  /** Slug de la même page dans l'autre langue (hreflang). */
  alt?: string;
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
  /** Page de quartier : zone desservie précise (données structurées), en plus de Paris. */
  zone?: string;
};

/** Le 16e, où la maison est installée : les quartiers cités sur les pages locales. */
const QUARTIERS_16 = 'Passy, Auteuil, Trocadéro, Victor-Hugo, avenue Foch, La Muette, Porte Dauphine, Chaillot';

export const PAGES: PageService[] = [
  {
    alt: 'private-chauffeur-paris',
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
    alt: 'luxury-car-rental-paris',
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
    alt: 'vip-van-paris',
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
    alt: 'luxury-concierge-paris',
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
  {
    alt: 'luxury-concierge-paris-16',
    slug: 'conciergerie-paris-16',
    service: 'conciergerie',
    image: 'cour-poster',
    zone: 'Paris 16e arrondissement',
    title: 'Conciergerie de luxe Paris 16e : Passy, Auteuil, Trocadéro | Amane',
    desc: 'Conciergerie privée installée dans le 16e arrondissement de Paris : chauffeur, voitures de luxe, tables, séjours et envies de dernière minute, de Passy à Auteuil.',
    h1: 'Conciergerie de luxe dans le 16e arrondissement',
    k: 'Paris 16e · Passy, Auteuil, Trocadéro',
    intro: [
      'Amane est installée dans le 16e arrondissement. Pour les résidents, les familles de passage et les clients des grands hôtels du quartier, nous sommes à quelques minutes : un chauffeur devant la porte, une table réservée ce soir, une voiture livrée demain matin.',
      `${QUARTIERS_16} : nous connaissons les rues, les accès et les adresses du quartier, et un seul interlocuteur s’occupe de tout, en français, anglais, espagnol ou arabe.`,
    ],
    points: [
      ['Sur place, vite', 'Installés dans le 16e, nous intervenons dans le quartier dans des délais courts, souvent le jour même.'],
      ['Les grands rendez-vous du 16e', 'Soirs de match au Parc des Princes, quinzaine de Roland-Garros, dîners au Trocadéro : voiture, chauffeur et accès organisés.'],
      ['Chauffeur et voitures', 'Chauffeur à disposition, transferts vers les aéroports, voitures d’exception livrées à votre adresse.'],
      ['Toute la maison', 'Tables, séjours, cadeaux, personal shopping, événements privés : une seule demande suffit.'],
    ],
    faq: [
      ['Où se trouve Amane ?', 'Au 55 avenue Marceau, dans le 16e arrondissement de Paris (75116). Nous intervenons dans tout Paris et en Île-de-France, et en priorité dans le 16e.'],
      ['Pouvez-vous intervenir le jour même dans le 16e ?', 'Oui, selon les disponibilités : écrivez-nous sur WhatsApp, nous répondons souvent dans l’heure.'],
      ['Organisez-vous les soirs de match au Parc des Princes ou à Roland-Garros ?', 'Oui : chauffeur aller-retour, dépose au plus près et attente pendant l’événement, et billets selon les disponibilités.'],
    ],
  },
  {
    alt: 'private-chauffeur-paris-16',
    slug: 'chauffeur-prive-paris-16',
    service: 'chauffeur',
    image: 'volant-poster',
    zone: 'Paris 16e arrondissement',
    title: 'Chauffeur privé Paris 16e, prise en charge rapide | Amane',
    desc: 'Chauffeur privé dans le 16e arrondissement : Passy, Auteuil, Trocadéro, avenue Foch. Transferts CDG, Orly, Le Bourget, mise à disposition à l’heure. Devis sous 24 h.',
    h1: 'Chauffeur privé dans le 16e arrondissement',
    k: 'Paris 16e · chauffeur & transferts',
    intro: [
      'Basés dans le 16e, nos chauffeurs vous prennent en charge devant chez vous ou à la sortie de votre hôtel, avenue Kléber, avenue d’Iéna, avenue Foch ou à Auteuil, pour un rendez-vous, une soirée ou un départ à l’aéroport.',
      'Le Bourget et Orly sont en général à une demi-heure du quartier, Charles-de-Gaulle à un peu plus selon la circulation : nous calculons l’heure de départ pour vous, avec suivi du vol au retour.',
    ],
    points: [
      ['Prise en charge rapide', `Dans tout le 16e : ${QUARTIERS_16}.`],
      ['Aéroports et Le Bourget', 'Transferts vers Charles-de-Gaulle, Orly et l’aviation d’affaires du Bourget, accueil personnalisé au retour.'],
      ['À l’heure ou à la journée', 'Un chauffeur dédié qui vous attend entre deux rendez-vous, berline, SUV ou van VIP.'],
      ['Trois langues', 'Chauffeurs francophones, anglophones et arabophones, sur demande.'],
    ],
    faq: [
      ['Combien de temps pour aller du 16e à l’aéroport ?', 'En général une demi-heure pour Orly et Le Bourget, et un peu plus pour Charles-de-Gaulle, selon l’heure et la circulation. Nous fixons l’heure de départ avec vous.'],
      ['Peut-on réserver un chauffeur dans le 16e pour ce soir ?', 'Oui, selon les disponibilités. Écrivez-nous sur WhatsApp avec l’heure et l’adresse.'],
      ['Quel est le prix d’un chauffeur privé dans le 16e ?', 'Sur devis, selon la durée, le véhicule et les trajets. La proposition détaille tout avant confirmation.'],
    ],
  },
];

/** Pages anglaises : les services les plus recherchés par la clientèle internationale. */
export const PAGES_EN: PageService[] = [
  {
    lang: 'en',
    alt: 'chauffeur-prive-paris',
    slug: 'private-chauffeur-paris',
    service: 'chauffeur',
    image: 'volant-poster',
    title: 'Private Chauffeur in Paris, by the Hour or the Day | Amane',
    desc: 'Private chauffeur service in Paris for an evening, a day of meetings or your whole stay. Discreet, punctual drivers speaking English, French and Arabic.',
    h1: 'Private chauffeur in Paris',
    k: 'Amane concierge · Paris',
    intro: [
      'A driver who knows Paris, its discreet entrances and its timing, attentive without ever being in the way. Amane provides professional chauffeurs for an evening out, a day of meetings or the length of your stay.',
      'Sedan, SUV or van: the car is chosen for the occasion and the number of passengers. Your contact handles the route, the waiting times and last-minute changes; all you have to do is step in.',
    ],
    points: [
      ['Chauffeur at your disposal', 'By the hour, half-day or full day, with a dedicated driver waiting between appointments.'],
      ['Airport transfers', 'Personal meet and greet at Charles de Gaulle, Orly and Le Bourget, with flight tracking and luggage help.'],
      ['Three languages', 'Our chauffeurs speak English, French and Arabic; tell us your language in the request.'],
      ['Discretion', 'Smart attire, water and chargers on board, and nothing shared about your movements.'],
    ],
    faq: [
      ['How much does a private chauffeur in Paris cost?', 'Every service is quoted: duration, vehicle and schedule. The proposal details everything before you confirm, with no surprises.'],
      ['Can I book a chauffeur for the same day?', 'Yes, subject to availability. Message us on WhatsApp with the time: we often reply within the hour.'],
      ['Can the chauffeur drive us outside Paris?', 'Yes: Île-de-France, Normandy, Deauville or elsewhere in France and Europe, on request.'],
    ],
  },
  {
    lang: 'en',
    alt: 'location-voiture-luxe-paris',
    slug: 'luxury-car-rental-paris',
    service: 'voitures',
    image: 'jour-montaigne-poster',
    title: 'Luxury Car Rental in Paris, Delivered to You | Amane',
    desc: 'Exotic and luxury car rental in Paris: Lamborghini Urus, Ferrari 296, Mercedes G 63, BMW M5, V-Class. Delivered to your address, with or without a chauffeur.',
    h1: 'Luxury car rental in Paris',
    k: 'Exceptional cars · Paris',
    intro: [
      'A Ferrari for the weekend, a G 63 for the week, a sedan for your meetings: Amane rents exceptional cars in Paris, delivered to the address of your choice, your hotel or the airport.',
      'Every car is prepared, cleaned and checked before the keys are handed over. Drive yourself, or leave the wheel to one of our chauffeurs.',
    ],
    points: [
      ['The fleet', 'Lamborghini Urus SE, Ferrari 296 GTB, Mercedes G 63, BMW M5 Touring and Mercedes V-Class VIP.'],
      ['Delivery and collection', 'At your address, your hotel or the Paris airports, at the agreed time.'],
      ['With or without a chauffeur', 'Drive yourself, or let a professional chauffeur drive you.'],
      ['Clear conditions', 'A valid driving licence, ID and a card pre-authorisation deposit, stated in the proposal.'],
    ],
    faq: [
      ['What do I need to rent a luxury car without a chauffeur?', 'A valid driving licence, ID and a security deposit by card pre-authorisation. The exact conditions are in the proposal.'],
      ['How long can I rent for?', 'From one day to several weeks. The price depends on the car, the duration and the planned mileage.'],
      ['Can the car be delivered to the airport?', 'Yes: Charles de Gaulle, Orly or Le Bourget, or straight to your hotel.'],
    ],
  },
  {
    lang: 'en',
    alt: 'van-vip-paris',
    slug: 'vip-van-paris',
    service: 'van',
    image: 'van-poster',
    title: 'VIP Van with Chauffeur in Paris, Airport Transfers | Amane',
    desc: 'Mercedes V-Class VIP van with chauffeur in Paris: CDG, Orly and Le Bourget transfers, families and groups of up to 7 passengers. Quote within 24 hours.',
    h1: 'VIP van with chauffeur in Paris',
    k: 'Transfers & airports · Paris',
    intro: [
      'A lounge on wheels for families, teams and group arrivals: the Amane VIP van seats up to seven passengers with their luggage, driven by a professional chauffeur.',
      'Meet and greet at arrivals, water on board, child seats on request: the ride from the airport to your address becomes the first moment of your stay.',
    ],
    points: [
      ['Airports', 'Charles de Gaulle, Orly and Le Bourget, with flight tracking and a personal welcome.'],
      ['Up to 7 passengers', 'Mercedes V-Class VIP, facing seats and plenty of room for luggage.'],
      ['At your disposal', 'For a day of visits, an event or a group trip.'],
      ['Families', 'Child seats and boosters on request, to mention when booking.'],
    ],
    faq: [
      ['How many passengers fit in the VIP van?', 'Up to seven passengers with their luggage. For more, we arrange several vehicles.'],
      ['Does the chauffeur track the flight if it is delayed?', 'Yes, the pick-up time follows the actual arrival of the flight.'],
      ['Can I book a return trip?', 'Yes, and several rides during your stay: everything comes in a single proposal.'],
    ],
  },
  {
    lang: 'en',
    alt: 'conciergerie-de-luxe-paris',
    slug: 'luxury-concierge-paris',
    service: 'conciergerie',
    image: 'cour-poster',
    title: 'Luxury Concierge in Paris, One Point of Contact | Amane',
    desc: 'Private luxury concierge in Paris: palaces, restaurants, tickets, cars, chauffeurs and last-minute wishes. One point of contact, in four languages.',
    h1: 'Luxury concierge in Paris',
    k: 'Private concierge · Paris',
    intro: [
      'Every door in Paris, one key. Amane is a private concierge: a single point of contact who arranges your stay, your travel and your wishes, in Paris and beyond.',
      'A fully booked palace, an impossible table, match tickets, a gift to deliver tonight: you ask, we find the door, and keep you informed until the end.',
    ],
    points: [
      ['One point of contact', 'The same person follows your request, from the first message to the last detail.'],
      ['All of Paris', 'Hotels, restaurants, boutiques, events, transport: an address book open to you.'],
      ['Four languages', 'We answer in English, French, Spanish and Arabic.'],
      ['Responsiveness', 'Reply within twenty-four hours, often within the hour, and on WhatsApp for anything urgent.'],
    ],
    faq: [
      ['What is a luxury concierge service?', 'A service that takes care of your requests in Paris: bookings, travel, stays, gifts and events. You have a single point of contact.'],
      ['Is there a membership fee?', 'No: each request receives its own quoted proposal.'],
      ['How do I make a request?', 'Through the form on the site or on WhatsApp: the occasion, the date, the number of guests. We come back to you with a proposal.'],
    ],
  },
  {
    lang: 'en',
    alt: 'conciergerie-paris-16',
    slug: 'luxury-concierge-paris-16',
    service: 'conciergerie',
    image: 'cour-poster',
    zone: 'Paris 16th arrondissement',
    title: 'Luxury Concierge in Paris 16th: Passy, Trocadéro | Amane',
    desc: 'Private luxury concierge based in the 16th arrondissement of Paris: chauffeurs, luxury cars, tables, stays and last-minute wishes, from Passy to Auteuil.',
    h1: 'Luxury concierge in the 16th arrondissement',
    k: 'Paris 16th · Passy, Auteuil, Trocadéro',
    intro: [
      'Amane is based in the 16th arrondissement. For residents, visiting families and guests of the neighbourhood’s grand hotels, we are minutes away: a chauffeur at the door, a table tonight, a car delivered tomorrow morning.',
      `${QUARTIERS_16}: we know the streets, the entrances and the addresses, and one point of contact takes care of everything, in English, French, Spanish or Arabic.`,
    ],
    points: [
      ['Close by, fast', 'Based in the 16th, we can often arrange things in the neighbourhood the same day.'],
      ['The 16th’s big nights', 'Match nights at the Parc des Princes, the Roland-Garros fortnight, dinners at Trocadéro: car, chauffeur and access arranged.'],
      ['Chauffeurs and cars', 'A chauffeur at your disposal, airport transfers, exceptional cars delivered to your address.'],
      ['The whole house', 'Tables, stays, gifts, personal shopping, private events: one request is enough.'],
    ],
    faq: [
      ['Where is Amane based?', 'At 55 avenue Marceau, in the 16th arrondissement of Paris (75116). We serve all of Paris and Île-de-France, with priority in the 16th.'],
      ['Can you help the same day in the 16th?', 'Yes, subject to availability: message us on WhatsApp, we often reply within the hour.'],
      ['Do you arrange match nights at the Parc des Princes or Roland-Garros?', 'Yes: return chauffeur, drop-off as close as possible and waiting during the event, and tickets subject to availability.'],
    ],
  },
  {
    lang: 'en',
    alt: 'chauffeur-prive-paris-16',
    slug: 'private-chauffeur-paris-16',
    service: 'chauffeur',
    image: 'volant-poster',
    zone: 'Paris 16th arrondissement',
    title: 'Private Chauffeur in Paris 16th, Fast Pick-Up | Amane',
    desc: 'Private chauffeur in the 16th arrondissement: Passy, Auteuil, Trocadéro, avenue Foch. CDG, Orly and Le Bourget transfers, chauffeur by the hour. Quote in 24 h.',
    h1: 'Private chauffeur in the 16th arrondissement',
    k: 'Paris 16th · chauffeur & transfers',
    intro: [
      'Based in the 16th, our chauffeurs pick you up at your door or outside your hotel, on avenue Kléber, avenue d’Iéna, avenue Foch or in Auteuil, for a meeting, an evening out or a flight.',
      'Le Bourget and Orly are usually about half an hour from the neighbourhood, Charles de Gaulle a little more depending on traffic: we work out the departure time for you, with flight tracking on your return.',
    ],
    points: [
      ['Fast pick-up', `Across the 16th: ${QUARTIERS_16}.`],
      ['Airports and Le Bourget', 'Transfers to Charles de Gaulle, Orly and Le Bourget business aviation, with a personal welcome on return.'],
      ['By the hour or the day', 'A dedicated chauffeur waiting between appointments, in a sedan, SUV or VIP van.'],
      ['Three languages', 'English, French and Arabic-speaking chauffeurs, on request.'],
    ],
    faq: [
      ['How long from the 16th to the airport?', 'Usually about half an hour to Orly and Le Bourget, and a little more to Charles de Gaulle, depending on the time and traffic. We set the departure time with you.'],
      ['Can I book a chauffeur in the 16th for tonight?', 'Yes, subject to availability. Message us on WhatsApp with the time and address.'],
      ['How much is a private chauffeur in the 16th?', 'Quoted on request, depending on duration, vehicle and rides. The proposal details everything before you confirm.'],
    ],
  },
];

/** Le déroulé commun, en trois temps. */
export const ETAPES: [string, string][] = [
  ['Vous écrivez', 'Par le formulaire ou sur WhatsApp : l’occasion, la date, le nombre de personnes.'],
  ['Nous composons', 'Votre interlocuteur vous adresse une proposition détaillée, sous vingt-quatre heures.'],
  ['Vous profitez', 'Tout est réglé ; votre interlocuteur reste joignable jusqu’au bout.'],
];
export const ETAPES_EN: [string, string][] = [
  ['You write', 'Through the form or on WhatsApp: the occasion, the date, the number of guests.'],
  ['We compose', 'Your contact sends you a detailed proposal within twenty-four hours.'],
  ['You enjoy', 'Everything is arranged; your contact stays reachable until the end.'],
];

/** Chemin public d'une page de service. */
export const chemin = (p: PageService) => (p.lang === 'en' ? `/en/${p.slug}/` : `/${p.slug}/`);
export const TOUTES = (): PageService[] => [...PAGES, ...PAGES_EN];
