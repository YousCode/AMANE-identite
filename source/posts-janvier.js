// Posts de janvier : guide « Où séjourner à Paris », shopping des soldes, « Une demande type ». 1080 × 1440.
// node posts-janvier.js  →  ../instagram/posts-janvier/
const { split, plain, contact, SVG, B, R, render } = require('./posts-fetes.js');

const mono = `<div class="mono">${SVG('amane-monogramme-pierre.svg')}</div>`;
const quartier = (src, pos, n, titre, txt) => split(src, pos, 860,
  `<div class="n">${n}</div><div class="t" style="font-size:66px">${titre}</div><div class="p">${txt}</div>`);
const etape = (src, pos, heure, titre, txt) => split(src, pos, 880,
  `<div class="k" style="font-size:24px;letter-spacing:.3em;opacity:.9">${heure}</div><div class="t" style="font-size:64px;margin-top:20px">${titre}</div><div class="p">${txt}</div>`);

const POSTS = {
  '1-ou-sejourner': [
    split(B + 'salon-debut.jpg', '60% 50%', 1000, `<div class="k">Guide · à enregistrer</div><div class="t" style="font-size:92px;margin-top:24px">Où séjourner<br><em>à Paris ?</em></div>`, true),
    quartier(B + 'jour-montaigne-debut.jpg', '40% 50%', 'Le 8e', 'Pour les maisons<br><em>et les palaces.</em>', 'L\'avenue Montaigne, la rue du Faubourg-Saint-Honoré, les Champs-Élysées. Tout se fait à pied ou en cinq minutes de voiture.'),
    quartier(B + 'appartement-debut.jpg', '50% 50%', 'Le 16e', 'Pour le calme<br><em>et la famille.</em>', 'Résidentiel, de grands appartements, le Trocadéro et les jardins à deux pas. Le quartier le plus tranquille de l\'ouest.'),
    quartier(B + 'm-appartement-debut.jpg', '50% 45%', 'Saint-Germain-des-Prés', 'La rive gauche,<br><em>à pied.</em>', 'Galeries, librairies, cafés historiques. Le Louvre et le jardin du Luxembourg de chaque côté.'),
    quartier(B + 'rivoli-debut.jpg', '55% 50%', 'Le Marais', 'Pour les soirées<br><em>et les musées.</em>', 'Hôtels particuliers, place des Vosges, musée Picasso, boutiques de créateurs. Le quartier qui vit le plus tard.'),
    plain(`${mono}<div class="t" style="font-size:84px;margin-top:60px">Dites-nous<br><em>votre voyage.</em></div>
      <div class="p" style="margin-top:36px">Les dates, le nombre de personnes, ce que vous venez faire. Nous trouvons l'appartement ou l'hôtel, et la voiture qui va avec.</div>${contact}`),
  ],
  '2-soldes': [
    split(B + 'shopping-debut.jpg', '72% 50%', 1000, `<div class="k">Soldes d'hiver</div><div class="t" style="font-size:96px;margin-top:24px">Les soldes,<br><em>à votre rythme.</em></div>`, true),
    split(B + 'volant-debut.jpg', '45% 50%', 900, `<div class="n">La voiture</div><div class="t" style="font-size:64px">Elle attend<br><em>devant chaque maison.</em></div><div class="p">Les sacs vont dans le coffre, pas dans vos mains.</div>`),
    plain(`<div class="n" style="margin-bottom:40px">L'itinéraire</div>
      <div class="t" style="font-size:64px;line-height:1.25">Avenue Montaigne<br><span style="font-size:40px;opacity:.6">·</span><br>Faubourg-Saint-Honoré<br><span style="font-size:40px;opacity:.6">·</span><br><em>Saint-Germain-des-Prés</em></div>
      <div class="p" style="margin-top:48px">Préparé avant votre arrivée, selon les maisons que vous aimez. Une pause déjeuner réservée au milieu.</div>`),
    plain(`${mono}<div class="t" style="font-size:84px;margin-top:60px">Dites-nous<br><em>vos maisons.</em></div>
      <div class="p" style="margin-top:36px">Le jour, l'heure, les adresses. Nous préparons le reste.</div>${contact}`),
  ],
  '3-demande-type': [
    plain(`<div class="k" style="opacity:.65">Une demande type</div>
      <div class="t" style="font-size:200px;margin-top:40px">23 h 04</div>
      <div style="width:120px;height:2px;background:#B8955C;margin:46px auto"></div>
      <div class="t" style="font-size:54px;font-style:italic;line-height:1.25">« Une table pour six,<br>demain soir. Quelque part<br>de calme, avec une belle vue. »</div>
      <div class="k" style="margin-top:70px;opacity:.6">Glissez →</div>`),
    etape(B + 'table-fin.jpg', '45% 55%', '23 h 20', 'Trois adresses<br><em>proposées.</em>', 'Avec la vue, l\'ambiance et le menu de chacune. Vous choisissez.'),
    etape(B + 'cles-debut.jpg', '50% 55%', 'Le lendemain, 10 h', 'La table<br><em>est confirmée.</em>', 'L\'heure, le nom de la réservation, l\'adresse : tout arrive dans un seul message.'),
    etape(B + 'm-chauffeur-debut.jpg', '50% 40%', '20 h 30', 'La voiture<br><em>attend en bas.</em>', 'Le chauffeur vous dépose, puis vous ramène quand vous le souhaitez.'),
    plain(`${mono}<div class="t" style="font-size:84px;margin-top:60px">Et vous,<br><em>quelle est votre demande ?</em></div>
      <div class="p" style="margin-top:36px">Écrivez-la comme elle vous vient. Une seule personne vous répond.</div>${contact}`),
  ],
};

render(POSTS, R('instagram/posts-janvier'));
