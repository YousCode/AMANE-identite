// Kit Google Ads d'Amane : génère les fichiers à importer dans Google Ads Editor (Compte → Importer → À partir d'un fichier).
// node sea/kit.mjs  →  sea/google-ads-mots-cles.csv, sea/google-ads-annonces.csv, sea/google-ads-negatifs.csv,
//                      sea/google-ads-liens.csv, sea/google-ads-accroches.csv
// Le script refuse toute annonce qui dépasse les limites de Google (titre 30, description 90, chemin 15).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://amane.paris';

const CAMPAGNES = [
  {
    nom: 'Amane | Recherche | FR | Paris',
    langue: 'fr',
    groupes: [
      {
        nom: 'Chauffeur privé',
        url: `${SITE}/chauffeur-prive-paris/`,
        chemins: ['chauffeur', 'paris'],
        mots: ['chauffeur privé paris', 'chauffeur privé', 'chauffeur vtc luxe paris', 'location chauffeur paris', 'chauffeur mise à disposition paris', 'chauffeur privé aéroport paris', 'chauffeur arabophone paris', 'service chauffeur luxe'],
        titres: ['Chauffeur privé à Paris', 'Amane · Conciergerie de luxe', 'Chauffeur à la journée', 'Transferts CDG, Orly, Bourget', 'Chauffeurs discrets, ponctuels', 'Français, anglais, arabe', 'Berline, SUV ou van VIP', 'Devis sous 24 h', 'Réservez sur WhatsApp', 'Un seul interlocuteur', 'Mise à disposition à l’heure', 'Accueil personnalisé', 'Le jour même, selon dispo', 'Paris et Île-de-France', 'Demandez votre proposition'],
        descriptions: ['Un chauffeur dédié pour une soirée, une journée ou tout votre séjour à Paris.', 'Transferts aéroport, rendez-vous, soirées : réponse sous 24 h, souvent dans l’heure.', 'Chauffeurs professionnels qui parlent français, anglais et arabe. Devis clair.', 'Berline, SUV ou van VIP selon l’occasion. Écrivez-nous sur WhatsApp.'],
      },
      {
        nom: 'Location voiture de luxe',
        url: `${SITE}/location-voiture-luxe-paris/`,
        chemins: ['voitures', 'luxe'],
        mots: ['location voiture de luxe paris', 'location voiture luxe', 'location ferrari paris', 'location lamborghini urus paris', 'location g63 paris', 'location voiture prestige paris', 'location supercar paris', 'location voiture de sport paris'],
        titres: ['Location voiture de luxe', 'Ferrari, Urus, G 63 à Paris', 'Livrée à votre adresse', 'Avec ou sans chauffeur', 'Amane · Paris', 'Lamborghini Urus SE', 'Ferrari 296 GTB', 'Mercedes G 63 et BMW M5', 'Livraison hôtel ou aéroport', 'Devis sous 24 h', 'Réservez sur WhatsApp', 'Voitures préparées et lavées', 'À la journée ou la semaine', 'Conciergerie de luxe Paris', 'Demandez votre proposition'],
        descriptions: ['Urus, Ferrari 296, G 63, M5 : livrées à votre adresse, votre hôtel ou l’aéroport.', 'Conduisez vous-même ou confiez le volant à un chauffeur. Conditions claires.', 'Chaque voiture est préparée et contrôlée avant la remise des clés. Devis sous 24 h.', 'Une seule demande, un interlocuteur : réservation simple, par WhatsApp ou en ligne.'],
      },
      {
        nom: 'Van VIP aéroport',
        url: `${SITE}/van-vip-paris/`,
        chemins: ['van-vip', 'aeroport'],
        mots: ['van vip paris', 'van avec chauffeur paris', 'transfert aéroport cdg luxe', 'transfert orly van', 'navette privée aéroport paris', 'mercedes classe v avec chauffeur', 'transfert le bourget chauffeur', 'van 7 places avec chauffeur paris'],
        titres: ['Van VIP avec chauffeur', 'Transferts CDG, Orly, Bourget', 'Jusqu’à 7 passagers', 'Mercedes Classe V VIP', 'Accueil à l’arrivée du vol', 'Suivi du vol en temps réel', 'Sièges enfants sur demande', 'Amane · Paris', 'Devis sous 24 h', 'Réservez sur WhatsApp', 'Familles et équipes', 'Aller-retour et séjour', 'Chauffeur professionnel', 'Grand volume bagages', 'Demandez votre proposition'],
        descriptions: ['Van VIP Classe V avec chauffeur pour 7 passagers et leurs bagages, à Paris.', 'Accueil personnalisé à CDG, Orly et Le Bourget, avec suivi du vol. Devis sous 24 h.', 'Familles, équipes, événements : un salon roulant, sièges enfants sur demande.', 'Une seule proposition pour tous vos trajets du séjour. Écrivez-nous sur WhatsApp.'],
      },
      {
        nom: 'Conciergerie de luxe',
        url: `${SITE}/conciergerie-de-luxe-paris/`,
        chemins: ['conciergerie', 'paris'],
        mots: ['conciergerie de luxe paris', 'conciergerie privée paris', 'conciergerie paris', 'concierge privé paris', 'service de conciergerie luxe', 'conciergerie vip paris', 'lifestyle manager paris', 'conciergerie haut de gamme paris'],
        titres: ['Conciergerie de luxe à Paris', 'Amane · Conciergerie privée', 'Un seul interlocuteur', 'Palaces, tables, voitures', 'Toutes les portes de Paris', 'Réponse sous 24 h', 'En quatre langues', 'Réservez sur WhatsApp', 'Séjours clé en main', 'Chauffeur et voitures', 'Tables introuvables', 'Envies de dernière minute', 'Sans abonnement', 'Sur devis, sans surprise', 'Demandez votre proposition'],
        descriptions: ['Palaces, tables, billets, voitures, chauffeurs : un seul interlocuteur à Paris.', 'Vous demandez, nous trouvons la porte. Réponse sous 24 h, souvent dans l’heure.', 'Conciergerie privée en français, anglais, espagnol et arabe. Sans abonnement.', 'Séjours, événements, envies de dernière minute : écrivez-nous sur WhatsApp.'],
      },
      {
        nom: 'Paris 16',
        url: `${SITE}/conciergerie-paris-16/`,
        chemins: ['paris-16', 'conciergerie'],
        mots: ['conciergerie paris 16', 'conciergerie 16e', 'conciergerie 75016', 'chauffeur privé paris 16', 'chauffeur 16e arrondissement', 'chauffeur passy', 'conciergerie passy', 'chauffeur trocadéro', 'conciergerie luxe 16e arrondissement', 'vtc luxe paris 16'],
        titres: ['Conciergerie Paris 16e', 'Installés dans le 16e', 'Passy, Auteuil, Trocadéro', 'Chauffeur dans le 16e', 'Souvent le jour même', 'Amane · Conciergerie privée', 'Voitures livrées chez vous', 'Soirs de match au Parc', 'Transferts CDG, Orly, Bourget', 'Un seul interlocuteur', 'Réponse sous 24 h', 'Réservez sur WhatsApp', 'Tables et séjours sur mesure', 'Quatre langues', 'Demandez votre proposition'],
        descriptions: ['Conciergerie privée installée dans le 16e : chauffeur, voitures, tables, séjours.', 'Passy, Auteuil, Trocadéro, avenue Foch : nous sommes à quelques minutes de vous.', 'Soirs de match, Roland-Garros, dîners : voiture et chauffeur organisés pour vous.', 'Réponse sous 24 h, souvent dans l’heure. Écrivez-nous sur WhatsApp.'],
      },
    ],
  },
  {
    nom: 'Amane | Search | EN | Paris',
    langue: 'en',
    groupes: [
      {
        nom: 'Private chauffeur',
        url: `${SITE}/en/private-chauffeur-paris/`,
        chemins: ['chauffeur', 'paris'],
        mots: ['private chauffeur paris', 'private driver paris', 'chauffeur service paris', 'paris chauffeur by the hour', 'luxury chauffeur paris', 'arabic speaking driver paris', 'paris airport chauffeur', 'hire a driver in paris'],
        titres: ['Private Chauffeur in Paris', 'Amane · Luxury Concierge', 'By the Hour or the Day', 'CDG, Orly, Le Bourget', 'Discreet, Punctual Drivers', 'English, French, Arabic', 'Sedan, SUV or VIP Van', 'Quote Within 24 Hours', 'Book on WhatsApp', 'One Point of Contact', 'Meet and Greet Service', 'Same-Day on Request', 'Paris and Île-de-France', 'Request Your Proposal', 'Your Driver in Paris'],
        descriptions: ['A dedicated chauffeur for an evening, a day of meetings or your whole Paris stay.', 'Airport transfers, meetings, nights out: reply within 24 hours, often within the hour.', 'Professional drivers speaking English, French and Arabic. Clear, quoted pricing.', 'Sedan, SUV or VIP van for the occasion. Message us on WhatsApp to book.'],
      },
      {
        nom: 'Luxury car rental',
        url: `${SITE}/en/luxury-car-rental-paris/`,
        chemins: ['cars', 'luxury'],
        mots: ['luxury car rental paris', 'exotic car rental paris', 'ferrari rental paris', 'lamborghini urus rental paris', 'g63 rental paris', 'supercar rental paris', 'rent a luxury car in paris', 'prestige car hire paris'],
        titres: ['Luxury Car Rental in Paris', 'Ferrari, Urus, G 63', 'Delivered to Your Door', 'With or Without Chauffeur', 'Amane · Paris', 'Lamborghini Urus SE', 'Ferrari 296 GTB', 'Mercedes G 63 and BMW M5', 'Hotel or Airport Delivery', 'Quote Within 24 Hours', 'Book on WhatsApp', 'Prepared and Inspected', 'By the Day or the Week', 'Luxury Concierge Paris', 'Request Your Proposal'],
        descriptions: ['Urus, Ferrari 296, G 63, M5: delivered to your address, hotel or the airport.', 'Drive yourself or leave the wheel to a chauffeur. Clear conditions, no surprises.', 'Every car is prepared and inspected before handover. Quote within 24 hours.', 'One request, one point of contact: book easily on WhatsApp or online.'],
      },
      {
        nom: 'VIP van and airport',
        url: `${SITE}/en/vip-van-paris/`,
        chemins: ['vip-van', 'airport'],
        mots: ['vip van paris', 'paris airport transfer luxury', 'cdg private transfer', 'orly private transfer', 'mercedes v class with driver paris', 'van with driver paris', 'le bourget chauffeur', 'family airport transfer paris'],
        titres: ['VIP Van with Chauffeur', 'CDG, Orly, Le Bourget', 'Up to 7 Passengers', 'Mercedes V-Class VIP', 'Meet and Greet on Arrival', 'Live Flight Tracking', 'Child Seats on Request', 'Amane · Paris', 'Quote Within 24 Hours', 'Book on WhatsApp', 'Families and Groups', 'Return Trips Included', 'Professional Chauffeur', 'Room for All Your Luggage', 'Request Your Proposal'],
        descriptions: ['V-Class VIP van with chauffeur for 7 passengers and their luggage in Paris.', 'Personal welcome at CDG, Orly and Le Bourget with flight tracking. Quote in 24 h.', 'Families, teams, events: a lounge on wheels, child seats on request.', 'One proposal for every ride of your stay. Message us on WhatsApp.'],
      },
      {
        nom: 'Luxury concierge',
        url: `${SITE}/en/luxury-concierge-paris/`,
        chemins: ['concierge', 'paris'],
        mots: ['luxury concierge paris', 'private concierge paris', 'paris concierge service', 'vip concierge paris', 'lifestyle concierge paris', 'personal concierge paris', 'concierge services paris france', 'high end concierge paris'],
        titres: ['Luxury Concierge in Paris', 'Amane · Private Concierge', 'One Point of Contact', 'Palaces, Tables, Cars', 'Every Door in Paris', 'Reply Within 24 Hours', 'In Four Languages', 'Book on WhatsApp', 'Tailor-Made Stays', 'Chauffeurs and Cars', 'Impossible Tables', 'Last-Minute Wishes', 'No Membership Fee', 'Quoted, No Surprises', 'Request Your Proposal'],
        descriptions: ['Palaces, tables, tickets, cars, chauffeurs: one point of contact in Paris.', 'You ask, we find the door. Reply within 24 hours, often within the hour.', 'Private concierge in English, French, Spanish and Arabic. No membership fee.', 'Stays, events, last-minute wishes: message us on WhatsApp.'],
      },
    ],
  },
];

