// objets.js : objets peints réutilisables (documents, outils d'audit), palette KHAOULA. Aucun texte : des traits et des bandes.
// Chargé après src/khaoula.js.
//   page(x, y, w, h, { rangee, cle })          une page ; rangee 0 = lignes en désordre, 1 = blocs nets (Markdown)
//   rapport(x, y, w, h, { ouvert, cle })       un épais rapport (pile + couverture) ; ouvert 0..1 replie la couverture
//   rouleaux(x, y, w, { t, cle })              deux rouleaux qui tournent (le script de conversion)
//   parchemin(x, y, w, { deroule, cle })       le fichier de contexte : roulé (0) ou déroulé (1)
//   etoileIA(x, y, r, { t, eclat, cle })       l'IA : grande étoile de zellige or (sans logo)
//   fiche(x, y, w, h, { erreur, enTrop, cle }) une fiche de constat : 4 bandes (critère, cause, conséquence, recommandation)
//   ficheVide(x, y, w, h, { allume, cle })     silhouette en pointillés (place attendue)
//   sceau(x, y, r, { cle })                    sceau de validation (or, étoile, cœur rouge)
//   loupe(x, y, r, { cle })

const ENCRE_PALE = () => mixCol(KH.encre, KH.ivoire, .55);

function page(x, y, w, h, o = {}) {
  const k = clamp(o.rangee ?? 0), cle = o.cle ?? 'page', sw = Math.max(.5, w / 260);
  boilSeed(cle);
  paint(rectPts(x - w / 2, y - h / 2, w, h, 1.5), { wash: KH.ivoire, ink: KH.encre, sw });
  const m = w * .12, x0 = x - w / 2 + m, x1 = x + w / 2 - m, top = y - h / 2 + h * .1, n = 11;
  for (let i = 0; i < n; i++) {
    const hs = hash(i * 7.3 + cle.length), hs2 = hash(i * 3.1 + 9);
    // désordre : lignes de longueurs et d'inclinaisons variées, serrées
    const dy = top + i * (h * .78) / n;
    const d0 = [x0 + hs * w * .08, dy + (hs2 - .5) * h * .03], d1 = [x1 - hs2 * w * .25, dy + (hs - .5) * h * .04];
    // ordre : un titre épais, puis deux paragraphes alignés, séparés par un blanc
    const bloc = i === 0 ? 0 : i < 6 ? 1 : 2, ny = top + (i === 0 ? 0 : (i + (bloc === 2 ? 1 : 0)) * (h * .7) / (n + 1)) + (i ? h * .04 : 0);
    const fin = i === 0 ? x0 + (x1 - x0) * .55 : (i === 5 || i === 10) ? x0 + (x1 - x0) * .6 : x1;
    const r0 = [x0, ny], r1 = [fin, ny];
    const a = [lerp(d0[0], r0[0], k), lerp(d0[1], r0[1], k)], b = [lerp(d1[0], r1[0], k), lerp(d1[1], r1[1], k)];
    inkLine([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (1 - k) * (hs - .5) * 3], b], i === 0 ? sw * (1 + 1.6 * k) : sw * .7,
      i === 0 && k > .5 ? KH.bleuNuit : ENCRE_PALE(), 'inkfine', .5);
    // repères de paragraphe (or) dans la marge, quand la page est rangée
    if (k > .6 && (i === 1 || i === 6)) paint(ellPts(x0 - m * .5, ny, sw * 2.2, sw * 2.2, 8), { wash: KH.or, ink: null });
  }
}

function rapport(x, y, w, h, o = {}) {
  const ouv = clamp(o.ouvert ?? 0), cle = o.cle ?? 'rapport', sw = Math.max(.7, w / 200);
  boilSeed(cle + ':pile');
  for (let i = 4; i >= 1; i--) paint(rectPts(x - w / 2 + i * 3, y - h / 2 + i * 4, w, h, 1), { wash: mixCol(KH.ivoire, KH.encre, .05 * i), ink: KH.encre, sw: sw * .6 });
  page(x, y, w, h, { rangee: 0, cle: cle + ':page' });
  // couverture : se replie vers la gauche (vue de dessus, 2D)
  if (ouv < 1) {
    boilSeed(cle + ':couv');
    const cw = w * (1 - ouv), cx = x - w / 2 + cw / 2;
    paint(rectPts(cx - cw / 2, y - h / 2, cw, h, 1), { wash: KH.bleuNuit, ink: KH.encre, sw });
    if (cw > w * .3) {
      paint(rectPts(cx - cw / 2 + cw * .1, y - h / 2 + h * .08, cw * .8, h * .84), { ink: KH.or, sw: sw * .8 });
      inkLine([[cx - cw * .25, y - h * .18], [cx + cw * .25, y - h * .18]], sw * 1.2, KH.or, 'ink', .5);
    }
  }
}

function rouleaux(x, y, w, o = {}) {
  const t = o.t ?? T, cle = o.cle ?? 'rouleaux', r = w * .13, sw = Math.max(.7, w / 220);
  boilSeed(cle);
  paint(rrPts(x - w / 2 - r * .6, y - r * 2.6, w + r * 1.2, r * 5.2, r * .5), { wash: mixCol(KH.bleuNuit, KH.ivoire, .15), ink: KH.encre, sw });
  [-1, 1].forEach(c => {
    const cy = y + c * r * 1.05;
    paint(rrPts(x - w / 2, cy - r, w, 2 * r, r), { wash: KH.bleuNuit, ink: KH.encre, sw });
    for (let i = 0; i < 5; i++) {                                            // rayures qui défilent : les rouleaux tournent
      const ph = frac(i / 5 + t * .9 * c), sx = x - w / 2 + r + ph * (w - 2 * r);
      inkLine([[sx, cy - r * .75], [sx + r * .2, cy], [sx, cy + r * .75]], sw * .8, KH.or, 'inkfine', .5);
    }
  });
}

