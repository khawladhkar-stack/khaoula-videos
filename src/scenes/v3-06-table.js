// v3-06-table.js : à table, couscous et harissa (vidéo 3, 20 s). Storyboard : storyboards/v3-06-table.md
//   A 0–9 s      le cercle d'or devient un plat de couscous vu du dessus ; des mains s'approchent ; sceau UNESCO (titre au tiers droit)
//   B 9–14,5 s   balayage au pinceau ; sur un mur blanc au soleil, trois guirlandes de piments rouges se balancent
//   C 14,5–20 s  un piment tombe ; balayage ; le pot de harissa à côté du plat, second sceau (titre au tiers gauche) ; la vapeur monte
// Exception validée : le rouge prend plus de place dans le plan des piments (B).
// Pas de narratrice. Voix : assets/voix/v3-06.m4a, de 0,5 à environ 18,0 s (au montage).
(() => {
  const CX = 960, CY = 540, R = 330;
  const MAINS = [[-2.3, 2.6], [-.6, 3.1], [.9, 3.6], [2.4, 4.1], [3.6, 4.6]];   // angle d'arrivée, départ
  const LAVIS = [mixCol(KH.or, KH.ivoire, .45), mixCol(KH.or, KH.ivoire, .2)];
  const fond = col => { push(); noStroke(); fill(col); rect(-60, -60, W + 120, H + 120); pop(); };

  function table(t) {
    fond(KH.ivoire);
    camBegin(CX, CY, 1, .09 * ease(seg(t, 0, 9)));              // légère rotation lente du plat
    platCouscous(CX, CY, R, seg(t, .4, 3.0), t, { cle: 'platA' });
    vapeur(CX, CY - 40, 260, 220, t, ease(seg(t, 2, 3)), { cle: 'vapA' });
    MAINS.forEach(([a, t0], i) => {
      const q = easeOut(seg(t, t0, t0 + 1.2)); if (q <= 0) return;
      const d = lerp(1100, R + 95, q);
      main(CX + Math.cos(a) * d, CY + Math.sin(a) * d, a + Math.PI, 95, { cle: 'main' + i });
    });
    const s = easeOut(seg(t, 6.0, 6.8));
    if (s > 0) sceau(CX + R * .72, CY - R * .72, 62 * s, { cle: 'unesco1' });
    camEnd();
  }

  function mur(t) {
    fond(mixCol(KH.ivoire, KH.or, .06));
    glow(1300, 260, 700, KH.or, .25);                             // le soleil sur le mur
    const monte = 60 * ease(seg(t, 9, 14.5));
    [[620, 0], [960, 1.3], [1300, 2.5]].forEach(([x, ph], i) => {
      const app = easeOut(seg(t, 9.2 + i * .15, 10.2 + i * .15));
      guirlandePiments(x, -30 + monte, lerp(-30, 860, app) + monte, t, Math.max(1, Math.round(8 * app)), { cle: 'g' + i, phase: ph, ombre: true });
    });
    // C : un piment se détache de la guirlande du milieu et tombe
    const q = seg(t, 14.5, 15.8);
    if (q > 0) piment(960 + 40 * q, lerp(900, 1150, easeIn(q)) - 60, 78, Math.PI / 2 + q * 2, { cle: 'tombe' });
  }

  function harissa(t) {
    fond(KH.ivoire);
    platCouscous(720, 560, 280, 1, t, { cle: 'platC' });
    const p = easeOut(seg(t, 15.9, 16.6));
    potHarissa(1240, 640, 85 * (.6 + .4 * p), { cle: 'potC' });
    const s = easeOut(seg(t, 16.2, 17.0));
    if (s > 0) sceau(1390, 500, 56 * s, { cle: 'unesco2' });
    // la vapeur du plat monte et remplit le haut de l'écran (vers le clip de l'accueil)
    const v = ease(seg(t, 17.6, 20));
    vapeur(720, 520, 300 + 900 * v, 260 + 500 * v, t, 1, { cle: 'vapC' });
    if (v > 0) { push(); noStroke(); const c = color(KH.ivoire); c.setAlpha(255 * ease(seg(t, 18.6, 20))); fill(c); rect(-60, -60, W + 120, H + 120); pop(); }
  }

  LOOPS['v3-06-table'] = t => {
    if (t < 9.2) table(t); else if (t < 15.5) mur(t); else harissa(t);
    brushWipe(seg(t, 8.6, 9.8), LAVIS);                           // vers le mur aux piments
    brushWipe(seg(t, 14.9, 16.1), LAVIS);                         // vers la table et le pot
  };
  LOOPS['v3-06-table'].len = 20;
})();