const NEGATIFS = {
  fr: ['emploi', 'recrutement', 'offre d’emploi', 'salaire', 'formation', 'devenir chauffeur', 'carte vtc', 'gratuit', 'pas cher', 'low cost', 'uber', 'bolt', 'heetch', 'taxi g7', 'occasion', 'leasing', 'lld', 'stage', 'avis négatif'],
  en: ['jobs', 'job', 'hiring', 'salary', 'career', 'course', 'training', 'free', 'cheap', 'budget', 'uber', 'bolt', 'used', 'lease', 'leasing', 'internship'],
};

const LIENS = [
  ['fr', 'Chauffeur privé', 'Pour une soirée ou un séjour', 'Chauffeurs FR, EN, AR', `${SITE}/chauffeur-prive-paris/`],
  ['fr', 'Voitures de luxe', 'Urus, Ferrari, G 63, M5', 'Livrées à votre adresse', `${SITE}/location-voiture-luxe-paris/`],
  ['fr', 'Van VIP aéroport', 'CDG, Orly, Le Bourget', 'Jusqu’à 7 passagers', `${SITE}/van-vip-paris/`],
  ['fr', 'Dans le 16e', 'Passy, Auteuil, Trocadéro', 'Installés dans le quartier', `${SITE}/conciergerie-paris-16/`],
  ['fr', 'Faire une demande', 'Réponse sous 24 h', 'Un seul interlocuteur', `${SITE}/#demande`],
  ['en', 'Private chauffeur', 'For an evening or a stay', 'Drivers EN, FR, AR', `${SITE}/en/private-chauffeur-paris/`],
  ['en', 'Luxury cars', 'Urus, Ferrari, G 63, M5', 'Delivered to your door', `${SITE}/en/luxury-car-rental-paris/`],
  ['en', 'VIP van airport', 'CDG, Orly, Le Bourget', 'Up to 7 passengers', `${SITE}/en/vip-van-paris/`],
  ['en', 'Make a request', 'Reply within 24 hours', 'One point of contact', `${SITE}/en/#demande`],
];
const ACCROCHES = {
  fr: ['Réponse sous 24 h', 'Un seul interlocuteur', 'Réservation WhatsApp', 'Quatre langues', 'Sans abonnement', 'Devis détaillé'],
  en: ['Reply within 24 hours', 'One point of contact', 'Book on WhatsApp', 'Four languages', 'No membership fee', 'Detailed quote'],
};