function parchemin(x, y, w, o = {}) {
  const k = clamp(o.deroule ?? 0), cle = o.cle ?? 'parchemin', h = w * .9 * k + w * .12, sw = Math.max(.7, w / 160);
  boilSeed(cle);
  if (k > .05) {
    paint(rectPts(x - w / 2, y - h / 2, w, h, 1), { wash: KH.ivoire, ink: KH.encre, sw: sw * .8 });
    for (let i = 0; i < 5; i++) {
      const ly = y - h / 2 + h * (.2 + i * .15); if (ly > y + h / 2 - h * .1) break;
      inkLine([[x - w * .32, ly], [x + w * (i % 2 ? .2 : .32), ly]], sw * .6, i === 0 ? KH.or : ENCRE_PALE(), 'inkfine', .5);
    }
  }
  [-1, 1].forEach(c => paint(rrPts(x - w * .58, y + c * h / 2 - w * .07, w * 1.16, w * .14, w * .07), { wash: mixCol(KH.ivoire, KH.or, .35), ink: KH.encre, sw: sw * .8 }));
  if (k < .3) paint(rectPts(x - w * .05, y - h / 2 - w * .1, w * .1, h + w * .2), { wash: KH.or, ink: null });   // ruban noué
}

function etoileIA(x, y, r, o = {}) {
  const t = o.t ?? T, e = clamp(o.eclat ?? 0), cle = o.cle ?? 'ia', inner = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8), rot = -Math.PI / 2 + t * .15;
  glow(x, y, r * (2.2 + 1.3 * e), KH.or, .18 + .5 * e);
  boilSeed(cle);
  paint(starPts(x, y, r, inner, 8, rot), { wash: KH.bleuNuit, ink: KH.or, sw: 1.6 });
  paint(starPts(x, y, r * .62, inner, 8, rot + Math.PI / 8), { ink: KH.or, sw: 1.1 });
  paint(starPts(x, y, r * .3, inner, 8, rot), { wash: mixCol(KH.or, KH.ivoire, .3 * e), ink: KH.or, sw: .9 });
}

function fiche(x, y, w, h, o = {}) {
  const cle = o.cle ?? 'fiche', sw = Math.max(.7, w / 180);
  boilSeed(cle);
  paint(rrPts(x - w / 2, y - h / 2, w, h, w * .05, 1), { wash: KH.bleuNuit, ink: KH.encre, sw });
  paint(rrPts(x - w / 2 + w * .04, y - h / 2 + w * .04, w * .92, h - w * .08, w * .03), { ink: KH.or, sw: sw * .6 });
  inkLine([[x - w * .36, y - h * .38], [x + w * .1, y - h * .38]], sw * 1.4, KH.or, 'ink', .5);   // en-tête
  for (let i = 0; i < 4; i++) {                                                                   // les 4 bandes
    const by = y - h * .24 + i * h * .17;
    paint(rrPts(x - w * .38, by - h * .055, w * .76, h * .11, h * .03), { wash: mixCol(KH.ivoire, KH.bleuNuit, .08 + .04 * i), ink: null });
    paint(ellPts(x - w * .3, by, h * .022, h * .022, 8), { wash: KH.or, ink: null });
    inkLine([[x - w * .22, by], [x + w * (.28 - .08 * (i % 2)), by]], sw * .5, ENCRE_PALE(), 'inkfine', .4);
    // erreur : un fin contour rouge autour d'une bande (o.erreur = numéro de la bande)
    if (o.erreur === i) paint(rrPts(x - w * .41, by - h * .075, w * .82, h * .15, h * .04), { ink: KH.rouge, sw: sw * 1.1 });
  }
  // fiche entière en erreur (en trop) : contour rouge
  if (o.enTrop) paint(rrPts(x - w / 2 - w * .03, y - h / 2 - w * .03, w * 1.06, h + w * .06, w * .06), { ink: KH.rouge, sw: sw * 1.2 });
}
// silhouette de fiche en pointillés or (une place attendue, ex. le corrigé manuel) ; allume 0..1 la fait briller
function ficheVide(x, y, w, h, o = {}) {
  const cle = o.cle ?? 'ficheVide', a = clamp(o.allume ?? 0), sw = Math.max(.8, w / 150);
  if (a > 0) glow(x, y, w * 1.1, KH.or, .35 * a);
  boilSeed(cle);
  const P = rrPts(x - w / 2, y - h / 2, w, h, w * .06), Q = [];
  for (let i = 0; i < P.length; i++) { const p0 = P[i], p1 = P[(i + 1) % P.length], n = Math.max(1, Math.round(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) / 14));
    for (let k = 0; k < n; k++) Q.push([lerp(p0[0], p1[0], k / n), lerp(p0[1], p1[1], k / n)]); }
  for (let i = 0; i + 1 < Q.length; i += 2) inkLine([Q[i], Q[i + 1]], sw, a > .5 ? KH.or : mixCol(KH.or, KH.ivoire, .25), 'inkfine', 0);
}
// position d'une bande de fiche (pour y accrocher un fil)
const ficheBande = (x, y, w, h, i) => [x + w * .38, y - h * .24 + i * h * .17];

function sceau(x, y, r, o = {}) {
  const cle = o.cle ?? 'sceau', inner = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
  boilSeed(cle);
  paint(ellPts(x, y, r, r, 30, .5), { wash: KH.or, ink: mixCol(KH.or, KH.encre, .4), sw: 1.4 });
  paint(ellPts(x, y, r * .8, r * .8, 26), { ink: mixCol(KH.or, KH.encre, .35), sw: 1 });
  paint(starPts(x, y, r * .55, inner, 8, -Math.PI / 2), { ink: mixCol(KH.or, KH.encre, .45), sw: 1 });
  paint(ellPts(x, y, r * .13, r * .13, 12), { wash: KH.rouge, ink: null });
}

