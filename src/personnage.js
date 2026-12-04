// personnage.js : la narratrice des vidéos 1 et 3 (femme tunisienne voilée, fictive, peinte au pinceau).
//   narratrice(x, y, u, options)
//     (x, y) : milieu du bas du buste ; u : unité de taille (le buste fait environ 24u de haut, 24u de large)
//     options :
//       vue      : 'face' ou 'trois-quarts'
//       flip     : true pour regarder vers la gauche (en trois-quarts)
//       expr     : 'accueillante', 'attentive', 'souriante', 'fiere' (voir EXPR_NARR)
//       bouche   : 0..1, ouverture de la bouche (pour la parole, voir boucheVoix())
//       t        : temps, pour la respiration et les clignements
//       regard   : -1..1, direction des yeux (gauche/droite)
//       cle      : clé de boilSeed, si plusieurs narratrices dans l'image
// Chargé après src/khaoula.js (utilise KH, jasmin()).

const EXPR_NARR = {
  // sourire 0..1 ; ouvert : bouche entrouverte au repos ; sourcils : hauteur ; pente : + = bout intérieur levé,
  // - = bout intérieur baissé ; yeux : ouverture ; heureux : yeux en arcs ; tete : inclinaison ; menton : relevé (u)
  accueillante: { sourire: .75, ouvert: .18, sourcils: .3,  pente: .15,  yeux: 1,    tete: .06,  joues: 1.2 },
  attentive:    { sourire: .2,  ouvert: 0,   sourcils: 1,   pente: .55,  yeux: 1.3,  tete: .12,  joues: .6, regard: .6 },
  souriante:    { sourire: 1,   ouvert: .5,  sourcils: .45, pente: .2,   yeux: 1, heureux: true, tete: -.05, joues: 1.8 },
  fiere:        { sourire: .5,  ouvert: 0,   sourcils: -.1, pente: -.5,  yeux: .55,  tete: -.09, joues: .9, menton: .35 },
};

// Ouverture de la bouche à partir d'une liste de volumes (un nombre 0..1 par image, à 24 i/s), lissée.
function boucheVoix(t, volumes, fps = 24) {
  if (!volumes || !volumes.length) return 0;
  const i = t * fps, a = volumes[clamp(Math.floor(i), 0, volumes.length - 1)], b = volumes[clamp(Math.ceil(i), 0, volumes.length - 1)];
  return clamp(lerp(a, b, frac(i)) * 1.4);
}