// ---------- contrôle des limites ----------
const erreurs = [];
const verifier = (txt, max, ou) => { if ([...txt].length > max) erreurs.push(`${ou} : ${[...txt].length}/${max} « ${txt} »`); };
for (const c of CAMPAGNES) for (const g of c.groupes) {
  if (g.titres.length < 3 || g.titres.length > 15) erreurs.push(`${g.nom} : ${g.titres.length} titres`);
  if (g.descriptions.length < 2 || g.descriptions.length > 4) erreurs.push(`${g.nom} : ${g.descriptions.length} descriptions`);
  g.titres.forEach((t) => verifier(t, 30, `${g.nom} titre`));
  g.descriptions.forEach((d) => verifier(d, 90, `${g.nom} description`));
  g.chemins.forEach((p) => verifier(p, 15, `${g.nom} chemin`));
}
LIENS.forEach(([, t, d1, d2]) => { verifier(t, 25, 'lien'); verifier(d1, 35, 'lien desc'); verifier(d2, 35, 'lien desc'); });
Object.values(ACCROCHES).flat().forEach((a) => verifier(a, 25, 'accroche'));
if (erreurs.length) { console.error(erreurs.join('\n')); process.exit(1); }

// ---------- fichiers CSV (format Google Ads Editor) ----------
const csv = (lignes) => '﻿' + lignes.map((l) => l.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n') + '\r\n';
const ecrire = (nom, lignes) => { fs.writeFileSync(path.join(ici, nom), csv(lignes)); console.log(`${nom} : ${lignes.length - 1} lignes`); };

const mots = [['Campaign', 'Ad group', 'Keyword', 'Criterion Type', 'Final URL']];
for (const c of CAMPAGNES) for (const g of c.groupes) for (const m of g.mots) {
  mots.push([c.nom, g.nom, m, 'Phrase', g.url]);
  mots.push([c.nom, g.nom, m, 'Exact', g.url]);
}
ecrire('google-ads-mots-cles.csv', mots);

const tete = ['Campaign', 'Ad group', 'Ad type', ...Array.from({ length: 15 }, (_, i) => `Headline ${i + 1}`), ...Array.from({ length: 4 }, (_, i) => `Description ${i + 1}`), 'Path 1', 'Path 2', 'Final URL'];
const annonces = [tete];
for (const c of CAMPAGNES) for (const g of c.groupes) {
  annonces.push([c.nom, g.nom, 'Responsive search ad', ...g.titres, ...Array(15 - g.titres.length).fill(''), ...g.descriptions, ...Array(4 - g.descriptions.length).fill(''), g.chemins[0], g.chemins[1], g.url]);
}
ecrire('google-ads-annonces.csv', annonces);

const negs = [['Campaign', 'Keyword', 'Criterion Type']];
for (const c of CAMPAGNES) for (const n of NEGATIFS[c.langue]) negs.push([c.nom, n, 'Campaign negative phrase']);
ecrire('google-ads-negatifs.csv', negs);

const liens = [['Campaign', 'Sitelink text', 'Description line 1', 'Description line 2', 'Final URL']];
for (const c of CAMPAGNES) for (const [lg, t, d1, d2, u] of LIENS) if (lg === c.langue) liens.push([c.nom, t, d1, d2, u]);
ecrire('google-ads-liens.csv', liens);

const acc = [['Campaign', 'Callout text']];
for (const c of CAMPAGNES) for (const a of ACCROCHES[c.langue]) acc.push([c.nom, a]);
ecrire('google-ads-accroches.csv', acc);