function loupe(x, y, r, o = {}) {
  const cle = o.cle ?? 'loupe';
  boilSeed(cle);
  paint(ribbonLine([[x + r * .7, y + r * .7], [x + r * 1.7, y + r * 1.7]], r * .22), { wash: KH.encre, ink: null });
  paint(ellPts(x, y, r, r, 30), { wash: KH.ivoire, washOp: 60, ink: KH.encre, sw: 2 });
  inkLine([[x - r * .5, y - r * .35], [x - r * .2, y - r * .62]], 1.2, KH.ivoire, 'inkfine', .5);
}
// manche de loupe : un rectangle épais le long d'un segment
function ribbonLine([[ax, ay], [bx, by]], e) {
  const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, nx = -dy / d * e / 2, ny = dx / d * e / 2;
  return [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]];
}

// ---------- Objets du parcours (v1-05) ----------
//   registres(x, y, w, { cle })          pile de registres et de dossiers (l'audit dans le secteur public)
//   medaille(x, y, r, { rot, cle })       médaille or suspendue par un ruban bleu nuit ; (x, y) = point d'attache
//   vagues(x0, x1, y, { t, cle })         la mer : lignes or ondulées
//   toits(x0, x1, base, { cle })          toits simples d'une ville d'hiver, fenêtres éclairées (aucun monument)
//   flocons(t, n, { cle })                neige, en coordonnées d'écran
function registres(x, y, w, o = {}) {
  const cle = o.cle ?? 'registres', h = w * .16, sw = Math.max(.7, w / 180);
  boilSeed(cle);
  const cols = [KH.bleuNuit, mixCol(KH.ivoire, KH.or, .25), mixCol(KH.bleuNuit, KH.ivoire, .3), KH.ivoire, KH.bleuNuit];
  cols.forEach((c, i) => {
    const dx = (hash(i * 5.1) - .5) * w * .12, ww = w * (1 - i * .05);
    paint(rrPts(x - ww / 2 + dx, y - (i + 1) * h, ww, h * .92, h * .15), { wash: c, ink: KH.encre, sw });
    inkLine([[x - ww * .3 + dx, y - (i + .55) * h], [x + ww * .1 + dx, y - (i + .55) * h]], sw * .6, KH.or, 'inkfine', .3);
  });
}
function medaille(x, y, r, o = {}) {
  const cle = o.cle ?? 'medaille', rot = o.rot ?? 0;
  push(); translate(x, y); rotate(rot);
  boilSeed(cle + ':ruban');
  paint([[-r * .55, 0], [r * .55, 0], [r * .3, r * 1.5], [-r * .3, r * 1.5]], { wash: KH.bleuNuit, ink: KH.encre, sw: 1 });
  inkLine([[-r * .12, 0], [-r * .06, r * 1.45]], 1, KH.or, 'inkfine', 0); inkLine([[r * .12, 0], [r * .06, r * 1.45]], 1, KH.or, 'inkfine', 0);
  sceau(0, r * 2.3, r, { cle: cle + ':disque' });
  pop();
}
function vagues(x0, x1, y, o = {}) {
  const t = o.t ?? T, cle = o.cle ?? 'vagues';
  for (let l = 0; l < 3; l++) {
    boilSeed(cle + l);
    const P = []; for (let x = x0; x <= x1; x += 30) P.push([x, y + l * 34 + Math.sin(x * .02 + t * 1.6 + l) * 9]);
    if (P.length > 1) inkLine(P, 1.4 - l * .3, mixCol(KH.or, KH.ivoire, l * .25), 'inkfine', .5);
  }
}
function toits(x0, x1, base, o = {}) {
  const cle = o.cle ?? 'toits', sombre = mixCol(KH.bleuNuit, KH.encre, .55);
  let x = x0, i = 0;
  while (x < x1) {
    const w = 120 + hash(i * 3.7) * 110, h = 110 + hash(i * 1.9) * 150, pente = 50 + hash(i * 7.3) * 50;
    boilSeed(cle + i);
    paint([[x, base], [x, base - h], [x + w / 2, base - h - pente], [x + w, base - h], [x + w, base]], { wash: sombre, ink: KH.encre, sw: 1 });
    paint([[x - 4, base - h + 2], [x + w / 2, base - h - pente], [x + w + 4, base - h + 2], [x + w / 2, base - h - pente + 14]], { wash: KH.ivoire, ink: null });   // neige sur le toit
    for (let k = 0; k < 2; k++) if (hash(i * 11 + k) > .35) {
      const fx = x + w * (.25 + k * .35), fy = base - h * .55;
      paint(rectPts(fx, fy, w * .14, w * .16), { wash: mixCol(KH.or, KH.ivoire, .3), ink: null });
    }
    x += w + 10; i++;
  }
}
function flocons(t, n, o = {}) {
  const a = clamp(o.alpha ?? 1); if (a <= 0) return;
  boilSeed(o.cle ?? 'flocons');
  for (let i = 0; i < n; i++) {
    const x = hash(i * 1.3) * W + Math.sin(t * .8 + i) * 20, y = frac(hash(i * 2.9) + t * (.05 + hash(i) * .05)) * (H + 40) - 20;
    const r = 3 + hash(i * 4.4) * 4;
    paint(ellPts(x, y, r * a, r * a, 8), { wash: KH.ivoire, ink: null });
  }
}

