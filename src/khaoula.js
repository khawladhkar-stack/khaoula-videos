// khaoula.js : identité visuelle KHAOULA, partagée par les trois vidéos.
//   - KH : les quatre couleurs de la palette (et l'encre des contours). N'en sors pas.
//   - Les nuances s'obtiennent seulement avec mixCol() entre ces couleurs (voir KH.nuance()).
//   - Motifs peints au pinceau : zellige() pour l'instant ; arche(), jasmin()… viendront ici aussi.
// Chargé juste après src/core.js dans studio.html.

const KH = {
  bleuNuit: '#0B2D5B',   // 55 % : fonds principaux, masses sombres
  ivoire:   '#F8F4E9',   // 30 % : papier, fonds clairs, lumière
  or:       '#C9A46D',   // 12 % : accents, filets, ornements, glow()
  rouge:    '#D62828',   //  3 % : petites touches seulement (un point, le cœur d'une étoile)
  encre:    '#071D3B',   // contours : bleu nuit foncé, jamais de noir pur
  // nuance entre deux couleurs de la palette (k = 0 → a, k = 1 → b)
  nuance: (a, b, k) => mixCol(KH[a] || a, KH[b] || b, k),
};
PAL.paper = KH.ivoire;
PAL.ink = KH.encre;

// ---------- Zellige « étoile et croix » ----------
// Pavage d'étoiles à 8 branches posées sur une grille ; l'espace entre quatre étoiles forme la croix.
// Lignes fines seulement (aucun remplissage aquarelle : rendu plus rapide sur ce portable).
//   zellige(x, y, w, h, { pas, trait, couleur, fond, coeur, cle, apparition })
//     x, y, w, h  : la zone à couvrir (les étoiles coupées au bord sont dessinées quand même)
//     pas         : distance entre deux étoiles, en px (défaut 160)
//     trait       : épaisseur du trait (défaut .7)
//     couleur     : couleur des lignes (défaut KH.or)
//     fond        : couleur de fond en aplat (wash), ou null pour ne pas peindre de fond
//     coeur       : nombre d'étoiles (0, 1, 2…) qui reçoivent un petit point rouge au centre
//     cle         : clé de boilSeed, si plusieurs zelliges dans la même image
//     apparition  : 0..1, les étoiles se dessinent du centre vers les bords (pour une entrée douce)
function zellige(x, y, w, h, o = {}) {
  const s = o.pas ?? 160, sw = o.trait ?? .7, col = o.couleur ?? KH.or, cle = o.cle ?? 'zellige';
  const app = o.apparition ?? 1;
  boilSeed(cle + ':fond');
  if (o.fond) paint(rectPts(x, y, w, h), { wash: o.fond, ink: null });
  const R = s / 2;                                          // les pointes sur les axes touchent la voisine
  const inner = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);   // étoile {8/2} : deux carrés superposés
  const cx = x + w / 2, cy = y + h / 2, dmax = Math.hypot(w, h) / 2 + s;
  const i0 = Math.floor((x - cx) / s) - 1, i1 = Math.ceil((x + w - cx) / s) + 1;
  const j0 = Math.floor((y - cy) / s) - 1, j1 = Math.ceil((y + h - cy) / s) + 1;
  const etoiles = [];
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const px = cx + i * s, py = cy + j * s;
    if (px < x - R || px > x + w + R || py < y - R || py > y + h + R) continue;
    etoiles.push([px, py, i, j]);
  }
  for (const [px, py, i, j] of etoiles) {
    const k = clamp((app * dmax - Math.hypot(px - cx, py - cy)) / (s * 1.5));   // 0 → 1 quand l'onde arrive
    if (k <= 0) continue;
    const r = R * easeOut(k);
    boilSeed(`${cle}:${i},${j}`);
    paint(starPts(px, py, r, inner, 8, -Math.PI / 2), { ink: col, sw, br: 'inkfine' });
    // petite étoile intérieure : donne la finesse du zellige sans alourdir
    paint(starPts(px, py, r * .42, inner, 8, -Math.PI / 2 + Math.PI / 8), { ink: col, sw: sw * .7, br: 'inkfine' });
  }
  // les cœurs rouges : quelques étoiles choisies de façon stable (hash), jamais beaucoup
  const n = o.coeur ?? 0;
  if (n > 0) {
    const tri = etoiles.filter(([px, py]) => px > x + s && px < x + w - s && py > y + s && py < y + h - s)
      .sort((a, b) => hash(a[2] * 31 + a[3] * 7) - hash(b[2] * 31 + b[3] * 7));
    tri.slice(0, n).forEach(([px, py, i, j]) => {
      boilSeed(`${cle}:coeur${i},${j}`);
      paint(ellPts(px, py, s * .045, s * .045, 14, .5), { wash: KH.rouge, ink: null });
    });
  }
}

// ---------- Jasmin ----------
// Petite fleur blanche à cinq pétales (ivoire), cœur or. r = rayon de la fleur, rot = rotation.
function jasmin(x, y, r, o = {}) {
  const rot = o.rot ?? 0, col = o.couleur ?? KH.ivoire, sw = o.trait ?? Math.max(.3, r * .04);
  for (let i = 0; i < 5; i++) {
    const a = rot + i * TAU / 5 - Math.PI / 2;
    paint(ellPts(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .5, r * .3, 12, 0, a),
      { wash: col, ink: o.encre ?? mixCol(KH.encre, col, .4), sw });
  }
  paint(ellPts(x, y, r * .2, r * .2, 10), { wash: KH.or, ink: null });
}
