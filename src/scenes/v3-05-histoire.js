// v3-05-histoire.js : trois mille ans d'histoire (vidéo 3, 20 s). Storyboard : storyboards/v3-05-histoire.md
//   A 0–2,5 s    la lumière de l'étoile se resserre, descend et s'étire en fil d'or ; trois arches se tracent au-dessus
//   B 2,5–16 s   chaque arche s'allume à son tour : port de Carthage, amphithéâtre d'El Jem, minaret de Kairouan
//                (titres sous chaque arche, au montage)
//   C 16–20 s    recul ; les trois lumières glissent au centre et tournent en un grand cercle or : le bord d'un plat
// Pas de narratrice. Voix : assets/voix/v3-05.m4a, de 0,8 à environ 15,5 s (au montage).
(() => {
  const FIL = 780, AW = 330, AH = 470;
  const ARCHES = [   // x, début, fin de l'allumage
    [480, 2.5, 6.5], [960, 6.5, 11.0], [1440, 11.0, 16.0],
  ];
  const OR_PLEIN = mixCol(KH.or, KH.ivoire, .3);

  LOOPS['v3-05-histoire'] = t => {
    const jour = ease(seg(t, 17.5, 20));                         // C : le fond passe du bleu nuit à l'ivoire
    push(); noStroke(); fill(mixCol(KH.bleuNuit, KH.ivoire, jour)); rect(-60, -60, W + 120, H + 120); pop();

    // A : l'or du clip 4 se resserre en étoile, puis descend et devient le fil
    if (t < 1.2) {
      const r = lerp(2600, 30, Math.pow(ease(seg(t, 0, 1.0)), .45));
      glow(960, 300, 200 + r * .6, KH.or, .5);
      push(); noStroke(); fill(OR_PLEIN); circle(960, 300, r); pop();
    }
    const desc = ease(seg(t, .9, 1.6)), etire = ease(seg(t, 1.3, 2.2));
    if (t >= 1.0 && t < 1.6) { glow(960, lerp(300, FIL, desc), 120, KH.or, .5); push(); noStroke(); fill(OR_PLEIN); circle(960, lerp(300, FIL, desc), 30); pop(); }

    // caméra : elle suit l'arche allumée (B), puis recule pour les montrer toutes (C)
    const actif = t < 6.5 ? 0 : t < 11 ? 1 : 2;
    const cible = ARCHES[actif][0], dans = ease(seg(t, 2.5, 3.5)), recul = ease(seg(t, 16, 17.2));
    let cx = 960;
    if (t >= 2.5) {
      const prev = ARCHES[Math.max(0, actif - 1)][0], k = ease(seg(t, ARCHES[actif][1] - .1, ARCHES[actif][1] + .9));
      cx = lerp(960, lerp(prev, cible, actif ? k : 1), dans * (1 - recul));
    }
    const zoom = 1 + .35 * dans * (1 - recul);
    camBegin(cx, 560, zoom);
    const pali = ease(seg(t, 17.8, 19.4));                       // les traits au pinceau pâlissent jusqu'à l'ivoire
    const orP = mixCol(KH.or, KH.ivoire, pali), encreP = mixCol(KH.bleuNuit, KH.ivoire, pali);

    // le fil d'or, la ligne du temps
    if (etire > 0 && pali < .98) {
      boilSeed('fil');
      const L = 900 * etire;
      const F = []; for (let i = 0; i <= 24; i++) F.push([960 - L + 2 * L * i / 24, FIL + 6]);
      inkLine(F, 3.2, orP, 'ink', .2);
      glow(960, FIL, 300 * etire, KH.or, .12 * (1 - jour));
    }

    // les trois arches et leurs monuments
    if (pali < .98) ARCHES.forEach(([x, t0, t1], i) => {
      const trace = ease(seg(t, 1.2 + i * .15, 2.4 + i * .15));
      const allume = ease(seg(t, t0, t0 + .8));
      if (allume > 0) {
        const c = color(mixCol(KH.ivoire, KH.or, .12)); c.setAlpha(255 * allume);
        push(); noStroke(); fill(c); beginShape(); archePts(x, FIL, AW - 20, AH - 10).forEach(([a, b]) => vertex(a, b)); endShape(CLOSE); pop();
        glow(x, FIL - AH * .45, 260, KH.or, .18 * allume * (1 - jour));
      }
      arche(x, FIL, AW, AH, { trace, trait: 2, double: 12, clous: trace >= 1, cle: 'arcH' + i, couleur: orP });
      const k = seg(t, t0 + .3, t1 - .6);
      if (i === 0) portCarthage(x, FIL - 250, 105, k, t, { cle: 'carth', couleur: encreP });
      if (i === 1) amphitheatre(x, FIL - 60, 250, k, { cle: 'eljem', couleur: encreP });
      if (i === 2) minaret(x, FIL - 20, 380, k, { cle: 'kair', couleur: encreP });
    });
    camEnd();
    // les arches s'effacent dans la lumière : le cercle reste seul sur l'ivoire
    if (jour > 0) { push(); noStroke(); const v = color(KH.ivoire); v.setAlpha(255 * ease(seg(t, 17.8, 19.4))); fill(v); rect(-60, -60, W + 120, H + 120); pop(); }

    // C : trois lumières quittent les arches, glissent au centre et tournent en un grand cercle
    if (t > 17) {
      const q = ease(seg(t, 17, 18.6)), tour = ease(seg(t, 18.2, 20));
      ARCHES.forEach(([x], i) => {
        const a = -Math.PI / 2 + i * TAU / 3 + tour * TAU * .6;
        const px = lerp(x, 960 + Math.cos(a) * 330, q), py = lerp(FIL - AH * .45, 540 + Math.sin(a) * 330, q);
        glow(px, py, 120, KH.or, .5 * (1 - tour * .6));
        push(); noStroke(); fill(OR_PLEIN); circle(px, py, 26); pop();
      });
      if (tour > 0) {                                            // le cercle se ferme derrière les lumières
        boilSeed('cercle');
        const P = []; for (let i = 0; i <= 60 * tour; i++) { const a = -Math.PI / 2 + i / 60 * TAU; P.push([960 + Math.cos(a) * 330, 540 + Math.sin(a) * 330]); }
        if (P.length > 1) inkLine(P, 6, KH.or, 'ink', .5);
      }
    }
  };
  LOOPS['v3-05-histoire'].len = 20;
})();
