/**
 * Coordonnées publiques, lues au moment du build (variables VITE_* dans GitHub ou .env).
 * Le WhatsApp de la maison est le numéro par défaut : le site n'en perd jamais le lien, même sans variable.
 * Un e-mail vide masque sa ligne.
 */
export const WHATSAPP = (String(import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '') || '33663289918');
export const CONTACT_EMAIL = String(import.meta.env.VITE_CONTACT_EMAIL ?? '').trim();

/** Préfixe des fichiers de public/ : « / » en production, « ./ » dans l'aperçu autonome. */
export const asset = (p: string) => import.meta.env.BASE_URL + p;
/** Aperçu autonome (npm run apercu) : une seule page, langues changées sans navigation. */
export const APERCU = import.meta.env.BASE_URL !== '/';

/**
 * Cabinets esthétiques partenaires, affichés sous le film de la section.
 * Laisser vide tant que chaque cabinet n'a pas donné son accord écrit pour être cité.
 */
export const CABINETS: string[] = [];
