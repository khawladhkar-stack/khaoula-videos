// v2-09-conclusion.js : conclusion de la vidéo 2 (14 s). Storyboard : storyboards/v2-09-conclusion.md
//   A 0–5,5 s    la lumière du clip 8 s'ouvre en arche ; la narratrice parle ; Clawd se place à côté d'elle,
//                lui tend son pinceau (« partenaire »), puis le garde et salue (« la réalisatrice ») : chacun son rôle
//   B 5,5–9 s    trois petits cadres (les trois vidéos) ; Clawd salue la caméra ; « Merci » (titre au tiers gauche, au montage)
//   C 9–14 s     la porte se referme dans la nuit avec la narratrice et Clawd ; zellige ; logo KHAOULA (au montage)
// Même fermeture que v1-07 et v3-08. Clawd garde ses couleurs. Voix : assets/voix/v2-09.m4a dès 0,6 s.
(() => {
  const PORTE = { x: 1350, base: H + 40, w: 1000, h: 1000 };
  const CX = 960, CY = 540, SOL = 960, U = 30;
  const CADRES = [[300, 200], [580, 200], [860, 200]];
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };

  function clawdA(t) {
    const keys = [[1.0, 'happy'], [2.2, 'hopeful'], [3.7, 'shy'], [4.4, 'proud'], [7.0, 'happy']];
    const o = { ...emotions(t, keys), boilKey: 'clawd', armR: pinceau };
    const e = stroll(t, 1.0, 2.2, -250, 720, U);
    let x = e.x;
    if (t < 2.2) Object.assign(o, { walk: e.walk, view: e.view, flip: e.flip, dy: (o.dy || 0) + e.dy });
    if (t >= 2.2 && t < 3.6) { o.aR = lerp(.2, .9, ease(seg(t, 2.2, 2.8))); o.lookX = .9; o.lookY = -.5; x += 30 * ease(seg(t, 2.2, 2.8)); }
    if (t >= 3.6) { x += 30 * (1 - ease(seg(t, 3.6, 4.2))); o.aR = lerp(.9, .1, ease(seg(t, 3.6, 4.2))); o.lookX = .7; }
    if (t >= 4.2 && t < 5.0) { const tk = take(t, 4.4, .4); o.sq = (o.sq || 0) + tk.sq; o.dy = (o.dy || 0) + tk.dy; }   // petit salut
    if (t >= 5.5 && t < 7.0) { o.lookX = -.6; o.lookY = -.9; }
    if (t >= 7.0) { o.lookX = 0; o.lookY = 0; o.armR = undefined; o.aR = 1.3 + .3 * Math.sin((t - 7) * 14) * (t < 8.8); o.aL = .2; }
    clawd(x, SOL, U, o);
  }

  function porte(t, k) {
    const px = PORTE.x, py = 620;
    push(); translate(px, py); scale(k); translate(-px, -py);
    if (t >= 9) { push(); noStroke(); fill(KH.ivoire); beginShape(); archePts(PORTE.x, PORTE.base, PORTE.w, PORTE.h).forEach(([a, b]) => vertex(a, b)); endShape(CLOSE); pop(); }
    arche(PORTE.x, PORTE.base, PORTE.w, PORTE.h, { trace: ease(seg(t, .1, 1.1)), trait: 1.6, double: 16, clous: true, cle: 'cadre9' });
    narratriceImage(PORTE.x, H + 70, 1000, {
      t, bouche: parleVoix(t, 'v2-09', .6), alpha: ease(seg(t, .3, .9)), dy: 40 * (1 - easeOut(seg(t, .3, 1.1))), decalageCligne: 1.3,
    });
    if (t > 1.0) clawdA(t);
    pop();
  }

  function cadres(t) {
    CADRES.forEach(([x, y], i) => {
      const k = backOut(seg(t, 5.5 + i * .5, 6.0 + i * .5)) * (1 - easeIn(seg(t, 8.3, 8.9))); if (k <= .01) return;
      push(); translate(x, y); scale(k); noStroke(); fill(KH.or); rect(-125, -75, 250, 150, 8);
      fill(i === 1 ? IVOIRE_F : i === 0 ? KH.bleuNuit : IVOIRE_F); rect(-115, -65, 230, 130, 6); pop();
      if (k < .9) return;
      if (i === 0) arche(x, y + 58, 70, 105, { trait: 1.2, couleur: KH.or, cle: 'm0' });
      if (i === 1) clawd(x, y + 50, 9, { ...feel('happy', t), boilKey: 'mini', armR: pinceau, aR: .9 });
      if (i === 2) carteTunisie({ x: x - 25, y: y - 58, h: 116, trace: 1, trait: 1.4, cle: 'm2' });
    });
  }

  function nuit(t) {
    const qv = ease(seg(t, 9.0, 9.8));
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.bleuNuit, qv)); rect(-60, -60, W + 120, H + 120); pop();
    camBegin(CX, CY, 1 + .03 * ease(seg(t, 10.5, 14)));
    zellige(-200, -200, W + 400, H + 400, { couleur: KH.or, pas: 200, trait: .7, apparition: ease(seg(t, 9.6, 11.2)), depuisBords: true, cle: 'z2f' });
    if (t > 10.4) { boilSeed('calme'); paint(ellPts(CX, CY, 430, 250, 40), { wash: KH.bleuNuit, washOp: 150, ink: null }); }
    if (t > 10.6) { boilSeed('coeur'); paint(ellPts(CX - 600, CY + 200, 9, 9, 12), { wash: KH.rouge, ink: null }); }
    glow(CX, CY, 520, KH.or, .18 * ease(seg(t, 10.3, 11.3)));
    camEnd();
  }

  LOOPS['v2-09-conclusion'] = t => {
    if (t < 9) {
      push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
      // la petite lumière du clip 8 s'étire vers l'arche
      const l = 1 - ease(seg(t, 0, .8));
      if (l > 0) { glow(lerp(960, PORTE.x, 1 - l), 540, 160, KH.or, .55 * l); push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .3)); circle(lerp(960, PORTE.x, 1 - l), 540, 26 * l); pop(); }
      porte(t, 1);
      cadres(t);
      return;
    }
    nuit(t);
    const k = lerp(1, 0, easeIn(seg(t, 9.0, 10.4)));
    if (k > .02) porte(t, k);
  };
  LOOPS['v2-09-conclusion'].len = 14;
})();
