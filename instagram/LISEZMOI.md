# Instagram — @amane.agency

Tout est prêt à être mis en ligne. Fichiers régénérés par `source/instagram.js` (`CHROME=/opt/pw-browsers/chromium node instagram.js` si Playwright ne trouve pas son navigateur).

![Aperçu du profil](apercu-profil.jpg)

## 1. Profil

| Champ | Valeur |
|---|---|
| Nom d'utilisateur | `amane.agency` |
| Nom (indexé par la recherche Instagram) | `Amane · Conciergerie Paris` |
| Photo de profil | `photo-de-profil.jpg` (monogramme en coupe « petite taille », voir plus bas) |
| Type de compte | Professionnel → Entreprise |
| Catégorie | Service de conciergerie (sinon « Service de voiturier / chauffeur ») |
| Lien | `https://amane.paris` |
| Bouton de contact | WhatsApp : 06 63 28 99 18 |
| Afficher la catégorie sur le profil | oui |

### Photo de profil : la norme des petites tailles

Instagram affiche la même image de 24 à 110 px environ : commentaires et en-tête des posts (~32 px), messages (~56 px), stories (~66 px), profil (~86 à 110 px). Le monogramme d'origine a des filets fins (arche intérieure de 7, double base de 5, hampes fines du A) qui disparaissent sous 56 px.

La photo de profil utilise donc une **coupe optique petite taille**, le même dessin redessiné pour l'écran :
- arche extérieure doublée (22 → 46), filet intérieur supprimé ;
- base unique épaissie (14 → 36), second filet supprimé ;
- losange agrandi ;
- hampes fines du A et filet-serrure épaissis ;
- logo agrandi au maximum du cercle (marge de sécurité ~8 %).

Fichiers vectoriels : `logos/svg/amane-monogramme-petite-taille-pierre.svg` et `-bordeaux.svg`. À utiliser pour tout affichage sous 120 px : avatars (Instagram, WhatsApp, Google), favicon ≥ 32 px. En dessous de 24 px, le A seul (`amane-A-*`), comme le prévoit le brand book. Contrôle : `test-tailles-photo-de-profil.png` (avant/après, rendu pixel réel).

Bio (122 caractères, maximum 150) :

```
Voitures d'exception, chauffeurs, séjours.
Un seul interlocuteur, à toute heure.
Sur rendez-vous · Paris XVI · FR EN ES AR
```

Pour mettre le lien et WhatsApp : Modifier le profil → Liens → Ajouter un lien externe ; puis Modifier le profil → Options de contact → WhatsApp.

## 2. Les 9 posts, dans l'ordre de publication

Instagram affiche le plus récent en haut à gauche. On publie donc **01 en premier et 09 en dernier** : la grille finit comme sur l'aperçu. Format 3:4 (1080 × 1440) : au moment de la publication, toucher l'icône de recadrage et choisir **Original**, sinon Instagram coupe en carré.

| # | Fichier | Légende |
|---|---|---|
| 01 | `posts/01-sur-rendez-vous.jpg` | Sur rendez-vous. Écrivez-nous l'occasion, la date, le nombre de personnes : une seule personne vous répond et vous suit jusqu'au bout. WhatsApp 06 63 28 99 18 · lien en bio. |
| 02 | `posts/02-photo-salon-prive.jpg` | Une table que l'on n'obtient pas en appelant. Restaurants, salons privés, réservations difficiles : demandez, nous trouvons la porte. |
| 03 | `posts/03-toutes-les-portes.jpg` | Toutes les portes de Paris. Une seule clé. Amane, conciergerie privée : voitures d'exception, chauffeurs, séjours sur mesure. |
| 04 | `posts/04-photo-23h.jpg` | 23 h, la portière s'ouvre. Chauffeurs professionnels, discrets et ponctuels, pour une soirée ou une semaine. Français · anglais · arabe. |
| 05 | `posts/05-sceau.jpg` | Chaque remise est scellée. Le sceau d'Amane ferme les enveloppes que nous remettons à nos clients : la clé, le programme, les adresses. |
| 06 | `posts/06-photo-remise-de-cle.jpg` | La remise des clés. Berlines, SUV, supercars : livrés à votre adresse, avec ou sans chauffeur. Nous ne publions pas de catalogue, nous choisissons pour l'occasion. |
| 07 | `posts/07-certaines-portes.jpg` | Certaines portes ne s'ouvrent qu'une fois. Une soirée, un anniversaire, une arrivée à Paris : dites-nous l'occasion, nous composons le reste. |
| 08 | `posts/08-photo-fenetre-sur-paris.jpg` | Un séjour clé en main : la voiture, le chauffeur, les tables, les adresses. Vous arrivez, tout est prêt. |
| 09 | `posts/09-monogramme.jpg` | Amane. Conciergerie privée, Paris. Toutes les portes de Paris. |