// ---------- Objets des données (v1-04, v1-06) ----------
//   tableauDeBord(cx, base, w, h, { barres, grille, courbe, rouge, t, cle })
//       un cadre en arche avec trois graphiques muets ; barres, grille, courbe : 0..1 (construction) ; rouge : 0..1 (la case la plus grave)
//       renvoie { caseRouge: [x, y], barreRouge: [x, y] } pour y accrocher un fil
//   brosse(x, y, s, { angle, cle })  une brosse qui balaie
const DB_ROUGE = { ligne: 4, col: 7 };                       // la case rouge (mois × heure) et sa barre
function tableauDeBord(cx, base, w, h, o = {}) {
  const cle = o.cle ?? 'db', kb = clamp(o.barres ?? 1), kg = clamp(o.grille ?? 1), kc = clamp(o.courbe ?? 1), kr = clamp(o.rouge ?? 0), t = o.t ?? T;
  boilSeed(cle + ':fond');
  paint(archePts(cx, base, w, h), { wash: mixCol(KH.ivoire, KH.bleuNuit, .04), ink: null });
  arche(cx, base, w, h, { trait: Math.max(.8, w / 600), double: w * .015, cle: cle + ':cadre' });
  const x0 = cx - w * .4, x1 = cx + w * .4, top = base - h + w * .45, bas = base - h * .08;
  // la courbe (par année), en haut
  if (kc > 0) {
    const P = []; for (let i = 0; i <= 6; i++) P.push([lerp(x0, x1, i / 6), top + h * .05 + (hash(i * 2.3) - .5) * h * .06]);
    const n = Math.max(2, Math.ceil(P.length * kc)); boilSeed(cle + ':courbe'); inkLine(P.slice(0, n), Math.max(.8, w / 400), KH.or, 'ink', .5);
    P.slice(0, n).forEach(([x, y]) => paint(ellPts(x, y, w * .006, w * .006, 8), { wash: KH.bleuNuit, ink: null }));
  }
  // les barres (par heure), en bas à gauche
  const nb = 12, bx0 = x0, bx1 = cx - w * .04, bw = (bx1 - bx0) / nb * .7, haut = h * .3;
  let barreRouge = null;
  for (let i = 0; i < nb; i++) {
    const v = .25 + .75 * Math.pow(Math.sin((i + 1) / (nb + 1) * Math.PI * 1.15), 2) * (.7 + .3 * hash(i * 3.3));
    const q = easeOut(clamp(kb * nb - i)); if (q <= 0) continue;
    const bxx = lerp(bx0, bx1, i / nb), bh = haut * v * q;
    boilSeed(cle + ':b' + i);
    paint(rectPts(bxx, bas - bh, bw, bh), { wash: i === DB_ROUGE.col && kr > 0 ? mixCol(KH.bleuNuit, KH.rouge, .5 * kr) : KH.bleuNuit, ink: null });
    if (i === DB_ROUGE.col) barreRouge = [bxx + bw / 2, bas - bh];
  }
  // la grille (mois × heure), en bas à droite
  const gx0 = cx + w * .04, gx1 = x1, gy0 = bas - haut, rows = 6, cols = 10, cw = (gx1 - gx0) / cols, ch = haut / rows;
  let caseRouge = null;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const idx = r * cols + c, q = clamp(kg * rows * cols - idx); if (q <= 0) continue;
    const v = hash(idx * 1.7 + 4), estRouge = r === DB_ROUGE.ligne && c === DB_ROUGE.col;
    const col = estRouge && kr > 0 ? mixCol(KH.bleuNuit, KH.rouge, kr) : mixCol(KH.ivoire, KH.bleuNuit, .15 + .7 * v);
    const x = gx0 + c * cw, y = gy0 + r * ch;
    boilSeed(cle + ':g' + idx);
    paint(rectPts(x + cw * .08, y + ch * .08, cw * .84 * q, ch * .84), { wash: col, ink: null });
    if (estRouge) caseRouge = [x + cw / 2, y + ch / 2];
  }
  if (kr > 0 && caseRouge) glow(caseRouge[0], caseRouge[1], cw * 2.5, KH.rouge, .2 * kr * (.7 + .3 * Math.sin(t * 5)));
  return { caseRouge, barreRouge };
}
function brosse(x, y, s, o = {}) {
  const cle = o.cle ?? 'brosse', a = o.angle ?? 0;
  push(); translate(x, y); rotate(a);
  boilSeed(cle);
  paint(rrPts(-s * .12, -s * 1.2, s * .24, s * .9, s * .1), { wash: mixCol(KH.or, KH.encre, .25), ink: KH.encre, sw: 1 });   // manche
  paint(rrPts(-s * .45, -s * .32, s * .9, s * .26, s * .06), { wash: KH.bleuNuit, ink: KH.encre, sw: 1 });                 // tête
  for (let i = 0; i < 7; i++) { const bx = -s * .38 + i * s * .127; inkLine([[bx, -s * .06], [bx + Math.sin(i) * s * .03, s * .12]], 1, KH.encre, 'inkfine', 0); }
  pop();
}

// ---------- Paysages de la vidéo 3 ----------
const OLIVE = '#5F6B3A';   // exception validée (storyboard v3-02) : vert olive sourd, seulement dans le clip du nord

// crete(base, amp, graine, dx, col) : une ligne de montagnes en lavis, fermée vers le bas de l'écran
//   base : hauteur moyenne (y) ; amp : hauteur des sommets ; dx : décalage horizontal (parallaxe)
function crete(base, amp, graine, dx, col, o = {}) {
  const P = [];
  for (let x = -120; x <= W + 120; x += 40) {
    const u = (x + dx) * .0022 + graine * 7.1;
    P.push([x, base - amp * (.55 * Math.sin(u * 2.1) + .3 * Math.sin(u * 4.7 + 1.3) + .15 * Math.sin(u * 9.3 + 2.1) + .45)]);
  }
  boilSeed((o.cle ?? 'crete') + graine);
  paint([...P, [W + 120, H + 300], [-120, H + 300]], { wash: col, ink: o.ink ?? null, sw: o.sw ?? 1 });
}

