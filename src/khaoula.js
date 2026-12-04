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
//     depuisBords : true pour que l'apparition aille des bords vers le centre (fermeture)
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
    const dist = Math.hypot(px - cx, py - cy), dd = o.depuisBords ? dmax - dist : dist;   // depuisBords : l'onde va des bords vers le centre
    const k = clamp((app * dmax - dd) / (s * 1.5));                                      // 0 → 1 quand l'onde arrive
    if (k <= 0) continue;
    const r = R * easeOut(k);
    if (r < 12) continue;                                    // étoile encore trop petite : la peindre dérègle p5.brush
    boilSeed(`${cle}:${i},${j}`);
    paint(starPts(px, py, r, inner, 8, -Math.PI / 2), { ink: col, sw, br: 'inkfine' });
    // petite étoile intérieure : donne la finesse du zellige sans alourdir
    if (r * .42 >= 12) paint(starPts(px, py, r * .42, inner, 8, -Math.PI / 2 + Math.PI / 8), { ink: col, sw: sw * .7, br: 'inkfine' });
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

// ---------- Arche tunisienne (arc outrepassé, à la manière des portes de Sidi Bou Saïd) ----------
// archePts(cx, base, w, h) : contour fermé (les deux pieds posés sur la ligne y = base), pour paint() ou irisShape().
// archeChemin(...) : le même contour, ouvert (pied gauche → sommet → pied droit), pour inkLine().
function archeChemin(cx, base, w, h, n = 28) {
  const r = w / 2, ouv = .35, sy = base - (h - r), px = r * Math.cos(ouv);
  const P = [[cx - px, base], [cx - px, sy + r * Math.sin(ouv)]];
  for (let i = 1; i < n; i++) { const a = Math.PI + ouv - i / n * (Math.PI + 2 * ouv); P.push([cx + Math.cos(a) * r, sy - Math.sin(a) * r]); }
  P.push([cx + px, sy + r * Math.sin(ouv)], [cx + px, base]);
  return P;
}
const archePts = (cx, base, w, h) => archeChemin(cx, base, w, h);
// arche(cx, base, w, h, { couleur, trait, double, clous, trace, cle })
//   trace : 0..1, le contour se dessine depuis les deux pieds jusqu'au sommet
//   double : écart (px) d'un second filet intérieur ; clous : petits clous dorés le long de l'arc
function arche(cx, base, w, h, o = {}) {
  const col = o.couleur ?? KH.or, sw = o.trait ?? 1.2, k = clamp(o.trace ?? 1), cle = o.cle ?? 'arche';
  if (k <= 0) return;
  const filet = (P, s) => {
    const m = Math.floor(P.length / 2), g = P.slice(0, m + 1), d = P.slice(m).reverse();
    const coupe = Q => Q.slice(0, Math.max(2, Math.ceil(Q.length * k)));
    inkLine(coupe(g), s, col, 'ink', .5); inkLine(coupe(d), s, col, 'ink', .5);
  };
  boilSeed(cle);
  filet(archeChemin(cx, base, w, h), sw);
  if (o.double) filet(archeChemin(cx, base, w - 2 * o.double, h - o.double), sw * .6);
  if (o.clous && k >= 1) {
    const P = archeChemin(cx, base, w - (o.double || 0), h - (o.double || 0) / 2, 18).slice(2, -2);
    for (const [x, y] of P) paint(ellPts(x, y, sw * 2.2, sw * 2.2, 10), { wash: col, ink: null });
  }
}