Hashtags : 3 à 5 maximum, en fin de légende, toujours les mêmes pour rester cohérent :
`#conciergerieparis #chauffeurprive #paris16 #luxuryconcierge #parisprivate`

Lieu à indiquer sur chaque post : **Paris, France** (ou Paris 16e).

## 3. Bulles (stories à la une)

Huit bulles, une par service, aux couleurs d'Amane : fond Velours Garnier `#5B1622`, pictogramme et filet en Pierre de Paris `#EFE7DA`. Les pictogrammes sont dessinés au trait, à la même épaisseur que la coupe petite taille du monogramme, pour rester lisibles à ~66 px. Contrôle : `bulles-planche.png`.

Pour chaque bulle : publier d'abord une story, puis profil → **+** (Nouveau) → choisir les stories → nommer → **Modifier la couverture** → importer la couverture. Créer les bulles dans l'ordre ci-dessous (la dernière créée se place à gauche : commencer par **Demande** et finir par **Maison**).

| Ordre affiché | Titre | Couverture | Contenu de départ |
|---|---|---|---|
| 1 | Maison | `a-la-une/a-la-une-1-maison.jpg` | `annonce/annonce-instagram-story.jpg`, post 03 partagé |
| 2 | Voitures | `a-la-une/a-la-une-2-voitures.jpg` | post 06 partagé (berlines, SUV, supercars) |
| 3 | Chauffeur | `a-la-une/a-la-une-3-chauffeur.jpg` | `stories/story-2-23h.jpg` |
| 4 | Van VIP | `a-la-une/a-la-une-4-van-vip.jpg` | photo du van (`references/boucles/m-van-fin.jpg`) |
| 5 | Shopping | `a-la-une/a-la-une-5-shopping.jpg` | photo `references/boucles/shopping-fin.jpg` |
| 6 | Séjours | `a-la-une/a-la-une-6-sejours.jpg` | post 08 partagé |
| 7 | Conciergerie | `a-la-une/a-la-une-7-conciergerie.jpg` | post 02 partagé (tables, palaces, billets) |
| 8 | Demande | `a-la-une/a-la-une-8-demande.jpg` | `stories/story-1-demande.jpg` + sticker **Lien** vers amane.paris |

Une bulle n'existe qu'avec au moins une story. Si Instagram sur ordinateur bloque, le faire sur téléphone.

## 4. Annoncer le compte

Logo Amane + logo Instagram + @amane.agency, à partager une fois le profil en ligne :

- `annonce/annonce-instagram-story.jpg` (1080 × 1920) : statut WhatsApp, story, message aux clients.
- `annonce/annonce-instagram-carre.jpg` (1080 × 1080) : WhatsApp, e-mail, site.

Le logo Instagram reste en blanc uni et n'est pas déformé (règles de marque de Meta). Il n'est pas sur la photo de profil : à l'intérieur d'Instagram il ferait doublon et réduirait le monogramme, qui est déjà petit dans le cercle.

## 5. Après la mise en ligne

1. Mettre `https://instagram.com/amane.agency` dans le footer du site et sur la fiche Google Business Profile (même nom, même adresse, même téléphone : voir `sea/google-business-profile.md`).
2. Relier le compte à une page Facebook (Paramètres → Centre de comptes) : indispensable pour les publicités et WhatsApp Business.
3. Rythme : 3 posts par semaine, une story par jour ouvré. Chaque photo garde une touche de bordeaux venue d'un objet (règles du brand book, section 07).