// chenLiege(x, base, h, k, o) : chêne-liège au pinceau ; k = 0..1 pousse (tronc d'abord, puis feuillage)
//   tronc or (l'écorce récoltée), feuillage en masses (o.feuille, vert olive par défaut)
function chenLiege(x, base, h, k, o = {}) {
  if (k <= 0) return;
  const cle = o.cle ?? 'chene', kt = clamp(k / .5), kf = clamp((k - .45) / .55), tronc = o.tronc ?? KH.or;
  boilSeed(cle + ':tronc');
  const T = [[x, base], [x - h * .03, base - h * .25], [x + h * .02, base - h * .45], [x - h * .02, base - h * .58]];
  inkLine(T.slice(0, Math.max(2, Math.ceil(T.length * kt))), h * .032, tronc, 'ink', .5);
  if (kt >= 1) {   // trois branches
    inkLine([[x, base - h * .45], [x - h * .2, base - h * .62]], h * .022, tronc, 'ink', .4);
    inkLine([[x, base - h * .5], [x + h * .22, base - h * .66]], h * .022, tronc, 'ink', .4);
  }
  if (kf > 0) {
    const f = o.feuille ?? mixCol(OLIVE, KH.bleuNuit, .2), vent = o.vent ?? 0;
    [[-.2, -.7, .26], [.22, -.72, .26], [0, -.85, .3], [-.05, -.68, .22]].forEach(([dx, dy, r], i) => {
      boilSeed(cle + ':f' + i);
      const rr = h * r * easeOut(kf);
      paint(ellPts(x + h * dx + vent * (i % 2 ? 1 : -1), base + h * dy, rr, rr * .62, 18, .25),
        { wash: f, ink: mixCol(f, KH.encre, .4), sw: .6 });
    });
  }
}

// oiseau(x, y, s, phase, o) : silhouette simple à l'encre qui bat des ailes (phase en radians)
function oiseau(x, y, s, phase, o = {}) {
  const f = Math.sin(phase), col = o.couleur ?? KH.encre;
  boilSeed(o.cle ?? 'oiseau');
  inkLine([[x - s, y - s * .45 * f], [x - s * .45, y - s * .1 * f - s * .05], [x, y + s * .08]], o.trait ?? 2.2, col, 'ink', .6);
  inkLine([[x, y + s * .08], [x + s * .45, y - s * .1 * f - s * .05], [x + s, y - s * .45 * f]], o.trait ?? 2.2, col, 'ink', .6);
}

// fort(x, base, s) : petite forteresse sur un rocher au bord de la mer (Tabarka). s = largeur du fort
function fort(x, base, s, o = {}) {
  const cle = o.cle ?? 'fort', roc = mixCol(KH.bleuNuit, KH.encre, .3), mur = mixCol(KH.or, KH.ivoire, .55);
  boilSeed(cle + ':roc');
  paint([[x - s * .9, base], [x - s * .6, base - s * .35], [x - s * .2, base - s * .5], [x + s * .35, base - s * .45], [x + s * .8, base - s * .2], [x + s, base]],
    { wash: roc, ink: KH.encre, sw: 1 });
  const top = base - s * .5, h = s * .42, P = [[x - s * .45, top + 4], [x - s * .45, top - h]];
  for (let i = 0; i < 7; i++) {                                   // créneaux
    const cx = x - s * .45 + i * s * .9 / 7, w = s * .9 / 7;
    P.push([cx, top - h - (i % 2 ? 0 : s * .06)], [cx + w, top - h - (i % 2 ? 0 : s * .06)]);
  }
  P.push([x + s * .45, top - h], [x + s * .45, top + 4]);
  boilSeed(cle + ':mur');
  paint(P, { wash: mur, ink: KH.encre, sw: 1 });
  boilSeed(cle + ':tour');
  paint(rectPts(x + s * .12, top - h - s * .32, s * .22, s * .34), { wash: mur, ink: KH.encre, sw: 1 });
}

// villageBlanc(x, base, w) : maisons cubiques blanches à flanc de colline (Sidi Bou Saïd)
function villageBlanc(x, base, w, o = {}) {
  const cle = o.cle ?? 'village';
  boilSeed(cle + ':colline');
  paint([[x - w * .6, base + 40], [x - w * .3, base - w * .18], [x + w * .2, base - w * .26], [x + w * .65, base + 40]],
    { wash: mixCol(KH.or, KH.ivoire, .4), ink: null });
  for (let i = 0; i < 9; i++) {
    const u = hash(i * 3.1), mw = w * (.1 + hash(i * 5.3) * .06), mh = mw * (.7 + hash(i * 2.2) * .5);
    const mx = x - w * .45 + i * w * .1, my = base - Math.sin((i + .5) / 9 * Math.PI) * w * .2 + u * 20;
    boilSeed(cle + i);
    paint(rectPts(mx, my - mh, mw, mh), { wash: KH.ivoire, ink: mixCol(KH.encre, KH.ivoire, .4), sw: .8 });
    if (hash(i * 7.7) > .45) paint(rectPts(mx + mw * .35, my - mh * .55, mw * .28, mh * .35), { wash: mixCol(KH.bleuNuit, KH.ivoire, .22), ink: null });
  }
}

