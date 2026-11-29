# Google Ads — kit Amane

Fichiers prêts à importer dans **Google Ads Editor** (gratuit) : *Compte → Importer → À partir d'un fichier*, dans cet ordre :

1. `google-ads-mots-cles.csv` — crée les 2 campagnes (FR, EN), les 8 groupes d'annonces et 128 mots-clés (expression + exact).
2. `google-ads-annonces.csv` — 8 annonces responsives (15 titres, 4 descriptions), chacune vers sa page de service.
3. `google-ads-negatifs.csv` — mots exclus (emploi, gratuit, uber…).
4. `google-ads-liens.csv` et `google-ads-accroches.csv` — liens annexes et accroches.

Puis, dans Editor, avant de **Publier** :

- **Type** : Réseau de recherche seul (décocher Réseau Display et partenaires).
- **Zone** : Paris + Île-de-France (« Présence : personnes dans la zone »). Pour la campagne EN, ajouter aussi les pays d'origine des clients si besoin.
- **16e en priorité** : dans *Zones → Ajustements*, ajouter le code postal **75016** avec **+30 %** d'enchère (et +15 % sur 75008, 75017, Neuilly-sur-Seine, voisins). Le groupe « Paris 16 » pointe vers /conciergerie-paris-16/.
- **Langues** : français pour la FR ; anglais pour la EN.
- **Budget** : 15 à 30 € / jour par campagne pour commencer.
- **Enchères** : « Maximiser les clics » les 2 premières semaines, puis « Maximiser les conversions » dès 15–20 conversions.
- **Conversions** : créer dans Google Ads les actions *Demande* (principale), *WhatsApp* et *Appel*, puis mettre l'ID `AW-…` et les libellés dans les variables GitHub `GADS_ID`, `GADS_CONV_DEMANDE`, `GADS_CONV_WHATSAPP`, `GADS_CONV_APPEL` (et `GA4_ID` pour Analytics). Le site les envoie seul, après consentement (public/mesure.js).

Modifier les textes : éditer `kit.mjs` puis `node sea/kit.mjs` (le script refuse tout titre > 30 caractères ou description > 90).
