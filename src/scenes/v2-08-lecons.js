// v2-08-lecons.js : les trois leçons (vidéo 2, 17 s). Storyboard : storyboards/v2-08-lecons.md
//   A 0–2,5 s     le fond passe au bleu nuit ; les trois lumières montent ; fil d'or ; trois arches se tracent
//   B 2,5–13,5 s  chaque arche s'allume : 1 contexte clair (pinceau au centre de la cible), 2 petites étapes
//                 (Clawd monte les marches, ignore le grand bloc), 3 je vérifie tout (loupe, coche) ;
//                 titres sous chaque arche, au montage
//   C 13,5–17 s   recul ; le jour se lève (voile ivoire peint au pinceau) ; une petite lumière reste au centre (clip 9)
// Même construction que v3-05-histoire. Clawd garde ses couleurs. Voix : assets/voix/v2-08.m4a dès 0,8 s (au montage).
(() => {
  const FIL = 780, AW = 330, AH = 470, U = 14;
  const ARCHES = [[480, 2.5, 6.0], [960, 6.0, 10.0], [1440, 10.0, 13.5]];
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const OR_PLEIN = mixCol(KH.or, KH.ivoire, .3);
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    pop();
  };
  const coche = (x, y, s) => { if (s <= 0) return; push(); noFill(); stroke(KH.or); strokeWeight(s * .14); strokeCap(ROUND); strokeJoin(ROUND); beginShape(); vertex(x - s * .35, y); vertex(x - s * .1, y + s * .25); vertex(x + s * .4, y - s * .3); endShape(); pop(); };
  function feuille(x, y, s, grande) {
    push(); translate(x, y); noStroke(); fill(IVOIRE_F); rect(-s * .5, -s * .65, s, s * 1.3, 3);
    if (grande) { noFill(); stroke(KH.or); strokeWeight(2); rect(-s * .42, -s * .57, s * .84, s * 1.14, 2); }
    stroke(KH.or); strokeWeight(2.5); for (let i = 0; i < 4; i++) line(-s * .28, -s * .2 + i * s * .16, s * .28, -s * .2 + i * s * .16);
    pop();
  }

  // ---- les trois petites scènes ----
  function lecon1(x, t) {                                         // contexte clair : en plein dans la cible
    const C = [x + 80, FIL - 200];
    push(); noStroke(); [[90, KH.bleuNuit], [66, IVOIRE_F], [42, KH.bleuNuit], [18, KH.or]].forEach(([r, c]) => { fill(c); circle(C[0], C[1], r * 2); }); pop();
    const lance = seg(t, 4.0, 4.6);
    const o = { ...emotions(t, [[2.5, 'determined'], [4.6, 'happy']]), boilKey: 'c1', lookX: .9, aL: 1.3 };
    if (t < 4.0) { o.aR = lerp(.2, 1.4, ease(seg(t, 3.4, 4.0))); o.armR = pinceau; }
    clawd(x - 70, FIL, U, o);
    feuille(x - 70, FIL - 160, 46, true);
    if (lance > 0) {                                              // le pinceau vole jusqu'au centre et s'y plante
      const [px, py] = arcPt([x - 60, FIL - 100], C, 60, ease(lance));
      push(); translate(px, py); rotate(lerp(-1.2, -.2, lance)); noStroke(); fill(mixCol(KH.or, KH.encre, .45)); rect(-40, -5, 40, 10, 4); fill(KH.bleuNuit); ellipse(0, 0, 18, 12); pop();
    }
    const et = backOut(seg(t, 4.6, 5.0)); if (et > 0) { glow(C[0], C[1], 80, KH.or, .5 * et); emote('spark', C[0] + 40, C[1] - 60, 26, et, t - 4.6); }
  }
  function lecon2(x, t) {                                         // petites étapes : l'escalier
    const M = 5, MW = 40, MH = 44, X0 = x - 140;
    push(); noStroke(); fill(KH.or); for (let i = 0; i < M; i++) rect(X0 + i * MW, FIL - (i + 1) * MH, MW, (i + 1) * MH);
    fill(mixCol(KH.bleuNuit, KH.ivoire, .55)); rect(x + 80, FIL - 300, 60, 300, 4); pop();   // le grand bloc
    const step = Math.min(M, Math.max(0, Math.floor((t - 6.6) / .6) + 1));
    let px = X0 - 30, py = FIL, dy = 0, sq = 0;
    if (step > 0) {
      const k = clamp((t - 6.6) / .6 - (step - 1)); const j = jump(t, 6.6 + (step - 1) * .6, 6.6 + (step - 1) * .6 + .4, 1.6);
      const x0 = step === 1 ? X0 - 30 : X0 + (step - 2) * MW + MW / 2, y0 = step === 1 ? FIL : FIL - (step - 1) * MH;
      px = lerp(x0, X0 + (step - 1) * MW + MW / 2, ease(clamp(k * 1.5))); py = lerp(y0, FIL - step * MH, ease(clamp(k * 1.5))); dy = j.dy; sq = j.sq;
    }
    const o = { ...emotions(t, [[6.0, 'determined'], [9.6, 'proud']]), boilKey: 'c2', dy, sq, lookX: t < 7 ? .9 : .3 };
    if (t > 6.2 && t < 6.6) o.lookX = 1;                          // un regard vers le grand bloc… non merci
    clawd(px, py, U, o);
  }
  function lecon3(x, t) {                                         // je vérifie tout : la loupe
    const F = [x + 20, FIL - 210];
    const o = { ...emotions(t, [[10.0, 'hopeful'], [12.2, 'relieved']]), boilKey: 'c3', aR: 1.4, aL: 1.4, lookY: -.8, lookX: .2 };
    clawd(x - 10, FIL, U, o);
    feuille(F[0], F[1], 70, false);
    const l = seg(t, 10.8, 12.0);
    if (l > 0 && l < 1) {
      const lx = F[0] - 30 + 60 * Math.sin(l * Math.PI * 1.5), ly = F[1] - 20 + 40 * l;
      push(); noFill(); stroke(KH.or); strokeWeight(6); circle(lx, ly, 60); strokeWeight(9); line(lx + 22, ly + 22, lx + 50, ly + 50); pop();
      glow(lx, ly, 40, KH.or, .25);
    }
    coche(F[0] + 40, F[1] - 50, 50 * backOut(seg(t, 12.1, 12.5)));
  }

  LOOPS['v2-08-lecons'] = t => {
    const nuit = ease(seg(t, 0, .8)), jour = ease(seg(t, 14.5, 16.5));
    push(); noStroke(); fill(mixCol(mixCol(KH.ivoire, KH.bleuNuit, nuit), KH.ivoire, jour)); rect(-60, -60, W + 120, H + 120); pop();
    // caméra : suit l'arche allumée, recule à la fin
    const actif = t < 6 ? 0 : t < 10 ? 1 : 2, dans = ease(seg(t, 2.5, 3.4)), recul = ease(seg(t, 13.5, 14.5));
    let cx = 960;
    if (t >= 2.5) { const prev = ARCHES[Math.max(0, actif - 1)][0], k = ease(seg(t, ARCHES[actif][1] - .2, ARCHES[actif][1] + .6)); cx = lerp(960, lerp(prev, ARCHES[actif][0], actif ? k : 1), dans * (1 - recul)); }
    camBegin(cx, 560, 1 + .35 * dans * (1 - recul));
    // le fil d'or et les trois lumières qui montent (A)
    const etire = ease(seg(t, .6, 1.6));
    if (etire > 0) { boilSeed('fil8'); const F = []; for (let i = 0; i <= 24; i++) F.push([960 - 900 * etire + 1800 * etire * i / 24, FIL + 6]); inkLine(F, 3.2, KH.or, 'ink', .2); }
    ARCHES.forEach(([x, t0, t1], i) => {
      const monte = ease(seg(t, 0, 1.2)), ly = lerp(560, FIL - AH * .45, monte);
      if (t < 2.6) { glow(x, ly, 120, KH.or, .5); push(); noStroke(); fill(OR_PLEIN); circle(x, ly, 22); pop(); }
      const trace = ease(seg(t, 1.0 + i * .15, 2.2 + i * .15)), allume = ease(seg(t, t0, t0 + .7));
      if (allume > 0) {
        const c = color(mixCol(KH.ivoire, KH.or, .12)); c.setAlpha(255 * allume);
        push(); noStroke(); fill(c); beginShape(); archePts(x, FIL, AW - 20, AH - 10).forEach(([a, b]) => vertex(a, b)); endShape(CLOSE); pop();
        glow(x, FIL - AH * .45, 260, KH.or, .15 * allume);
      }
      arche(x, FIL, AW, AH, { trace, trait: 2, double: 12, clous: trace >= 1, cle: 'arc8' + i, couleur: KH.or });
      if (t >= t0) [lecon1, lecon2, lecon3][i](x, Math.min(t, t1 + 3.5));
    });
    camEnd();
    // C : le jour se lève : voile ivoire peint au pinceau (il couvre aussi les traits du pinceau), puis une lumière
    const v = ease(seg(t, 14.3, 16.0));
    if (v > 0) { boilSeed('voile8'); paint(rectPts(-60, -60, W + 120, H + 120), { wash: KH.ivoire, washOp: 255 * v, ink: null }); }
    const l = ease(seg(t, 15.6, 16.6));
    if (l > 0) { glow(960, 540, 160, KH.or, .55 * l); push(); noStroke(); fill(OR_PLEIN); circle(960, 540, 26 * l); pop(); }
  };
  LOOPS['v2-08-lecons'].len = 17;
})();