// palmier(x, base, h, k, o) : palmier au pinceau ; k = 0..1 pousse ; o.vent fait bouger les palmes
function palmier(x, base, h, k = 1, o = {}) {
  if (k <= 0) return;
  const cle = o.cle ?? 'palmier', col = o.couleur ?? KH.bleuNuit, kt = clamp(k / .55), kp = clamp((k - .5) / .5);
  const courbe = o.courbe ?? .12, T = [];
  for (let i = 0; i <= 8; i++) { const u = i / 8; T.push([x + Math.sin(u * 1.6) * h * courbe, base - u * h]); }
  boilSeed(cle + ':tronc');
  inkLine(T.slice(0, Math.max(2, Math.ceil(T.length * kt))), h * .022, o.tronc ?? mixCol(KH.or, KH.encre, .35), 'ink', .5);
  if (kp <= 0) return;
  const [tx, ty] = T[8], vent = o.vent ?? 0;
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * .42 + vent * .05, L = h * .42 * easeOut(kp);
    const P = []; for (let j = 0; j <= 6; j++) { const u = j / 6; P.push([tx + Math.cos(a) * L * u, ty + Math.sin(a) * L * u + u * u * L * .45]); }
    boilSeed(cle + ':p' + i);
    inkLine(P, h * .016, col, 'ink', .6);
  }
}

// flamant(x, y, s, vol, battement, o) : flamant rose (rose = nuance rouge et ivoire de la palette)
//   vol = 0 (debout dans l'eau) → 1 (en vol, cou tendu) ; battement : phase des ailes
const ROSE = () => mixCol(KH.rouge, KH.ivoire, .6);
function flamant(x, y, s, vol = 0, battement = 0, o = {}) {
  const rose = ROSE(), cle = o.cle ?? 'flamant', v = clamp(vol);
  boilSeed(cle + ':corps');
  paint(ellPts(x, y, s * .5, s * .26, 14, .2, -.15 * v), { wash: rose, ink: mixCol(rose, KH.encre, .5), sw: .6 });
  // cou : en S quand il est debout, tendu vers l'avant en vol
  const cou = [[x + s * .35, y - s * .1], [lerp(x + s * .55, x + s * .9, v), lerp(y - s * .6, y - s * .25, v)],
    [lerp(x + s * .3, x + s * 1.3, v), lerp(y - s * 1.0, y - s * .35, v)], [lerp(x + s * .5, x + s * 1.55, v), lerp(y - s * 1.15, y - s * .38, v)]];
  inkLine(cou, s * .06, rose, 'ink', .6);
  // tête bien visible et bec noir recourbé vers le bas, tourné vers l'avant (le sens du vol se lit tout de suite)
  const [hx, hy] = cou[3];
  paint(ellPts(hx, hy, s * .11, s * .09, 10), { wash: rose, ink: null });
  inkLine([[hx + s * .08, hy - s * .02], [hx + s * .24, hy + s * .03], [hx + s * .27, hy + s * .12]], s * .06, KH.encre, 'ink', .4);
  // pattes : verticales debout ; en vol, courtes et fines, traînant derrière
  const pied = [lerp(x, x - s * .9, v), lerp(y + s * 1.1, y + s * .12, v)];
  inkLine([[x - s * .05, y + s * .15], pied], s * lerp(.035, .02, v), mixCol(rose, KH.encre, .3), 'inkfine', 0);
  if (v > .3) {                                               // ailes, bord noir comme les vrais flamants
    const f = Math.sin(battement);
    inkLine([[x - s * .2, y - s * .05], [x - s * .1, y - s * .7 * f - s * .1], [x + s * .2, y - s * 1.0 * f]], s * .07, rose, 'ink', .6);
    inkLine([[x + s * .05, y - s * .85 * f - s * .05], [x + s * .2, y - s * 1.0 * f]], s * .08, KH.encre, 'ink', .4);
  }
}

// ---------- Monuments (vidéo 3, clip de l'histoire) : traits seulement, k = 0..1 se dessinent ----------
// portCarthage(cx, cy, r, k, t) : le port rond de Carthage vu du ciel, son île centrale et un navire qui entre
function portCarthage(cx, cy, r, k, t, o = {}) {
  if (k <= 0) return;
  const col = o.couleur ?? KH.bleuNuit, cle = o.cle ?? 'carthage';
  const eau = KH.nuance('bleuNuit', 'ivoire', .55);
  push(); noStroke(); fill(eau); circle(cx, cy, 2 * r * easeOut(clamp(k * 2))); pop();
  boilSeed(cle + ':bord');
  const N = 40, P = []; for (let i = 0; i <= N * clamp(k * 1.5); i++) { const a = i / N * TAU - Math.PI / 2; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  if (P.length > 1) inkLine(P, 2, col, 'ink', .5);
  if (k > .5) {                                                   // l'île et ses loges de navires
    const ki = clamp((k - .5) * 3);
    push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .4)); circle(cx, cy, r * .55 * ki); pop();
    boilSeed(cle + ':ile');
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; inkLine([[cx + Math.cos(a) * r * .28 * ki, cy + Math.sin(a) * r * .28 * ki], [cx + Math.cos(a) * r * .4 * ki, cy + Math.sin(a) * r * .4 * ki]], 1, col, 'inkfine', 0); }
    // le chenal d'entrée, en bas
    inkLine([[cx - r * .12, cy + r], [cx - r * .12, cy + r * 1.35]], 1.6, col, 'ink', 0);
    inkLine([[cx + r * .12, cy + r], [cx + r * .12, cy + r * 1.35]], 1.6, col, 'ink', 0);
  }
  if (k > .7) {                                                   // le navire entre par le chenal
    const q = clamp((k - .7) / .3), by = lerp(cy + r * 1.3, cy + r * .6, easeOut(q));
    boilSeed(cle + ':navire');
    paint([[cx - 16, by], [cx + 16, by], [cx + 10, by + 10], [cx - 10, by + 10]], { wash: KH.or, ink: col, sw: 1 });
    paint([[cx, by - 2], [cx, by - 34], [cx + 18, by - 6]], { wash: KH.ivoire, ink: col, sw: 1 });
  }
}

