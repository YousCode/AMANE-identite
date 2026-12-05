# Amane : « Pas besoin de couronne » (version A)

Durée : 28 s (version courte de 20 s en bas de page). Format : 9:16, 1080×1920, 24 i/s, comme `video-lancement/`.
Principe : caméra subjective. On voit tout ce que voit le client, jamais lui. On ne le découvre qu'au plan 7.

## Règles de génération (Higgsfield)

- **Une image de départ par plan.** Pars des images de `references/boucles/` quand elles existent. Elles sont en 16:9 : passe-les d'abord en 9:16 (recadrage ou extension).
- **Génère 5 s, garde 3 s.** Les débuts et fins de génération sont souvent instables : coupe au milieu.
- **Pas de texte ni de logo générés.** Le sceau et le carton de fin se posent au montage, à partir de `logos/png/amane-sceau-bordeaux.png` et de `video-lancement/carton-fin.html`.
- **Continuité du client :** chemise bleu ciel, pantalon marine, mocassins en daim marron. Ses mains et ses manchettes apparaissent aux plans 2 et 5 : elles doivent être identiques au plan 7.
- **Suffixe de style, à coller à la fin de chaque prompt :**
  `cinematic, 35mm anamorphic lens, shallow depth of field, warm tungsten and soft dawn light, deep burgundy and Paris limestone palette, subtle film grain, slow deliberate camera movement, photorealistic, no text, no logos, vertical 9:16`

## Plans

### 1. Le Bourget, 0:00–0:03
Image de départ : `references/boucles/arrivee-debut.jpg`
Son : réacteurs qui ralentissent.
```
First-person POV descending the airstair of a private jet at dawn on a wet tarmac. A burgundy carpet runs from the foot of the stairs to a black luxury sedan. A chauffeur in a dark suit waits at the bottom, bows his head slightly and opens the rear door. Slow handheld descent at eye level.
```

### 2. La voiture, 0:03–0:06
Image de départ : `references/boucles/shopping-debut.jpg`, sans les sacs (ou une génération neuve).
Son : la ville étouffée, le cuir.
```
POV from the rear seat of a luxury sedan gliding along rue de Rivoli at sunrise. A man's hand with a light blue shirt cuff rests on cream quilted leather. In the rear-view mirror, the chauffeur's eyes glance back and he nods respectfully.
```

### 3. Avenue Montaigne, 0:06–0:09
Son : les portes, un « Bonjour » à peine murmuré.
```
POV approaching the tall glass doors of an empty high-end fashion boutique on avenue Montaigne in the morning. Two doormen open both doors at the same time. Inside, three sales associates dressed in black stand in a line and greet with a slight bow.
```

### 4. Le dîner, 0:09–0:12
Image de départ : `references/boucles/table-debut.jpg`
Son : rumeur de salle pleine, verres.
```
POV entering an elegant Parisian restaurant at night, every table taken. A maître d' in a black tuxedo pulls out the chair of the only free table, a candle already lit, crystal glasses, warm wall sconces, red velvet banquettes.
```

### 5. La clé, 0:12–0:15
Image de départ : `references/boucles/cles-debut.jpg`
Son : le sceau qui craque. C'est le seul son mis en avant de tout le film.
Montage : remplace la cire générée par le vrai sceau (suivi de mouvement).
```
Close-up on a leather desk. A hotel concierge's white-gloved hand slides a cream envelope sealed with burgundy wax and an antique brass room key with a burgundy tassel towards the camera. A man's hand with a light blue shirt cuff enters the frame and picks up the key.
```

### 6. La porte, 0:15–0:18
Image de fin : `references/boucles/appartement-debut.jpg`
Son : la serrure, puis le silence.
```
POV in a quiet hotel corridor with carved Haussmann wall panels. A bellman opens tall double doors onto a bright Parisian suite with French windows overlooking zinc rooftops. Morning light floods into the corridor.
```

### 7. Le retournement, 0:18–0:23
D'abord, une image fixe du personnage, à valider avant de lancer la vidéo. Ensuite seulement, la vidéo à partir de cette image.
Son : la musique s'arrête net. On entend seulement un souffle, un sourire.
```
Reverse angle from inside the suite. A man in his late thirties enters: light blue open-collar shirt with sleeves slightly rolled, tailored navy trousers, brown suede loafers, no tie, no jewellery. He glances back at the empty corridor, amused, as if to say "all this, for me?", then smiles, relaxes his shoulders and walks towards the open French window. Natural, understated, warm morning light.
```

### 8. Carton de fin, 0:23–0:28
Fabriqué au montage à partir de `video-lancement/carton-fin.html`.
- 0:23–0:25 : la phrase seule, en Bodoni Moda, sur le bordeaux.
- 0:25–0:28 : le sceau, AMANE, « Toutes les portes de Paris. » et amane.paris.

## Version courte, 20 s
Garde les plans 1, 2, 4, 5, 6 et 7, chacun ramené à 2–2,5 s (le plan 7 à 4 s), plus un carton de 4 s. Supprime Montaigne.