// ---------- Porte bleue cloutée (à la manière de Sidi Bou Saïd) ----------
// porteBleue(cx, base, w, h, { cle }) : porte en arche bleue, clous en motif, heurtoir et encadrement or.
function porteBleue(cx, base, w, h, o = {}) {
  const cle = o.cle ?? 'porte', bleu = mixCol(KH.bleuNuit, KH.ivoire, .22), sw = Math.max(.8, w / 160);
  boilSeed(cle + ':porte');
  paint(archePts(cx, base, w, h), { wash: bleu, ink: KH.encre, sw });
  arche(cx, base, w + w * .14, h + w * .07, { trait: sw * .9, cle: cle + ':cadre' });
  inkLine([[cx, base - h + w * .5], [cx, base]], sw * .8, KH.encre, 'inkfine', 0);           // les deux battants
  boilSeed(cle + ':clous');
  for (let r = 0; r < 6; r++) for (let c = -1; c <= 1; c += 2) for (let k = 0; k < 2; k++) {   // clous en losanges
    const x = cx + c * w * (.15 + k * .17), y = base - h * .12 - r * h * .1 + (k ? h * .05 : 0);
    paint(ellPts(x, y, sw * 1.6, sw * 1.6, 8), { wash: KH.encre, ink: null });
  }
  paint(ellPts(cx + w * .08, base - h * .42, sw * 2.4, sw * 2.4, 10), { wash: KH.or, ink: null });   // heurtoir
}

// ---------- Carte de la Tunisie (vidéo 3) ----------
// Contour simplifié (longitude, latitude), en partant de Tabarka vers l'est, puis le long de la côte jusqu'à la Libye,
// et retour par la frontière algérienne. Une quarantaine de points : assez pour reconnaître le pays, pas plus.
const TUNISIE_LONLAT = [
  [8.6, 36.95], [9.2, 37.2], [9.87, 37.34], [10.2, 37.1], [10.35, 36.88], [10.6, 36.85], [10.95, 37.05], [11.05, 37.08],
  [11.1, 36.85], [10.6, 36.45], [10.55, 36.1], [10.65, 35.8], [11.05, 35.6], [11.15, 35.2], [10.75, 34.75], [10.35, 34.2],
  [10.05, 33.9], [10.4, 33.65], [10.9, 33.75], [11.15, 33.3], [11.55, 33.15], [11.45, 32.6], [10.85, 32.1], [10.3, 31.7],
  [10.15, 31.0], [9.55, 30.25], [9.1, 30.9], [8.6, 31.9], [8.0, 32.4], [7.55, 33.3], [7.7, 34.2], [8.25, 34.65],
  [8.4, 35.3], [8.3, 36.0], [8.45, 36.4], [8.6, 36.95],
];
// carteXY(lon, lat, o) : position à l'écran d'un lieu de la carte (o = { x, y, h } : coin haut-gauche et hauteur)
function carteXY(lon, lat, o) {
  const k = o.h / 7.3;                                        // 7,3° de latitude entre le nord et le sud
  return [o.x + (lon - 7.5) * k * .82, o.y + (37.5 - lat) * k];   // ,82 : un degré de longitude est plus court
}
// carteTunisie({ x, y, h, trace, couleur, trait, cle }) : le contour se trace d'un seul trait (trace 0 → 1)
function carteTunisie(o = {}) {
  const k = clamp(o.trace ?? 1);
  if (k <= 0) return;
  const P = TUNISIE_LONLAT.map(([lo, la]) => carteXY(lo, la, o));
  boilSeed(o.cle ?? 'carte');
  inkLine(P.slice(0, Math.max(2, Math.ceil(P.length * k))), o.trait ?? 1.6, o.couleur ?? KH.or, 'ink', .5);
}
// petits signes posés sur la carte (s = taille en px)
function signeMontagne(x, y, s, col = KH.or, sw = 1.2) {
  inkLine([[x - s, y + s * .5], [x - s * .35, y - s * .55], [x, y], [x + s * .4, y - s * .75], [x + s, y + s * .5]], sw, col, 'ink', .2);
}
function signeVague(x, y, s, col = KH.or, sw = 1.2) {
  const P = []; for (let i = 0; i <= 16; i++) { const u = i / 16; P.push([x - s + 2 * s * u, y + Math.sin(u * TAU * 1.5) * s * .25]); }
  inkLine(P, sw, col, 'ink', .5);
}
function signeDune(x, y, s, col = KH.or, sw = 1.2) {
  const P = []; for (let i = 0; i <= 14; i++) { const u = i / 14; P.push([x - s + 2 * s * u, y - Math.sin(u * Math.PI) * s * .45 * (1 - u * .35)]); }
  inkLine(P, sw, col, 'ink', .5);
}