// amphitheatre(cx, base, w, k) : l'amphithéâtre d'El Jem, trois étages d'arcades (vue de face, légèrement d'en haut)
function amphitheatre(cx, base, w, k, o = {}) {
  if (k <= 0) return;
  const col = o.couleur ?? KH.bleuNuit, cle = o.cle ?? 'eljem', h = w * .55, etage = h / 3;
  boilSeed(cle + ':contour');
  const haut = []; for (let i = 0; i <= 30; i++) { const u = i / 30, a = Math.PI + u * Math.PI; haut.push([cx + Math.cos(a) * w / 2, base - h - Math.sin(a) * w * .12]); }
  inkLine([[cx - w / 2, base], [cx - w / 2, base - h]], 2, col, 'ink', 0);
  inkLine([[cx + w / 2, base], [cx + w / 2, base - h]], 2, col, 'ink', 0);
  inkLine(haut, 2, col, 'ink', .5);
  for (let e = 0; e < 3; e++) {                                   // un étage après l'autre, de bas en haut
    const ke = clamp(k * 3 - e); if (ke <= 0) break;
    const y0 = base - e * etage, n = 9, aw = w / n;
    boilSeed(cle + ':e' + e);
    inkLine([[cx - w / 2, y0 - etage], [cx + w / 2, y0 - etage]], 1.4, col, 'ink', 0);
    for (let i = 0; i < Math.ceil(n * ke); i++) {
      const ax = cx - w / 2 + aw * (i + .5);
      inkLine(archeChemin(ax, y0, aw * .62, etage * .78, 10), 1.1, col, 'inkfine', .5);
    }
  }
}

// minaret(cx, base, h, k) : le minaret carré de la Grande Mosquée de Kairouan (trois niveaux) et sa cour à arcades
function minaret(cx, base, h, k, o = {}) {
  if (k <= 0) return;
  const col = o.couleur ?? KH.bleuNuit, cle = o.cle ?? 'kairouan';
  const niveaux = [[h * .26, h * .52], [h * .2, h * .24], [h * .14, h * .14]];   // largeur, hauteur de chaque niveau
  let y = base;
  niveaux.forEach(([w, nh], i) => {
    const kn = clamp(k * 3.2 - i); if (kn <= 0) return;
    boilSeed(cle + i);
    paint(rectPts(cx - w / 2, y - nh * easeOut(kn), w, nh * easeOut(kn)), { wash: mixCol(KH.or, KH.ivoire, .45), ink: col, sw: 1.4 });
    if (kn >= 1) inkLine(archeChemin(cx, y - nh * .25, w * .3, nh * .45, 10), 1, col, 'inkfine', .5);   // fenêtre en arc
    y -= nh;
  });
  if (k > .9) { boilSeed(cle + ':dome'); paint(ellPts(cx, y, h * .06, h * .06, 12, .2), { wash: KH.or, ink: col, sw: 1 }); }
  // la cour : une rangée d'arcades basses de part et d'autre
  const kc = clamp(k * 2);
  boilSeed(cle + ':cour');
  for (let s = -1; s <= 1; s += 2) for (let i = 0; i < Math.ceil(4 * kc); i++) {
    const ax = cx + s * (h * .17 + i * h * .055);
    inkLine(archeChemin(ax, base, h * .045, h * .09, 8), 1, col, 'inkfine', .5);
  }
  inkLine([[cx - h * .4, base], [cx + h * .4, base]], 1.4, col, 'ink', 0);
}

// ---------- À table (vidéo 3, clip 6) ----------
const PEAU = () => mixCol(KH.or, KH.ivoire, .45);
// platCouscous(cx, cy, r, k, t) : grand plat en terre vu du dessus ; k = 0..1 remplissage (grains, puis légumes)
function platCouscous(cx, cy, r, k, t, o = {}) {
  const cle = o.cle ?? 'plat', terre = mixCol(KH.or, KH.encre, .2);
  push(); noStroke(); fill(terre); circle(cx, cy, 2 * r); fill(mixCol(KH.ivoire, KH.or, .2)); circle(cx, cy, 2 * r * .84); pop();
  boilSeed(cle + ':bord');
  const B = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU; B.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
  inkLine(B, 2.2, KH.encre, 'ink', .5);
  for (let i = 0; i < 24; i++) {                                   // motif de poterie de Nabeul : petits losanges bleus
    const a = i / 24 * TAU, rx = cx + Math.cos(a) * r * .92, ry = cy + Math.sin(a) * r * .92, s = r * .035;
    push(); noStroke(); fill(KH.bleuNuit); quad(rx, ry - s, rx + s, ry, rx, ry + s, rx - s, ry); pop();
  }
  if (k <= 0) return;
  const kg = clamp(k * 1.6), rg = r * .72 * easeOut(kg);
  push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .35)); circle(cx, cy, 2 * rg); pop();   // dôme de semoule
  push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .1));
  for (let i = 0; i < 260 * kg; i++) {                             // grains
    const a = hash(i * 1.7) * TAU, d = Math.sqrt(hash(i * 3.1)) * rg;
    circle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 3 + hash(i) * 2);
  }
  pop();
  const kl = clamp((k - .55) / .45);
  if (kl > 0) {                                                    // légumes : carottes, pois chiches, viande au centre
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU + .3, q = clamp(kl * 6 - i); if (q <= 0) continue;
      const lx = cx + Math.cos(a) * r * .4, ly = cy + Math.sin(a) * r * .4;
      boilSeed(cle + ':carotte' + i);
      paint(ellPts(lx, ly, r * .14 * q, r * .045 * q, 12, .2, a + Math.PI / 2), { wash: mixCol(KH.rouge, KH.or, .6), ink: mixCol(KH.encre, KH.or, .3), sw: .8 });
    }
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.or, .3));
    for (let i = 0; i < 14 * kl; i++) { const a = hash(i * 9.1) * TAU, d = r * (.2 + hash(i * 4.4) * .45); circle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * .055); }
    pop();
    boilSeed(cle + ':viande');
    paint(ellPts(cx, cy, r * .16 * kl, r * .13 * kl, 14, .3), { wash: mixCol(KH.encre, KH.or, .45), ink: KH.encre, sw: .8 });
  }
}

