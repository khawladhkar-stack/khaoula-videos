// v3-08-conclusion.js : conclusion de la vidéo 3 (12 s). Storyboard : storyboards/v3-08-conclusion.md
//   A 0–6 s    le jasmin s'écarte ; la narratrice revient ; quatre petites arches s'allument : montagne, vague, dune, El Jem
//   B 6–9 s    les arches s'effacent ; « Merci de votre attention… et Beslema ! » (titre au tiers gauche, au montage)
//   C 9–12 s   la porte se referme dans la nuit, le zellige revient des bords ; logo KHAOULA au centre (au montage)
// Même construction que v1-07-conclusion : la vidéo 3 se ferme comme la vidéo 1.
// Voix : assets/voix/v3-08.m4a à partir de 0,8 s (en attendant le fichier : voixFactice()).
(() => {
  const PORTE = { x: 1350, base: H + 40, w: 1000, h: 1000 };
  const CX = 960, CY = 540;
  const FEN = [[190, 1.0], [390, 1.8], [590, 2.6], [790, 3.4]];   // x de chaque petite arche, moment d'allumage
  const FB = 780, FW = 175, FH = 260;                             // base, largeur, hauteur des petites arches

  function porte(t, k) {
    const px = PORTE.x, py = 620;
    push(); translate(px, py); scale(k); translate(-px, -py);
    if (t >= 9) { push(); noStroke(); fill(KH.ivoire); beginShape(); archePts(PORTE.x, PORTE.base, PORTE.w, PORTE.h).forEach(([a, b]) => vertex(a, b)); endShape(CLOSE); pop(); }   // aplat uni : au pinceau, il disparaissait
    arche(PORTE.x, PORTE.base, PORTE.w, PORTE.h, { trace: ease(seg(t, .2, 1.2)), trait: 1.6, double: 16, clous: true, cle: 'cadre8' });
    narratriceImage(PORTE.x, H + 70, 1000, {
      t, bouche: parleVoix(t, 'v3-08', .8), alpha: ease(seg(t, .2, .8)), dy: 40 * (1 - easeOut(seg(t, .2, 1.0))), decalageCligne: 1.3,
    });
    pop();
  }

  // les quatre fenêtres du voyage ; pali : 0 → 1, les traits pâlissent jusqu'à l'ivoire
  function fenetres(t, pali) {
    const or = mixCol(KH.or, KH.ivoire, pali);
    FEN.forEach(([x, t0], i) => {
      const q = seg(t, t0, t0 + .6); if (q <= 0) return;
      const s = backOut(q), cy = FB - FH * .45;
      push(); translate(x, FB); scale(s); translate(-x, -FB);
      const fond = [mixCol(OLIVE, KH.ivoire, .55), KH.nuance('bleuNuit', 'ivoire', .55), mixCol(KH.or, KH.ivoire, .45), mixCol(KH.bleuNuit, KH.ivoire, .7)][i];
      push(); noStroke(); fill(mixCol(fond, KH.ivoire, pali)); beginShape(); archePts(x, FB, FW - 10, FH - 6).forEach(([a, b]) => vertex(a, b)); endShape(CLOSE); pop();
      const enc = mixCol(i === 0 ? OLIVE : KH.bleuNuit, KH.ivoire, pali);
      if (i === 0) signeMontagne(x, cy + 24, 52, enc, 2.4);
      if (i === 1) signeVague(x, cy + 24, 52, enc, 2.4);
      if (i === 2) signeDune(x, cy + 40, 58, mixCol(mixCol(KH.or, KH.encre, .3), KH.ivoire, pali), 2.4);
      if (i === 3) amphitheatre(x, FB - 36, 125, 1, { couleur: enc, cle: 'mini' });
      arche(x, FB, FW, FH, { trait: 1.6, couleur: or, cle: 'fen' + i });
      pop();
      if (t > 4.5 && t < 6.5 && pali === 0) glow(x, cy, 110, KH.or, .2 * Math.sin(seg(t, 4.5, 6.5) * Math.PI));   // elles brillent ensemble
    });
  }

  function nuit(t) {
    const qv = ease(seg(t, 9.0, 9.8));
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.bleuNuit, qv)); rect(-60, -60, W + 120, H + 120); pop();
    camBegin(CX, CY, 1 + .03 * ease(seg(t, 10.5, 12)));
    zellige(-200, -200, W + 400, H + 400, { couleur: KH.or, pas: 200, trait: .7, apparition: ease(seg(t, 9.6, 11.2)), depuisBords: true, cle: 'z3' });
    if (t > 10.4) { boilSeed('calme'); paint(ellPts(CX, CY, 430, 250, 40), { wash: KH.bleuNuit, washOp: 150, ink: null }); }
    if (t > 10.6) { boilSeed('coeur'); paint(ellPts(CX - 600, CY + 200, 9, 9, 12), { wash: KH.rouge, ink: null }); }
    glow(CX, CY, 520, KH.or, .18 * ease(seg(t, 10.3, 11.3)));
    camEnd();
  }

  LOOPS['v3-08-conclusion'] = t => {
    if (t < 9) {
      push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
      // le jasmin du clip 7 glisse vers les bords
      const e = ease(seg(t, 0, 1.2));
      for (let i = 0; i < 18 && e < 1; i++) {
        const x0 = hash(i * 1.1) * W, y0 = hash(i * 7.7) * H, dx = x0 < CX ? -1 : 1;
        boilSeed('jasE' + i);
        jasmin(x0 + dx * e * 900, y0 + (hash(i) - .5) * 200 * e, 60 + 120 * hash(i * 5.1), { rot: hash(i) * 6, trait: .4, encre: mixCol(KH.or, KH.ivoire, .3) });
      }
      porte(t, 1);
      const pali = ease(seg(t, 6.0, 7.2));
      if (pali < .98) fenetres(t, pali);
      return;
    }
    nuit(t);
    const k = lerp(1, 0, easeIn(seg(t, 9.0, 10.4)));
    if (k > .02) porte(t, k);
  };
  LOOPS['v3-08-conclusion'].len = 12;
})();
