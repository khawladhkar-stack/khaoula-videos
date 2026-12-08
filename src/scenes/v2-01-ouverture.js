// v2-01-ouverture.js : ouverture de la vidéo 2 (16 s ; 14 s au storyboard, allongé pour la vraie voix). Storyboard : storyboards/v2-01-ouverture.md
//   A 0–2,6 s     le zellige or renaît sur le bleu nuit, une arche se trace puis s'ouvre sur l'ivoire (titre au centre, au montage)
//   B 2,6–11,5 s  la narratrice parle ; sur « Voici Claude », Clawd entre, salue, fonce avec son pinceau…
//                 et s'arrête net sur « je décide » : « ! », pinceau caché, il attend (titre en haut, au montage)
//   C 11,5–14 s   une feuille tombe, Clawd l'attrape d'un saut ; d'autres feuilles tombent (vers le clip du contexte)
// Clawd garde ses couleurs (exception de CLAUDE.md, vidéo 2 seulement). src/clawd.js n'est pas modifié.
// Voix : assets/voix/v2-01.m4a à partir de 2,8 s (voix factice tant que le fichier n'existe pas).
(() => {
  const CX = 960, CY = 540;
  const ARCHE = { w: 420, h: 600, base: 840 };
  const SOL = 940, U = 30;
  const echelle = (P, s) => P.map(([x, y]) => [CX + (x - CX) * s, CY + (y - CY) * s]);

  // ----- A : la nuit, le zellige, l'arche qui s'ouvre (comme v3-01) -----
  function nuit(t) {
    push(); noStroke(); fill(KH.bleuNuit); rect(-60, -60, W + 120, H + 120); pop();
    camBegin(CX, CY, 1 + .05 * ease(seg(t, 0, 2.6)));
    const app = easeOut(seg(t, .2, 1.4));
    zellige(-200, -200, W + 400, H + 400, { couleur: KH.or, pas: 200, trait: .7, apparition: app, cle: 'z2' });
    boilSeed('calme');
    paint(ellPts(CX, CY, 430, 250, 40), { wash: KH.bleuNuit, washOp: 150, ink: null });   // centre calme pour le titre
    glow(CX, CY, 520, KH.or, .16 * app);
    const trace = ease(seg(t, 1.4, 2.0)), k = ease(seg(t, 2.0, 2.6)), s = lerp(1, 6.2, Math.pow(k, 1.6));
    if (k > 0) { boilSeed('ouverture'); paint(echelle(archePts(CX, ARCHE.base, ARCHE.w, ARCHE.h), s), { wash: KH.ivoire, ink: null }); }
    if (trace > 0 && s < 2.5) {
      const b = CY + (ARCHE.base - CY) * s;
      arche(CX, b, ARCHE.w * s, ARCHE.h * s, { trace, trait: 1.4, double: k > 0 ? 0 : 10, clous: k === 0 && trace >= 1, cle: 'archeA' });
    }
    camEnd();
  }

  // une feuille de consignes : papier ivoire, lignes or (pas de lettres)
  function feuille(x, y, s, rot) {
    push(); translate(x, y); rotate(rot);
    noStroke(); fill(mixCol(KH.encre, KH.ivoire, .85)); rect(-s * .5 + 4, -s * .65 + 5, s, s * 1.3, 4);   // ombre légère
    fill(mixCol(KH.ivoire, '#FFFFFF', .5)); rect(-s * .5, -s * .65, s, s * 1.3, 4);
    stroke(KH.or); strokeWeight(Math.max(1.5, s * .035));
    for (let i = 0; i < 6; i++) { const yy = -s * .45 + i * s * .17; line(-s * .32, yy, s * (i === 5 ? .05 : .32), yy); }
    pop();
  }
  // le pinceau, tenu au bout du bras (repère du bras : x vers l'extérieur)
  const pinceau = (u, sw) => {                                  // au pinceau p5.brush, comme le bras (sinon il passe dessous)
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };

  function clawdA(t) {
    if (t < 7.5) return;
    // entrée (7,5–8,5), élan vers le centre (8,9–9,8), arrêt net
    const e = stroll(t, 7.5, 8.5, -250, 470, U), d = stroll(t, 8.9, 9.8, 470, 760, U);
    const x = t < 8.9 ? e.x : d.x;
    const keys = [[7.5, 'happy'], [8.7, 'determined'], [9.8, 'surprised'], [10.7, 'shy'], [12.3, 'excited']];
    let o = { ...emotions(t, keys), boilKey: 'clawd' };
    const marche = t < 8.5 ? e : t > 8.9 && t < 9.8 ? d : null;
    if (marche) o = { ...o, walk: marche.walk, view: marche.view, flip: marche.flip, dy: (o.dy || 0) + marche.dy };
    // salut (8,5–8,9) ; pinceau sorti (8,7–9,9) ; puis bras baissés, pinceau caché
    if (t > 8.45 && t < 8.95) o.aR = 1.3 + .3 * Math.sin((t - 8.45) * 25);
    if (t > 8.7 && t < 9.95) { o.aR = t < 9.0 ? lerp(1.3, .6, ease(seg(t, 8.7, 9.0))) : .6; o.armR = pinceau; }
    if (t >= 9.8 && t < 12.2) { o.lookX = .9; o.aR = -.9; o.aL = -.9; }
    const tk = take(t, 9.85, 1.1); o.sq = (o.sq || 0) + tk.sq; o.dy = (o.dy || 0) + tk.dy;
    // C : saut pour attraper la feuille
    const j = jump(t, 12.3, 12.85, 3.2); o.dy = (o.dy || 0) + j.dy; o.sq = (o.sq || 0) + j.sq;
    if (t > 12.2) { o.lookY = t < 12.6 ? -.8 : -.3; o.lookX = -.2; o.aL = 1.2; o.aR = 1.2; }
    clawd(x, SOL, U, o);
    return x;
  }

  // temps « du gag » : calé sur la vraie voix v2-01 (« Voici Claude » à 9,6 s, « je décide » à 12,8 s).
  // Le gag a été construit sur 7,5–14 s ; tw ramène le temps réel (9,7–16 s) sur ce découpage.
  const warp = t => t < 9.7 ? t - 2.2 : t < 12.7 ? 7.5 + (t - 9.7) * 2.3 / 3.0 : 9.8 + (t - 12.7) * 4.2 / 3.3;

  function jour(tr) {
    const tw = warp(tr), t = tw;
    const recul = ease(seg(t, 7.3, 8.6)), glisse = ease(seg(t, 12.8, 14));
    camBegin(lerp(CX, CX - 90, glisse), CY, lerp(1.05, 1, recul));
    push(); noStroke(); fill(KH.ivoire); rect(-200, -200, W + 400, H + 400); pop();
    arche(1350, H + 40, 1000, 1000, { trace: ease(seg(tr, 2.6, 3.6)), trait: 1.6, double: 16, clous: true, cle: 'cadre' });

    // un peu de jasmin flotte pendant qu'elle parle seule (calme)
    const jv = ease(seg(tr, 3.2, 4.2)) * (1 - ease(seg(t, 7.0, 7.8)));
    if (jv > .02) for (let i = 0; i < 5; i++) {
      boilSeed('jf' + i);
      jasmin(140 + i * 150 + 30 * Math.sin(t * .6 + i), 260 + 90 * hash(i * 3.7) + 14 * Math.sin(t * .8 + i * 2), 26 + 14 * hash(i), { rot: t * .2 + i, trait: .4, encre: mixCol(KH.or, KH.ivoire, 1 - jv * .7) });
    }

    narratriceImage(1350, H + 70, 1000, {
      t: tr, bouche: parleVoix(tr, 'v2-01', 2.8), decalageCligne: 1.9,
      alpha: ease(seg(tr, 2.6, 3.2)), dy: 40 * (1 - easeOut(seg(tr, 2.6, 3.4))),
    });

    const cx = clawdA(t);
    // C : la feuille tombe en se balançant, Clawd l'attrape (12,6 s) et la tient au-dessus de sa tête
    if (t > 11.5) {
      const q = seg(t, 11.5, 12.6);
      if (q < 1) feuille(lerp(300, cx, q) + 60 * Math.sin(q * 7), lerp(-80, SOL - 8 * U - 115 - 3.2 * U, easeOut(q)), 90, .5 * Math.sin(q * 6));
      else { const jj = jump(t, 12.3, 12.85, 3.2); feuille(cx, SOL - 8 * U - 115 + jj.dy * U, 90, -.08 + .04 * Math.sin(t * 3)); }
      // d'autres feuilles commencent à tomber (vers le clip 2)
      for (let i = 0; i < 6; i++) {
        const t0 = 12.9 + i * .18, u = seg(t, t0, t0 + 2.2); if (u <= 0) continue;
        feuille(-40 + i * 120 + 40 * Math.sin(u * 6 + i), lerp(-120, 700, u), 60 + 20 * hash(i), .6 * Math.sin(u * 5 + i));
      }
    }
    camEnd();
  }

  //   node render.mjs --loop=v2-01-ouverture --clip --out=out/v2-01-ouverture.mp4
  LOOPS['v2-01-ouverture'] = t => (t < 2.6 ? nuit(t) : jour(t));
  LOOPS['v2-01-ouverture'].len = 16;
})();