// vapeur(cx, cy, w, h, t, a) : volutes de vapeur qui montent (lignes ivoire)
function vapeur(cx, cy, w, h, t, a = 1, o = {}) {
  if (a <= 0) return;
  for (let i = 0; i < 4; i++) {
    const P = [], x0 = cx - w / 2 + (i + .5) * w / 4;
    for (let j = 0; j <= 10; j++) { const u = j / 10; P.push([x0 + Math.sin(u * 5 + t * 2 + i) * w * .06, cy - u * h * a]); }
    boilSeed((o.cle ?? 'vapeur') + i);
    inkLine(P, 2, mixCol(KH.or, KH.ivoire, .55), 'inkfine', .6);
  }
}

// main(x, y, ang, s, o) : main simple vue du dessus, doigts vers la direction ang
function main(x, y, ang, s, o = {}) {
  const peau = o.peau ?? PEAU(), ink = mixCol(peau, KH.encre, .5), cle = o.cle ?? 'main';
  push(); translate(x, y); rotate(ang);
  boilSeed(cle + ':bras');
  paint([[-s * 1.8, -s * .34], [-s * .35, -s * .4], [-s * .35, s * .4], [-s * 1.8, s * .34]], { wash: o.manche ?? mixCol(KH.bleuNuit, KH.ivoire, .25), ink: null });
  boilSeed(cle + ':paume');
  paint(ellPts(0, 0, s * .6, s * .52, 16, .2), { wash: peau, ink, sw: .8 });
  for (let i = 0; i < 4; i++) {                                   // doigts : petites ellipses allongées
    const fy = -s * .33 + i * s * .22, L = s * (.42 - Math.abs(i - 1.5) * .06);
    paint(ellPts(s * .5 + L * .5, fy, L * .55, s * .1, 10, .1), { wash: peau, ink, sw: .7 });
  }
  paint(ellPts(s * .25, -s * .55, s * .26, s * .1, 10, .1, -.7), { wash: peau, ink, sw: .7 });   // pouce
  pop();
}

// piment(x, y, l, ang, o) : un piment rouge effilé avec sa queue
function piment(x, y, l, ang, o = {}) {
  push(); translate(x, y); rotate(ang);
  const P = [[0, 0], [l * .2, -l * .14], [l * .65, -l * .09], [l, 0], [l * .65, l * .1], [l * .2, l * .15]];
  boilSeed(o.cle ?? 'piment');
  paint(P, { wash: o.couleur ?? KH.rouge, ink: mixCol(KH.rouge, KH.encre, .5), sw: .8 });
  inkLine([[0, 0], [-l * .18, -l * .06]], l * .06, mixCol(KH.or, KH.encre, .4), 'ink', .3);
  pop();
}
// guirlandePiments(x, y0, y1, t, n) : piments pendus à une ficelle, qui se balancent
function guirlandePiments(x, y0, y1, t, n = 12, o = {}) {
  const sw = Math.sin(t * 1.4 + (o.phase ?? 0)) * .05;
  const pos = u => [x + Math.sin(u * Math.PI) * 0 + (u * (y1 - y0)) * sw, lerp(y0, y1, u)];
  boilSeed((o.cle ?? 'guirlande') + ':fil');
  const F = []; for (let i = 0; i <= 10; i++) F.push(pos(i / 10));
  inkLine(F, 1.4, mixCol(KH.or, KH.encre, .4), 'inkfine', .2);
  for (let i = 0; i < n; i++) {
    const u = (i + .5) / n, [px, py] = pos(u), cote = i % 2 ? 1 : -1;
    if (o.ombre) { push(); noStroke(); const c = color(KH.bleuNuit); c.setAlpha(40); fill(c); ellipse(px + 40 + cote * 40, py + 30, 110, 26); pop(); }
    piment(px, py, 120, Math.PI / 2 + cote * .6 + sw * 3, { cle: (o.cle ?? 'g') + i });
  }
}
// potHarissa(x, y, s, o) : petit pot en terre, harissa rouge à l'intérieur, filet d'huile d'olive or
function potHarissa(x, y, s, o = {}) {
  const cle = o.cle ?? 'pot', terre = mixCol(KH.or, KH.encre, .2);
  boilSeed(cle + ':corps');
  paint([[x - s, y - s * .6], [x + s, y - s * .6], [x + s * .85, y + s * .5], [x - s * .85, y + s * .5]], { wash: terre, ink: KH.encre, sw: 1 });
  boilSeed(cle + ':haut');
  paint(ellPts(x, y - s * .6, s, s * .3, 18), { wash: KH.rouge, ink: KH.encre, sw: 1 });
  boilSeed(cle + ':huile');
  paint(ellPts(x + s * .2, y - s * .62, s * .35, s * .09, 12, .3), { wash: KH.or, ink: null });
}
