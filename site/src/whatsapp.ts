import type { Lang } from './i18n';
import { WHATSAPP } from './config';

/** Premier message proposé dans WhatsApp : la langue du visiteur et le service choisi, pour une réponse immédiate. */
export const WA_HELLO: Record<Lang, (service: string) => string> = {
  fr: (s) => `Bonjour Amane, je vous écris depuis amane.paris au sujet de : ${s}.`,
  en: (s) => `Hello Amane, I'm writing from amane.paris about: ${s}.`,
  es: (s) => `Hola Amane, les escribo desde amane.paris sobre: ${s}.`,
  ar: (s) => `مرحبًا Amane، أكتب إليكم من amane.paris بخصوص: ${s}.`,
};

/** Lien qui ouvre WhatsApp sur le numéro de la maison, le message déjà écrit. */
export const waLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
