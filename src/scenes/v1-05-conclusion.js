// v1-05-conclusion.js : conclusion de la vidéo 1 (14 s). Storyboard : storyboards/v1-05-conclusion.md
//   A 0–2,5 s    l'or pâle de v1-04 devient ivoire ; l'arche se trace, la narratrice revient
//   B 2,5–8,5 s  le mot de la fin ; médaille, fiche et étoile de l'IA en résumé    (titre et LinkedIn : tiers gauche)
//   C 8,5–11 s   la porte lumineuse rétrécit dans la nuit ; le zellige revient des bords vers le centre
//   D 11–14 s    zellige, lumière, cœur rouge (comme à l'ouverture) ; fondu au bleu nuit (logo et « Merci » : centre)
//   node render.mjs --loop=v1-05-conclusion --clip --out=out/v1-05-conclusion.mp4
(() => {
  const PORTE = { x: 1350, base: H + 40, w: 1000, h: 1000 };   // la même arche que dans l'ouverture
  const CX = 960, CY = 540;

  function porte(t, k) {                                       // l'arche ivoire, son cadre et la narratrice ; k = échelle
    const px = PORTE.x, py = 620;
    push(); translate(px, py); scale(k); translate(-px, -py);
    if (t >= 8.5) { boilSeed('porteFond'); paint(archePts(PORTE.x, PORTE.base, PORTE.w, PORTE.h), { wash: KH.ivoire, ink: null }); }
    arche(PORTE.x, PORTE.base, PORTE.w, PORTE.h, { trace: ease(seg(t, 1.0, 2.2)), trait: 1.6, double: 16, clous: true, cle: 'cadre' });
    const parle = t > 3.2 && t < 7.8 ? voixFactice(t - 3.2) : 0;
    narratriceImage(PORTE.x, PORTE.base, 1000, {
      t, bouche: parle, alpha: ease(seg(t, 1.0, 1.6)), dy: 40 * (1 - easeOut(seg(t, 1.0, 1.8))), decalageCligne: 2.085,
    });
    pop();
  }

  function nuit(t) {                                           // le bleu nuit et le zellige (comme dans l'ouverture)
    // l'ivoire passe au bleu nuit dans l'aplat lui-même : un voile posé après coup passerait SOUS ce que peint p5.brush
    const qv = ease(seg(t, 8.5, 9.3));
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.bleuNuit, qv)); rect(-60, -60, W + 120, H + 120); pop();
    camBegin(CX, CY, 1 + .04 * ease(seg(t, 10.5, 14)));
    const app = ease(seg(t, 9.2, 11.0));
    zellige(-200, -200, W + 400, H + 400, { couleur: KH.or, pas: 200, trait: .7, apparition: app, depuisBords: true, cle: 'zA' });
    if (qv >= 1) { boilSeed('calme'); paint(ellPts(CX, CY, 430, 250, 40), { wash: KH.bleuNuit, washOp: 150, ink: null }); }
    if (t > 10.4) { boilSeed('coeur'); paint(ellPts(CX + 600, CY - 200, 9, 9, 12), { wash: KH.rouge, ink: null }); }
    glow(CX, CY, 520, KH.or, (.16 + .05 * Math.sin(t * TAU / (BEAT * 4))) * ease(seg(t, 10.2, 11.2)));
    camEnd();
  }

  function resume(t) {                                         // B : les trois objets, en bas à gauche, sous la zone du titre
    const ql = ease(seg(t, 3.8, 4.3));
    if (ql > 0) { boilSeed('ligne'); inkLine([[150, 905], [lerp(150, 720, ql * .5), 906], [lerp(150, 720, ql), 905]], 1.2, KH.or, 'ink', .5); }
    const pop_ = (t0, x, y, dessin) => {
      const q = seg(t, t0, t0 + .5); if (q <= 0) return;
      const s = backOut(q);
      push(); translate(x, y); scale(s); translate(-x, -y); dessin(); pop();
    };
    pop_(4.0, 240, 800, () => medaille(240, 790, 30, { rot: spring(t, 4.5, 4, 8) * .25, cle: 'rMed' }));
    pop_(4.8, 435, 860, () => fiche(435, 852, 62, 82, { cle: 'rFiche' }));
    pop_(5.6, 625, 858, () => etoileIA(625, 858, 34, { t, eclat: .4, cle: 'rIA' }));
  }

  function scene(t) {
    if (t < 8.5) {
      // A–B : la lumière (or pâle → ivoire), la porte, le résumé
      push(); noStroke(); fill(mixCol(mixCol(KH.or, KH.ivoire, .6), KH.ivoire, ease(seg(t, 0, 1.0)))); rect(-60, -60, W + 120, H + 120); pop();
      porte(t, 1);
      resume(t);
      return;
    }
    // C–D : la nuit revient ; l'ivoire s'efface autour de la porte, qui rétrécit et s'éloigne
    nuit(t);
    if (t < 8.9) resume(t);
    const k = lerp(1, .0, easeIn(seg(t, 8.6, 10.3)));
    if (k > .02) porte(t, k);
    // D : fondu au bleu nuit
    const qf = ease(seg(t, 13.0, 14.0));
    if (qf > 0) { push(); noStroke(); const c = color(KH.bleuNuit); c.setAlpha(255 * qf); fill(c); rect(-60, -60, W + 120, H + 120); pop(); }
  }

  LOOPS['v1-05-conclusion'] = scene;
  LOOPS['v1-05-conclusion'].len = 14;
})();