function narratrice(x, y, u, o = {}) {
  const t = o.t ?? T, cle = o.cle ?? 'narratrice';
  const e = EXPR_NARR[o.expr || 'accueillante'];
  const tq = o.vue === 'trois-quarts', s = o.flip ? -1 : 1;
  const peau = KH.nuance('ivoire', 'or', .55), peauDk = mixCol(peau, KH.encre, .18);
  const voile = KH.bleuNuit, voileDk = mixCol(KH.bleuNuit, KH.encre, .5), sw = u * .07;
  const souffle = Math.sin(t * TAU * .25) * .12 * u;                       // respiration lente
  // clignement : toutes les 3 à 5 s, 0,15 s, moment stable grâce à hash()
  const per = 3.5 + hash(cle.length * 7) * 1.5, ph = frac((t + hash(3) * per) / per) * per;
  const cligne = ph < .15 ? Math.sin(ph / .15 * Math.PI) : 0;
  const fx = tq ? 2.2 * u * s : 0;                                         // décalage du visage en trois-quarts

  push(); translate(x, y);
  const lev = mixCol(KH.rouge, KH.encre, .3);                              // couleur des lèvres (dans la palette)
  // ----- buste : haut ivoire, épaules qui sortent du cadre -----
  boilSeed(cle + ':buste');
  paint(through([[-12.5 * u, 0], [-11.8 * u, -4 * u], [-9 * u, -7.4 * u], [0, -8.2 * u], [9 * u, -7.4 * u], [11.8 * u, -4 * u], [12.5 * u, 0]], 5)
    .concat([[0, .4 * u]]), { wash: KH.ivoire, ink: KH.encre, sw });
  // coutures des manches
  inkLine([[-9.6 * u, -6.8 * u], [-9.9 * u, -3.5 * u], [-9.6 * u, 0]], sw * .7, mixCol(KH.ivoire, KH.encre, .35), 'inkfine');
  inkLine([[9.6 * u, -6.8 * u], [9.9 * u, -3.5 * u], [9.6 * u, 0]], sw * .7, mixCol(KH.ivoire, KH.encre, .35), 'inkfine');
  // frise mergoum : chaîne de losanges or (contours), un petit losange plein un sur deux
  boilSeed(cle + ':mergoum');
  const orDk = mixCol(KH.or, KH.encre, .2);
  for (let i = -5; i <= 5; i++) {
    const cx = i * 1.45 * u, cy = -1.7 * u, r = .55 * u, k = 1;
    paint([[cx, cy - r * k], [cx + r, cy], [cx, cy + r * k], [cx - r, cy]], { ink: orDk, sw: sw * .8 });
    if (i % 2 === 0) paint([[cx, cy - r * .4 * k], [cx + r * .4, cy], [cx, cy + r * .4 * k], [cx - r * .4, cy]], { wash: KH.or, ink: null });
  }
  inkLine([[-7.6 * u, -2.7 * u], [0, -2.75 * u], [7.6 * u, -2.7 * u]], sw * .5, KH.or, 'inkfine', .5);
  inkLine([[-7.6 * u, -.7 * u], [0, -.65 * u], [7.6 * u, -.7 * u]], sw * .5, KH.or, 'inkfine', .5);

  push(); translate(0, souffle); rotate((e.tete + (o.inclinaison || 0)) * (tq ? s : 1));
  // ----- voile : tête ajustée + drapé qui passe sous le menton, une seule forme -----
  boilSeed(cle + ':voile');
  const hx = fx * .35, hy = -15.4 * u;
  const tete = [];
  for (let k = 0; k <= 10; k++) { const a = Math.PI * (1.1 - k * 1.2 / 10); tete.push([hx + Math.cos(a) * 5.3 * u, hy - Math.sin(a) * 6.2 * u]); }
  const voilePts = through([[-8.6 * u, -6.2 * u], [-6.2 * u, -10.5 * u], ...tete, [6.2 * u, -10.5 * u], [8.8 * u, -6.4 * u], [6 * u, -4 * u], [1 * u, -3.4 * u], [-4 * u, -3.8 * u]], 4);
  paint(voilePts, { wash: voile, ink: KH.encre, sw });
  // plis : le drapé enroulé sous le menton, puis tombé sur la poitrine
  inkLine([[-3.4 * u + hx, -10.2 * u], [0 + hx, -9.1 * u], [3.8 * u + hx, -10.2 * u]], sw * .8, voileDk, 'inkfine', .6);
  inkLine([[-5.6 * u, -8.2 * u], [-1 * u, -6.6 * u], [4.6 * u, -7.4 * u], [7.2 * u, -8.6 * u]], sw * .8, voileDk, 'inkfine', .6);
  inkLine([[-6.6 * u, -6.4 * u], [-2 * u, -4.6 * u], [3.6 * u, -4.8 * u]], sw * .7, voileDk, 'inkfine', .6);
  inkLine([[-4.8 * u + hx, -11 * u], [-5.8 * u, -8.8 * u]], sw * .7, voileDk, 'inkfine');

  // ----- visage : ovale qui s'affine vers le menton -----
  boilSeed(cle + ':visage');
  const vx = fx * .6, vy = -14.8 * u, rx = (tq ? 3.4 : 3.8) * u, ry = 4.7 * u;
  const oeuf = (cx, cy, ax, ay, n = 32) => { const P = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, sn = Math.sin(a); P.push([cx + Math.cos(a) * ax * (sn > 0 ? 1 - .22 * sn * sn : 1), cy + sn * ay]); } return P; };
  paint(oeuf(vx, vy, rx, ry), { wash: peau, ink: KH.encre, sw: sw * .9 });
  paint(oeuf(vx, vy - .1 * u, rx + .4 * u, ry + .45 * u), { ink: KH.or, sw: sw * 1.1 });   // filet or
  // bandeau du voile sur le haut du front
  paint(through([[vx - rx - .3 * u, vy - 1.9 * u], [vx - rx * .6, vy - ry * .8], [vx, vy - ry * .9], [vx + rx * .6, vy - ry * .8], [vx + rx + .3 * u, vy - 1.9 * u],
    [vx + rx * .75, vy - ry - .2 * u], [vx, vy - ry - .7 * u], [vx - rx * .75, vy - ry - .2 * u]], 4), { wash: voile, ink: null });
  inkLine([[vx - rx * .97, vy - 2.1 * u], [vx - rx * .55, vy - ry * .82], [vx, vy - ry * .92], [vx + rx * .55, vy - ry * .82], [vx + rx * .97, vy - 2.1 * u]], sw * 1.1, KH.or, 'ink', .5);

  // joues rosées
  const fxx = tq ? 1.1 * u * s : 0;
  const jc = mixCol(peau, KH.rouge, .12 * (e.joues ?? 1));
  paint(ellPts(vx - 2.1 * u + fxx * .5, vy + 1.0 * u, .85 * u, .5 * u, 14), { wash: jc, washOp: 170, ink: null });
  paint(ellPts(vx + 2.1 * u + fxx * .5, vy + 1.0 * u, (tq ? .6 : .85) * u, .5 * u, 14), { wash: jc, washOp: 170, ink: null });

  // yeux : amande ivoire, iris foncé, reflet, trait de cils épais relevé en virgule ; sourcils épais arqués
  const ouv = clamp(e.yeux * (1 - cligne), 0, 1.4), reg = (o.regard ?? e.regard ?? (tq ? .5 * s : 0)) * .22 * u;
  const mt = -(e.menton || 0) * u;
  const iris = mixCol(KH.encre, KH.or, .22);
  [-1, 1].forEach(c => {
    const far = tq && c === -s, ex = vx + c * 1.5 * u * (far ? .7 : .95) + fxx * .2, ey = vy - .5 * u + mt, w = (far ? .55 : .72) * u;
    const inX = ex - c * w, outX = ex + c * w;
    if (e.heureux) {
      inkLine([[inX, ey + .1 * u], [ex, ey - .42 * u], [outX, ey + .1 * u]], sw * 1.5, KH.encre, 'inkfine', .7);
      inkLine([[outX, ey + .05 * u], [outX + c * .3 * u, ey - .15 * u]], sw * 1.1, KH.encre, 'inkfine', .5);
    } else {
      const h = .5 * u * Math.min(ouv, 1.25);
      if (ouv > .15) {
        const haut = through([[inX, ey + .05 * u], [ex, ey - h], [outX, ey - .05 * u]], 5), bas = through([[outX, ey - .05 * u], [ex, ey + h * .6], [inX, ey + .05 * u]], 5);
        paint(haut.concat(bas), { wash: KH.ivoire, ink: null });
        const ir = Math.min(.34 * u, h * .95);
        paint(ellPts(ex + reg, ey - h * .1, ir, ir, 16), { wash: iris, ink: null });
        paint(ellPts(ex + reg, ey - h * .1, ir * .5, ir * .5, 12), { wash: KH.encre, ink: null });
        paint(ellPts(ex + reg + ir * .4, ey - h * .1 - ir * .4, ir * .28, ir * .28, 8), { wash: KH.ivoire, ink: null });
      }
      // trait de cils (paupière) : épais, avec une petite virgule vers l'extérieur
      const lid = ouv < .8 ? ey - h * .2 : ey - h;
      inkLine([[inX, ey + .05 * u], [ex, lid], [outX, ey - .05 * u]], sw * 1.3, KH.encre, 'inkfine', .6);
      inkLine([[outX, ey - .05 * u], [outX + c * .3 * u, ey - .28 * u]], sw * 1.1, KH.encre, 'inkfine', .5);
    }
    // sourcils : épais, arqués ; hauteur + pente
    const by = ey - (1.15 + .5 * e.sourcils) * u, bIn = ex - c * w * 1.15, bOut = ex + c * w * 1.25;
    inkLine([[bIn, by - e.pente * .4 * u], [ex + c * w * .2, by - .3 * u], [bOut, by + .15 * u]], sw * .95, voileDk, 'ink', .6);
  });
  // nez : un trait en L sur le côté
  const nx = vx + fxx * .6 + .15 * u * (tq ? s : 1);
  inkLine([[nx, vy - .1 * u + mt], [nx + .2 * u * (tq ? s : 1), vy + 1.2 * u + mt], [nx - .25 * u, vy + 1.45 * u + mt]], sw * .8, peauDk, 'inkfine', .5);

  // bouche : lèvres colorées ; ouverte = intérieur sombre, dents, lèvre du bas
  const sm = e.sourire, mx = vx + fxx * .5, my = vy + 2.55 * u + mt * .5, mw = (tq ? .9 : 1.0 + .35 * sm) * u;
  const b = clamp(o.bouche ?? e.ouvert ?? 0);
  const coin = my - .32 * u * sm;
  if (b > .08) {
    const fond = my + (.2 + .9 * b) * u;
    paint(through([[mx - mw, coin], [mx - mw * .5, fond - .1 * u], [mx, fond], [mx + mw * .5, fond - .1 * u], [mx + mw, coin], [mx, my - .1 * u]], 5),
      { wash: mixCol(KH.encre, KH.rouge, .25), ink: KH.encre, sw: sw * .8 });
    paint(through([[mx - mw * .82, coin + .05 * u], [mx, my + .02 * u], [mx + mw * .82, coin + .05 * u], [mx, my + .28 * u]], 4), { wash: KH.ivoire, ink: null });
    paint(through([[mx - mw * .6, fond - .25 * u], [mx, fond - .45 * u * b], [mx + mw * .6, fond - .25 * u], [mx, fond]], 4), { wash: lev, ink: null });
  } else {
    // lèvres fermées : un petit arc rosé + la ligne de la bouche
    paint(through([[mx - mw * .7, coin + .1 * u], [mx, my + .45 * u + .1 * u * sm], [mx + mw * .7, coin + .1 * u], [mx, my + .12 * u]], 4), { wash: lev, ink: null });
    inkLine([[mx - mw, coin], [mx, my + .2 * u * sm], [mx + mw, coin]], sw * 1.2, KH.encre, 'ink', .7);
  }
  // jasmin piqué sur le côté du voile (suit la tête)
  boilSeed(cle + ':jasmin');
  const jx = hx - 3.6 * u * (tq ? s : 1), jy = hy - 4.2 * u;
  jasmin(jx, jy, 1.0 * u, { rot: .3 });
  jasmin(jx + .9 * u * (tq ? s : 1), jy + 1.6 * u, .75 * u, { rot: 1.1 });
  pop();   // fin tête

  // ----- broche rouge sur le drapé -----
  boilSeed(cle + ':broche');
  paint(ellPts(5.6 * u * (tq ? s : 1) + fx * .3, -6.6 * u + souffle, .55 * u, .55 * u, 14), { wash: KH.rouge, ink: KH.or, sw: sw * .9 });
  pop();
}

