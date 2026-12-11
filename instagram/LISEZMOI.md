# Instagram — @amane.agency

Tout est prêt à être mis en ligne. Fichiers régénérés par `source/instagram.js` (`CHROME=/opt/pw-browsers/chromium node instagram.js` si Playwright ne trouve pas son navigateur).

![Aperçu du profil](apercu-profil.jpg)

## 1. Profil

| Champ | Valeur |
|---|---|
| Nom d'utilisateur | `amane.agency` |
| Nom (indexé par la recherche Instagram, dans le monde entier) | `Amane · Paris Concierge` |
| Photo de profil | `photo-de-profil.jpg` (monogramme en coupe « petite taille », voir plus bas) |
| Type de compte | Professionnel → Entreprise |
| Catégorie | Service de conciergerie (sinon « Service de voiturier / chauffeur ») |
| Lien | `https://amane.paris` |
| Bouton de contact | WhatsApp : +33 6 63 28 99 18 (format international, cliquable depuis l'étranger) |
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

Bio (130 caractères, maximum 150). Le compte vise une clientèle internationale : l'anglais d'abord, le français en signature.

```
Private concierge in Paris · Conciergerie privée
Cars, chauffeurs, stays. One contact, day and night.
By appointment · EN FR ES AR
```

Pour mettre le lien et WhatsApp : Modifier le profil → Liens → Ajouter un lien externe ; puis Modifier le profil → Options de contact → WhatsApp.

## 2. Les 9 posts, dans l'ordre de publication

Instagram affiche le plus récent en haut à gauche. On publie donc **01 en premier et 09 en dernier** : la grille finit comme sur l'aperçu. Format 3:4 (1080 × 1440) : au moment de la publication, toucher l'icône de recadrage et choisir **Original**, sinon Instagram coupe en carré.

Chaque légende : le français, une ligne vide, l'anglais. Puis les hashtags.

| # | Fichier | Légende FR | Légende EN |
|---|---|---|---|
| 01 | `posts/01-sur-rendez-vous.jpg` | Sur rendez-vous. Écrivez-nous l'occasion, la date, le nombre de personnes : une seule personne vous répond et vous suit jusqu'au bout. WhatsApp +33 6 63 28 99 18 · lien en bio. | By appointment. Tell us the occasion, the date, how many guests: one person answers and stays with you until the end. WhatsApp +33 6 63 28 99 18 · link in bio. |
| 02 | `posts/02-photo-salon-prive.jpg` | Une table que l'on n'obtient pas en appelant. Restaurants, salons privés, réservations difficiles : demandez, nous trouvons la porte. | A table you won't get by calling. Restaurants, private rooms, hard-to-get reservations: ask, we find the door. |
| 03 | `posts/03-toutes-les-portes.jpg` | Toutes les portes de Paris. Une seule clé. Amane, conciergerie privée : voitures d'exception, chauffeurs, séjours sur mesure. | Every door in Paris. One key. Amane, private concierge: exceptional cars, chauffeurs, tailor-made stays. |
| 04 | `posts/04-photo-23h.jpg` | 23 h, la portière s'ouvre. Chauffeurs professionnels, discrets et ponctuels, pour une soirée ou une semaine. Français · anglais · arabe. | 11 pm, the door opens. Professional chauffeurs, discreet and on time, for one evening or a whole week. French · English · Arabic. |
| 05 | `posts/05-sceau.jpg` | Chaque remise est scellée. Le sceau d'Amane ferme les enveloppes que nous remettons à nos clients : la clé, le programme, les adresses. | Every handover is sealed. The Amane seal closes the envelopes we hand to our clients: the key, the schedule, the addresses. |
| 06 | `posts/06-photo-remise-de-cle.jpg` | La remise des clés. Berlines, SUV, supercars : livrés à votre adresse, avec ou sans chauffeur. Nous ne publions pas de catalogue, nous choisissons pour l'occasion. | The key handover. Sedans, SUVs, supercars: delivered to your door, with or without a chauffeur. No catalogue: we choose for the occasion. |
| 07 | `posts/07-certaines-portes.jpg` | Certaines portes ne s'ouvrent qu'une fois. Une soirée, un anniversaire, une arrivée à Paris : dites-nous l'occasion, nous composons le reste. | Some doors only open once. An evening, a birthday, an arrival in Paris: tell us the occasion, we arrange the rest. |
| 08 | `posts/08-photo-fenetre-sur-paris.jpg` | Un séjour clé en main : la voiture, le chauffeur, les tables, les adresses. Vous arrivez, tout est prêt. | A turnkey stay: the car, the chauffeur, the tables, the addresses. You arrive, everything is ready. |
| 09 | `posts/09-monogramme.jpg` | Amane. Conciergerie privée, Paris. Toutes les portes de Paris. | Amane. Private concierge, Paris. Every door in Paris. |

Hashtags : 5 maximum, en fin de légende, toujours les mêmes. Recherchés en anglais et en français :
`#parisconcierge #luxuryconcierge #parischauffeur #conciergerieparis #paris`

Lieu à indiquer sur chaque post : **Paris, France** (ou Paris 16e).

## 3. Bulles (stories à la une)

Huit bulles **photo**, carrées 1080 × 1080. Chaque photo est recadrée dans les images Higgsfield **à sa résolution d'origine** : aucun agrandissement, donc aucun flou. Elles ont toutes le même étalonnage, avec un léger liseré bordeaux en bord de cercle qui unifie la rangée. La première bulle porte le monogramme sur velours bordeaux, c'est la signature. Titres en anglais : compris partout. Contrôle : `bulles-planche.png`.

Pour chaque bulle : publier d'abord une story, puis profil → **+** (Nouveau) → choisir la story → nommer → **Modifier la couverture** → icône galerie → importer le fichier → ne pas zoomer → **OK**. Créer les bulles de **Contact** vers **Amane** : la dernière créée se place à gauche.

| Ordre affiché | Titre | Couverture | Contenu de départ |
|---|---|---|---|
| 1 | Amane | `a-la-une/a-la-une-1-amane.jpg` | `annonce/annonce-instagram-story.jpg`, post 03 partagé |
| 2 | Cars | `a-la-une/a-la-une-2-cars.jpg` | post 06 partagé en story |
| 3 | Chauffeur | `a-la-une/a-la-une-3-chauffeur.jpg` | `stories/story-2-23h.jpg` |
| 4 | VIP Van | `a-la-une/a-la-une-4-vip-van.jpg` | `stories/story-3-vip-van.jpg` |
| 5 | Shopping | `a-la-une/a-la-une-5-shopping.jpg` | `stories/story-4-shopping.jpg` |
| 6 | Stays | `a-la-une/a-la-une-6-stays.jpg` | `stories/story-5-stays.jpg` |
| 7 | Concierge | `a-la-une/a-la-une-7-concierge.jpg` | `stories/story-6-concierge.jpg` |
| 8 | Contact | `a-la-une/a-la-une-8-contact.jpg` | `stories/story-1-demande.jpg` + sticker **Lien** vers amane.paris |

Une bulle n'existe qu'avec au moins une story. Chaque story de départ est au format 1080 × 1920, texte hors des zones cachées.

Pas-à-pas sur téléphone, avec chaque image et un bouton « Copier » pour chaque légende : page privée « Mise en ligne @amane.agency » sur claude.ai (sources dans `source/maquettes/kit-telephone.html`).

## 4. Publier pour le plus beau rendu

**Avant de commencer**
1. **Transférer les fichiers sans compression** : AirDrop, Google Drive, iCloud, ou e-mail en pièce jointe. Jamais par WhatsApp ni Messenger : ils recompressent et salissent les dégradés et les filets fins.
2. **Instagram → Paramètres → Utilisation des données et qualité des médias → activer « Importer en qualité maximale »** (sinon l'app réduit la qualité sur réseau mobile). Publier en Wi-Fi.
3. Publier depuis **l'app sur téléphone** : c'est là que tous les réglages (recadrage, couverture des bulles, texte alternatif, stickers) sont disponibles.

**Posts**
- Recadrage **Original** (icône en bas à gauche de l'aperçu) : le 3:4 remplit toute la case de la grille. Pas de filtre, pas de réglage de luminosité : les fichiers sont déjà étalonnés.
- **Paramètres avancés → Texte alternatif** : une phrase simple en anglais (ex. « Wax-sealed envelope and car key on a leather desk »). Lu par les lecteurs d'écran, et aide la recherche.
- Lieu : **Paris, France**. Désactiver le partage automatique sur Facebook tant que la page n'est pas prête.
- Publier les 9 posts **le même jour, à la suite, de 01 à 09** : un visiteur ne doit jamais tomber sur un profil à moitié rempli. Ensuite seulement, annoncer le compte.

**Stories et bulles**
- Importer l'image telle quelle, sans zoomer. Les textes sont déjà placés hors des zones cachées (haut et bas de l'écran).
- Sticker **Lien** sur la story Contact : le poser au centre-bas, au-dessus des 250 derniers pixels.
- Couverture de bulle : importer le fichier `a-la-une-…`, ne pas zoomer, valider. Le sceau est centré pour le cercle.

**Horaires pour une audience internationale** (à affiner avec les statistiques après 3 à 4 semaines)
- Posts : **18 h – 20 h, heure de Paris**. C'est la soirée en Europe, la fin de soirée dans le Golfe, la mi-journée à New York.
- Stories : en fin de matinée à Paris, une par jour ouvré.

## 5. Annoncer le compte

Logo Amane + logo Instagram + @amane.agency, à partager une fois le profil en ligne :

- `annonce/annonce-instagram-story.jpg` (1080 × 1920) : statut WhatsApp, story, message aux clients.
- `annonce/annonce-instagram-carre.jpg` (1080 × 1080) : WhatsApp, e-mail, site.

Le logo Instagram reste en blanc uni et n'est pas déformé (règles de marque de Meta). Il n'est pas sur la photo de profil : à l'intérieur d'Instagram il ferait doublon et réduirait le monogramme, qui est déjà petit dans le cercle.

## 6. Après la mise en ligne

1. Mettre `https://instagram.com/amane.agency` dans le footer du site et sur la fiche Google Business Profile (même nom, même adresse, même téléphone : voir `sea/google-business-profile.md`).
2. Relier le compte à une page Facebook (Paramètres → Centre de comptes) : indispensable pour les publicités et WhatsApp Business.
3. Rythme : 3 posts par semaine, une story par jour ouvré. Chaque photo garde une touche de bordeaux venue d'un objet (règles du brand book, section 07).
