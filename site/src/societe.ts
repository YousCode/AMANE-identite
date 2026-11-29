// La société qui exploite la marque Amane, telle qu'inscrite au registre du commerce (RNE / INSEE).
// Sert aux mentions légales, au pied de page et aux données structurées (même nom, même adresse partout).
export const SOCIETE = {
  raison: 'AMANE AGENCY',
  forme: 'SAS, société par actions simplifiée',
  capital: '1 000 €',
  rue: '55 avenue Marceau',
  cp: '75116',
  ville: 'Paris',
  rcs: 'RCS Paris',
  siren: '133 180 562',
  siret: '133 180 562 00018',
  tva: 'FR56133180562',
  naf: '9609Z',
  /** Directeur de la publication (art. 6 de la loi pour la confiance dans l'économie numérique). */
  directeur: 'Youssouph Camara, Président',
  hebergeur: 'OVH SAS, 2 rue Kellermann, 59100 Roubaix, France',
} as const;

export const ADRESSE = `${SOCIETE.rue}, ${SOCIETE.cp} ${SOCIETE.ville}`;
/** Ligne légale courte, pour les pieds de page. */
export const LIGNE_LEGALE = `${SOCIETE.raison} · SAS au capital de ${SOCIETE.capital} · ${ADRESSE} · ${SOCIETE.rcs} ${SOCIETE.siren} · TVA ${SOCIETE.tva}`;

/** Adresse au format schema.org. */
export const ADRESSE_LD = {
  '@type': 'PostalAddress',
  streetAddress: SOCIETE.rue,
  postalCode: SOCIETE.cp,
  addressLocality: SOCIETE.ville,
  addressRegion: 'Île-de-France',
  addressCountry: 'FR',
} as const;
