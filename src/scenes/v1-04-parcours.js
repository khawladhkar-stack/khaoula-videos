// v1-04-parcours.js : mon parcours (19 s). Storyboard : storyboards/v1-04-parcours.md
//   A 0–3 s      le parchemin de v1-03 s'enroule, le fil d'or part vers la droite
//   B 3–8 s      Tunisie : porte bleue, jasmin, registres, 9 étoiles (9 ans)   (titre : au-dessus du fil)
//   C 8–11 s     la médaille du CISA s'accroche au fil                         (titre : sous la médaille)
//   D 11–15 s    la mer, la nuit d'hiver au Québec, l'étoile de l'IA s'allume  (titre : en haut)
//   E 15–19 s    recul, l'audit et l'IA se nouent, une arche de lumière s'ouvre (titre : centre)
// Narratrice en petit en bas à droite.  node render.mjs --loop=v1-04-parcours --clip --out=out/v1-04-parcours.mp4
(() => {
  const Y = 600, X0 = 300, XFIN = 4000;                         // le fil, dans le monde
  const ANNEES = Array.from({ length: 9 }, (_, i) => 760 + i * 90);
  const PORTE = { x: 1010, base: 640, w: 200, h: 320 };
  const MED = { x: 1900 }, IA = { x: 3450, r: 60 }, NOEUD = { x: 2650 };

  const tete = t => kf(t, [[1.2, X0], [3, 1150], [8, 1700], [11, 2250], [15, 3750], [16, XFIN]], x => x);   // bout du fil (linéaire par morceaux)

  function camera(t) {
    const suit = Math.max(960, tete(t) - 380);
    const qE = ease(seg(t, 15, 16.2));
    return [lerp(suit, 2150, qE), lerp(560, 600, qE), lerp(1, .46, qE)];
  }

  function scene(t) {
    // fond : ivoire chaud, puis la nuit d'hiver (aplat uni, voir v1-01)
    const nuit = ease(seg(t, 11, 12.6));
    push(); noStroke(); fill(mixCol(mixCol(KH.ivoire, KH.or, .06), KH.bleuNuit, nuit)); rect(-60, -60, W + 120, H + 120); pop();
    if (nuit < .5) glow(W * .3, H * .25, 700, KH.or, .18 * (1 - nuit * 2));               // le soleil de Tunisie

    const [cx, cy, z] = camera(t);
    camBegin(cx, cy, z);
    const h = tete(t);

    // ----- B : la porte bleue, le jasmin, les registres -----
    const qp = easeOut(seg(t, 3.0, 3.7));
    if (qp > 0) {
      push(); translate(PORTE.x, PORTE.base); scale(1, qp); translate(-PORTE.x, -PORTE.base);
      porteBleue(PORTE.x, PORTE.base, PORTE.w, PORTE.h, { cle: 'porte' });
      pop();
      [[PORTE.x - 150, 300, .2], [PORTE.x - 120, 340, 1.1], [PORTE.x - 170, 360, 2]].forEach(([x, y, r], i) => {
        if (seg(t, 3.4 + i * .15, 3.8 + i * .15) > 0) { boilSeed('jas' + i); jasmin(x, y, 18 * easeOut(seg(t, 3.4 + i * .15, 3.8 + i * .15)), { rot: r, encre: mixCol(KH.or, KH.ivoire, .2), trait: .4 }); }
      });
      const qr = easeOut(seg(t, 3.5, 4.1));
      if (qr > 0) registres(1300, lerp(760, 790, 1 - qr), 170 * qr, { cle: 'registres' });
    }

    // ----- le fil d'or -----
    const qm = seg(t, 16.2, 17.4), km = ease(qm);                                      // E : la médaille et l'étoile se rejoignent
    const medX = lerp(MED.x, NOEUD.x - 30, km), iaX = lerp(IA.x, NOEUD.x + 30, km);
    if (h > X0) {
      const P = [];
      for (let x = X0; x <= Math.min(h, XFIN); x += 40) {
        // en E, le fil se resserre : la partie entre la médaille et l'étoile se replie vers le nœud
        let xx = x;
        if (km > 0 && x > MED.x && x < IA.x) xx = lerp(x, lerp(medX, iaX, (x - MED.x) / (IA.x - MED.x)), km);
        else if (km > 0 && x >= IA.x) xx = x - (IA.x - iaX);
        P.push([xx, Y + Math.sin(x * .004 + t * .8) * 10]);
      }
      // tracé en morceaux d'environ 600 px : un trait plus long que l'écran disparaît sous la caméra (défaut de p5.brush)
      for (let i = 0; i + 1 < P.length; i += 15) { const Q = P.slice(i, i + 16); if (Q.length > 1) { boilSeed('fil' + i); inkLine(Q, 2.6, KH.or, 'ink', .5); } }
    }
    // les 9 années
    ANNEES.forEach((x, i) => {
      const q = easeOut(seg(t, 4.2 + i * .36, 4.5 + i * .36)); if (q <= 0) return;
      boilSeed('an' + i);
      paint(starPts(x, Y - 2, 19 * q, .45, 8, -Math.PI / 2), { wash: KH.or, ink: null });
      if (q > .9) glow(x, Y, 40, KH.or, .15);
    });

    // ----- C : la médaille du CISA -----
    const qd = seg(t, 8.0, 9.0);
    if (qd > 0) {
      const monte = qd < .3 ? Math.sin(qd / .3 * Math.PI) * 30 : 0, tombe = easeIn(seg(qd, .3, 1));
      const ay = lerp(Y - 520, Y, tombe) - monte, bal = spring(t, 9.0, 3.5, 7) * .35 + Math.sin(t * 1.3) * .03;
      if (qd >= 1) glow(medX, Y + 140, 120, KH.or, .25 * ease(seg(t, 9.6, 10.4)));
      medaille(medX, qd >= 1 ? Y : ay, 52, { rot: qd >= 1 ? bal : 0 });
    }

    // ----- D : la mer, les toits, l'étoile de l'IA -----
    if (h > 2280) vagues(2300, Math.min(h, 2950), Y + 70, { t });
    const qt = ease(seg(t, 12.4, 13.4));
    if (qt > 0) { push(); translate(0, (1 - qt) * 120); toits(2900, 3600, 980, { cle: 'toits' }); pop(); }
    const qi = easeOut(seg(t, 13.4, 14.2));
    if (qi > 0) etoileIA(iaX, Y, IA.r * qi, { t, eclat: ease(seg(t, 14, 14.8)) * (1 - .3 * km) + .6 * ease(seg(t, 17, 17.6)) });

    // ----- E : le nœud -----
    if (km > .85) {
      boilSeed('noeud');
      paint(ellPts(NOEUD.x, Y + 6, 22, 16, 20, 0, .4), { ink: KH.or, sw: 3 });
      glow(NOEUD.x, Y, 220, KH.or, .5 * ease(seg(t, 17.2, 17.8)));
    }
    const noeudEcran = toScreen(NOEUD.x, Y);
    camEnd();

    flocons(t, 46, { alpha: ease(seg(t, 12.2, 13.2)) });

    // ----- E : l'arche de lumière remplit l'écran d'or pâle -----
    const qa = seg(t, 17.4, 19);
    if (qa > 0) {
      const s = lerp(.15, 7, easeIn(qa)), ax = lerp(noeudEcran[0], W / 2, ease(qa)), ay = lerp(noeudEcran[1], H / 2, ease(qa));
      boilSeed('archeLumiere');
      paint(archePts(ax, ay + 200 * s, 360 * s, 520 * s), { wash: mixCol(KH.or, KH.ivoire, .6), ink: null });
      if (s < 2.2) arche(ax, ay + 200 * s, 360 * s, 520 * s, { trait: 1.6, cle: 'archeL' });
    }

    // ----- la narratrice, en petit, en bas à droite -----
    const parle = t > .8 && t < 17.6 ? voixFactice(t - .8) : 0;
    narratriceImage(1730, H + 25, 380, { t, bouche: parle, alpha: ease(seg(t, .4, 1.2)) * (1 - ease(seg(t, 18.2, 19))), decalageCligne: 2.0 });

    // ----- A : le parchemin de v1-03 s'enroule et glisse vers le départ du fil (en coordonnées d'écran) -----
    const qa0 = seg(t, 0, 1.4);
    if (qa0 < 1) {
      const p = toScreenFil(qa0);
      parchemin(p[0], p[1], 170 * lerp(1, .7, qa0), { deroule: 1 - ease(seg(t, 0, 1.0)), cle: 'parchDebut' });
    }
  }
  // trajet du parchemin : du centre de l'écran (fin de v1-03) jusqu'au départ du fil
  const toScreenFil = q => [lerp(W / 2, X0 - (960 - W / 2), ease(q)), lerp(H / 2, Y - 40, ease(q))];

  LOOPS['v1-04-parcours'] = scene;
  LOOPS['v1-04-parcours'].len = 19;
})();