// ---------- Version image : la narratrice dessinée par ChatGPT, utilisée telle quelle ----------
// Animation par remplacement : on affiche l'image de bouche qui correspond au volume de la voix.
// Images : src/assets-narratrice.js (NARR_IMG : bouche0, bouche1, bouche2, yeux), d'après docs/references/narratrice-*.webp.
//   narratriceImage(x, y, h, { bouche, t, alpha, dy })   (x, y) = milieu du bas de l'image ; h = hauteur à l'écran en px ;
//   alpha 0..1 pour un fondu d'entrée ; dy décalage vertical (px)
const _narrTex = {};
function _texNarr(nom) {
  const img = NARR_IMG[nom];
  if (!img || !img.complete || !img.naturalWidth) return null;
  if (!_narrTex[nom]) { const g = createGraphics(img.naturalWidth, img.naturalHeight); g.pixelDensity(1); g.drawingContext.drawImage(img, 0, 0); _narrTex[nom] = g; }
  return _narrTex[nom];
}
function narratriceImage(x, y, h, o = {}) {
  const t = o.t ?? T, b = clamp(o.bouche ?? 0);
  // clignement : toutes les 3 à 5 s, environ 0,17 s (4 images), seulement quand la bouche est fermée
  const per = 3.6 + hash(7) * 1.4, ph = frac((t + (o.decalageCligne ?? .085)) / per) * per, cligne = ph < .17 && b < .2;
  const nom = cligne ? 'yeux' : b < .2 ? 'bouche0' : b < .55 ? 'bouche1' : 'bouche2';
  const g = _texNarr(nom) || _texNarr('bouche0'); if (!g) return;
  const w = h * g.width / g.height;
  const souffle = Math.sin(t * TAU * .25) * h * .004;                       // respiration : très léger
  const sy = 1 + Math.sin(t * TAU * .25) * .004;
  const al = clamp(o.alpha ?? 1); if (al <= 0) return;
  if (al < 1) tint(255, 255 * al);
  image(g, x - w / 2, y - h * sy + souffle + (o.dy || 0), w, h * sy);
  if (al < 1) noTint();
}
// Bouche selon la vraie voix d'un clip (VOIX, généré par scripts/extraire_voix.py), qui commence à `debut` secondes.
// Fermée avant et après la voix. Si VOIX manque, retombe sur voixFactice().
function parleVoix(t, nom, debut) {
  const v = typeof VOIX !== 'undefined' && VOIX[nom];
  if (!v) return t > debut && t < debut + 5 ? voixFactice(t - debut) : 0;
  return t > debut && t < debut + v.duree ? boucheVoix(t - debut, v.volumes) : 0;
}
// Voix factice pour les essais (avant d'avoir le vrai fichier audio) : syllabes ~4,5 par seconde, avec des pauses.
function voixFactice(t) {
  const syl = Math.floor(t * 4.5), k = frac(t * 4.5), phrase = Math.floor(t / 2.6), dansPhrase = frac(t / 2.6) < .82;
  return dansPhrase ? Math.sin(k * Math.PI) * (.35 + .65 * hash(syl * 3.1 + phrase)) : 0;
}
