// v1-01-ouverture.js : ouverture de la vidéo 1 (16 s). Storyboard : storyboards/v1-01-ouverture.md
//   A 0–3,5 s   le zellige or se dessine sur le bleu nuit (zone du logo au centre, ajouté au montage)
//   B 3,5–6 s   une arche se trace puis s'ouvre sur l'ivoire
//   C 6–13,5 s  la narratrice apparaît et présente Khaoula (zone du titre : tiers gauche, au montage)
//   D 13,5–16 s pause, puis brushWipe lent ivoire et or vers le clip suivant (projet phare)
// Voix : assets/voix/v1-01.m4a (bouche synchronisée par parleVoix()).
(() => {
  const CX = 960, CY = 540;
  const ARCHE = { w: 420, h: 600, base: 840 };                 // arche du plan B, en coordonnées du monde
  const echelle = (P, s) => P.map(([x, y]) => [CX + (x - CX) * s, CY + (y - CY) * s]);

  // ----- A + B : la nuit, le zellige, l'arche qui s'ouvre -----
  function nuit(t) {
    // fond bleu nuit : aplat uni posé sans p5.brush. Peint au pinceau, il disparaissait sur certaines images
    // pendant l'apparition du zellige (défaut intermittent de p5.brush). Un aplat uni a le même rendu.
    push(); noStroke(); fill(KH.bleuNuit); rect(-60, -60, W + 120, H + 120); pop();
    camBegin(CX, CY, 1 + .04 * ease(seg(t, 0, 6)));            // poussée lente, la caméra n'est jamais morte
    const app = easeOut(seg(t, .3, 1.8));
    zellige(-200, -200, W + 400, H + 400, { couleur: KH.or, pas: 200, trait: .7, apparition: app, cle: 'zA' });
    // centre plus calme pour le logo (posé au montage de 2,0 à 3,5 s)
    boilSeed('calme');
    paint(ellPts(CX, CY, 430, 250, 40), { wash: KH.bleuNuit, washOp: 150, ink: null });
    // le seul cœur rouge, loin du centre
    if (t > 1.5) { boilSeed('coeur'); paint(ellPts(CX + 600, CY - 200, 9, 9, 12), { wash: KH.rouge, ink: null }); }
    glow(CX, CY, 520, KH.or, .16 + .05 * Math.sin(t * TAU / (BEAT * 4)) * app);

    // B : le contour de l'arche se trace (3,5–4,4 s), puis l'intérieur ivoire s'ouvre (4,4–6,0 s)
    const trace = ease(seg(t, 3.5, 4.4)), k = ease(seg(t, 4.4, 6.0)), s = lerp(1, 6.2, Math.pow(k, 1.6));
    if (k > 0) { boilSeed('ouverture'); paint(echelle(archePts(CX, ARCHE.base, ARCHE.w, ARCHE.h), s), { wash: KH.ivoire, ink: null }); }
    if (trace > 0 && s < 2.5) {
      const b = CY + (ARCHE.base - CY) * s;
      arche(CX, b, ARCHE.w * s, ARCHE.h * s, { trace, trait: 1.4, double: k > 0 ? 0 : 10, clous: k === 0 && trace >= 1, cle: 'archeB' });
    }
    camEnd();
  }

  // ----- C + D : la lumière, l'arche-cadre, la narratrice -----
  const FLEURS = [[230, 6.0, .3], [330, 6.3, 1.4], [170, 6.6, 2.2], [400, 6.9, .8]];   // x, départ, phase
  function jour(t) {
    camBegin(CX + 20 * ease(seg(t, 6, 16)), CY, 1);
    boilSeed('ivoire');
    paint(rectPts(-60, -60, W + 120, H + 120), { wash: KH.ivoire, ink: null });
    // la narratrice se tient dans une arche (à droite) ; le tiers gauche reste libre pour le titre
    arche(1350, H + 40, 1000, 1000, { trace: ease(seg(t, 6, 7.2)), trait: 1.6, double: 16, clous: true, cle: 'cadre' });
    // jasmin : quelques fleurs tombent sur des arcs, toutes passées avant le titre (9,2 s)
    FLEURS.forEach(([x0, t0, ph], i) => {
      const q = seg(t, t0, t0 + 2.3); if (q <= 0 || q >= 1) return;
      boilSeed('fleur' + i);
      jasmin(x0 + 45 * Math.sin(q * 5 + ph), lerp(-60, H + 60, easeIn(q) * .4 + q * .6), 26, { rot: ph + q * 3, encre: mixCol(KH.or, KH.ivoire, .2), trait: .3 });
    });
    // la narratrice : fondu d'entrée en montant, puis elle parle dès 6,5 s (vraie voix, 8,2 s)
    const parle = parleVoix(t, 'v1-01', 6.5);
    narratriceImage(1350, H + 70, 1000, {
      t, bouche: parle, alpha: ease(seg(t, 6.0, 6.6)), dy: 40 * (1 - easeOut(seg(t, 6.0, 6.8))), decalageCligne: 2.57,
    });
    camEnd();
    // D : le pinceau tourne la page (couvre de 14,3 à 15,9 s)
    if (t > 14.6) brushWipe((t - 14.6) / 2.8, [mixCol(KH.or, KH.ivoire, .55), mixCol(KH.or, KH.ivoire, .25)]);
  }

  // Le clip est enregistré comme boucle nommée : il se rend à tout moment, quel que soit le clip en cours dans studio.html :
  //   node render.mjs --loop=v1-01-ouverture --clip --out=out/v1-01-ouverture.mp4
  LOOPS['v1-01-ouverture'] = t => (t < 6 ? nuit(t) : jour(t));
  LOOPS['v1-01-ouverture'].len = 16;
})();
