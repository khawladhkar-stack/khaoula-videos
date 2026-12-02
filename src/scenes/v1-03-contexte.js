// v1-03-contexte.js : sans contexte (gauche, essai A) / avec contexte (droite, essai C), 18 s.
// Storyboard : storyboards/v1-03-contexte.md
//   A 0–3 s     filet or, deux arches, même rapport et même IA des deux côtés      (titres : haut des arches)
//   B 3–9 s     la cause : à droite le fil trouve son paragraphe ; à gauche il retombe (contour rouge)
//   C 9–15 s    le découpage : à gauche 4 fiches pour 2 places, à droite 2 qui s'emboîtent (chiffres : sous les arches)
//   D 15–18 s   la gauche s'éteint, l'arche de droite s'ouvre en grand                (titre : centre)
// Voix seule (pas de narratrice).  node render.mjs --loop=v1-03-contexte --clip --out=out/v1-03-contexte.mp4
(() => {
  const COTES = [{ cx: 480, ctx: false, cle: 'g' }, { cx: 1440, ctx: true, cle: 'd' }];
  const ARC = { w: 820, h: 960, base: H + 40 };
  const FW = 150, FH = 200;                                    // taille des fiches

  // un fil or d'un point a vers un point b, tracé jusqu'à k (0..1), avec une ondulation et une chute possibles
  function fil(a, b, k, o = {}) {
    if (k <= 0) return null;
    const P = [], n = 26, onde = o.onde || 0, chute = o.chute || 0;
    for (let i = 0; i <= n; i++) {
      const q = i / n;
      let x = lerp(a[0], b[0], q), y = lerp(a[1], b[1], q) - Math.sin(q * Math.PI) * 90;
      x += onde * Math.sin(q * 9 + T * 6) * 22 * q;
      y += chute * q * q * 260;
      P.push([x, y]);
    }
    const m = Math.max(2, Math.ceil(P.length * k));
    boilSeed(o.cle || 'fil');
    inkLine(P.slice(0, m), 2.2, KH.or, 'ink', .5);
    return P[m - 1];
  }

  function cote(t, c) {
    const { cx, ctx, cle } = c, ouv = ease(seg(t, 1.0, 2.0));
    const RAP = { x: cx - 230, y: 760, w: 140, h: 190 }, IA = { x: cx - 30, y: 430, r: 66 };
    const F1 = { x: cx + 200, y: 690 };                         // fiche du résultat 1
    if (ouv <= 0) return;

    // ----- le rapport (résultat 1 puis résultat 2) -----
    const sortB = easeIn(seg(t, 9.0, 9.6));                     // ce qui appartient à B glisse vers le bas
    const qr = easeOut(seg(t, 2.0, 2.8));
    if (sortB < 1 && t >= 2.0) rapport(RAP.x, lerp(RAP.y - 150, RAP.y, qr) + sortB * 1000, RAP.w, RAP.h, { ouvert: ease(seg(t, 2.5, 3.0)), cle: cle + 'r1' });
    const qr2 = easeOut(seg(t, 9.2, 9.9));
    if (qr2 > 0) {
      push(); const y2 = lerp(RAP.y - 700, RAP.y, qr2);
      rapport(RAP.x, y2, RAP.w, RAP.h, { ouvert: ease(seg(t, 9.6, 10.0)), cle: cle + 'r2' });
      pop();
    }

    // ----- l'étoile IA (plus brillante avec le contexte) -----
    const eclat = ctx ? ease(seg(t, 3.6, 4.4)) : .12;
    etoileIA(IA.x, IA.y, IA.r * easeOut(seg(t, 2.2, 3.0)), { t, eclat, cle: cle + 'ia' });

    // ----- B : le parchemin du contexte, à droite seulement -----
    if (ctx) {
      const qp = seg(t, 3.0, 3.4), qd = seg(t, 3.2, 3.6), qe = seg(t, 3.6, 4.2);
      if (t > 3.0 && qe < 1) {
        const py = lerp(lerp(-80, IA.y - 190, easeOut(qp)), IA.y, easeIn(qe)), s = 1 - .85 * easeIn(qe);
        push(); translate(IA.x, py); scale(s); translate(-IA.x, -py);
        parchemin(IA.x, py, 110, { deroule: ease(qd), cle: cle + 'parch' });
        pop();
      }
    }
    // la fiche du résultat 1
    const qf = seg(t, 4.2, 5.2);
    if (qf > 0 && sortB < 1) {
      const p = arcPt([IA.x, IA.y], [F1.x, F1.y], 90, easeOut(qf)), s = lerp(.3, 1, easeOut(qf));
      const erreur = !ctx && t > 7.8 ? 1 : undefined;
      fiche(p[0], p[1] + sortB * 1000, FW * s, FH * s, { erreur, cle: cle + 'f1' });
    }
    // le fil de la cause (bande 1)
    if (sortB < .05) {
      const a = [F1.x - FW * .41, F1.y - FH * .24 + FH * .17], b = [RAP.x + RAP.w * .15, RAP.y - RAP.h * .05];
      if (ctx) {
        const k = ease(seg(t, 5.2, 6.4)), bout = fil(a, b, k, { cle: cle + 'fil' });
        if (k >= 1) { boilSeed(cle + 'cercle'); paint(ellPts(b[0], b[1], 26, 10, 18), { ink: KH.or, sw: 2 }); }
      } else {
        const k = ease(seg(t, 6.6, 7.3)), onde = seg(t, 6.9, 7.5) * (1 - seg(t, 7.5, 7.7)), chute = ease(seg(t, 7.5, 8.2));
        fil(a, [b[0], b[1] - 70], k, { onde, chute, cle: cle + 'fil' });   // il vise au-dessus, cherche, puis retombe
      }
    }

    // ----- C : le découpage -----
    const places = [[cx + 110, 690], [cx + 280, 690]];
    const qv = ease(seg(t, 9.6, 10.2));
    if (qv > 0) places.forEach((p, i) => ficheVide(p[0], p[1], FW * .95, FH * .95, {
      allume: ctx ? ease(seg(t, 13.2, 13.8)) : 0, cle: cle + 'v' + i,
    }));
    const nb = ctx ? 2 : 4, t0 = ctx ? 12.0 : 10.0, pas = ctx ? .6 : .5;
    for (let i = 0; i < nb; i++) {
      const q = seg(t, t0 + i * pas, t0 + i * pas + .55); if (q <= 0) continue;
      const enTrop = i >= 2;
      let fin = enTrop ? [cx + 195, 470 + (i - 2) * 30] : places[i];
      let p = arcPt([IA.x, IA.y], fin, 80, easeOut(q)), s = lerp(.3, .95, easeOut(q));
      if (enTrop) {                                             // les fiches en trop : bordées de rouge, puis elles glissent hors de l'arche
        const qo = easeIn(seg(t, 11.7 + (i - 2) * .15, 12.3 + (i - 2) * .15));
        p = [p[0] + qo * 60 * (i === 2 ? -1 : 1), p[1] + qo * 1000];
      }
      fiche(p[0], p[1], FW * s, FH * s, { enTrop: enTrop && q >= 1, cle: cle + 'c' + i });
    }
  }

  function scene(t) {
    // fond bleu nuit en aplat uni (voir v1-01 : plus fiable que p5.brush pour un grand fond)
    push(); noStroke(); fill(KH.bleuNuit); rect(-60, -60, W + 120, H + 120); pop();
    // le filet or vertical (0–1 s)
    const qf = ease(seg(t, 0, 1.0));
    if (qf > 0) { boilSeed('filet'); inkLine([[W / 2, -10], [W / 2 + 1, lerp(-10, H + 10, qf * .5)], [W / 2, lerp(-10, H + 10, qf)]], 1.6, KH.or, 'ink', .5); }
    // les deux arches ivoire qui s'ouvrent (elles grandissent depuis leur pied)
    const ouv = ease(seg(t, 1.0, 2.0));
    COTES.forEach(({ cx, ctx, cle }) => {
      if (ouv <= 0) return;
      boilSeed('arche' + cle);
      paint(archePts(cx, ARC.base, ARC.w * lerp(.2, 1, ouv), ARC.h * ouv), { wash: KH.ivoire, ink: null });
      arche(cx, ARC.base, ARC.w * lerp(.2, 1, ouv), ARC.h * ouv, { trait: 1.4, double: 12, clous: ouv >= 1, cle: 'cadre' + cle });
      if (ctx) glow(cx, 520, 520, KH.or, .12 * ouv);
    });
    COTES.forEach(c => cote(t, c));

    // ----- D : la gauche s'éteint, l'arche de droite s'ouvre en grand -----
    const ql = ease(seg(t, 15.0, 16.2));
    if (ql > 0) { push(); noStroke(); const c = color(KH.bleuNuit); c.setAlpha(225 * ql); fill(c); rect(-10, -10, W / 2 + 4, H + 20); pop(); }
    const qg = ease(seg(t, 16.2, 17.6));
    if (qg > 0) {
      const s = lerp(1, 4.2, qg), cx = lerp(1440, W / 2, qg);
      boilSeed('grande');
      paint(archePts(cx, ARC.base + (s - 1) * 900, ARC.w * s, ARC.h * s), { wash: KH.ivoire, ink: null });
      const qp = ease(seg(t, 16.6, 17.4));
      if (qp > 0) { glow(W / 2, H / 2, 300, KH.or, .3 * qp); parchemin(W / 2, H / 2 + (1 - qp) * 40, 170, { deroule: 1, cle: 'parchFin' }); }
    }
  }

  LOOPS['v1-03-contexte'] = scene;
  LOOPS['v1-03-contexte'].len = 18;
})();
