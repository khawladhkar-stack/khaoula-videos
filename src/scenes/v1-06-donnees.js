// v1-06-donnees.js : le second projet, les données de la SAAQ (20 s). Storyboard : storyboards/v1-06-donnees.md
// Au montage : après v1-03, avant v1-04 (commence et finit sur l'ivoire avec le parchemin au centre).
//   A 0–4 s      le parchemin s'envole ; une pluie de points remplit 7 colonnes      (chiffre : en haut)
//   B 4–9 s      le flot traverse 5 étapes (loupe, graphique, brosse, presse, cadre)  (titre : sous les stations)
//   C 9–16 s     le tableau de bord se construit ; une case rouge, un fil vers sa barre (titre : à gauche du cadre)
//   D 16–20 s    le tableau se range dans le parchemin, qui revient au centre
//   node render.mjs --loop=v1-06-donnees --clip --out=out/v1-06-donnees.mp4
(() => {
  const COL = { x0: 330, pas: 95, w: 66, base: 820, h: 380 };
  const ST = [1250, 1530, 1810, 2090, 2370], FY = 600;           // les 5 stations et la hauteur du flot
  const DB = { x: 3150, base: 980, w: 980, h: 860 };
  const N = 46;                                                  // nombre de points dans le flot

  function camera(t) {
    const x = kf(t, [[0, 760], [4, 760], [9, 1800], [10.5, 3150], [16, 3150]]);
    return [x, 560, 1];
  }

  function scene(t) {
    push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
    const [cx, cy, z] = camera(t);
    camBegin(cx, cy, z);

    // ----- A : la pluie et les 7 colonnes -----
    const vide = ease(seg(t, 4.0, 5.2));                          // B : les colonnes se vident dans le flot
    for (let i = 0; i < 7; i++) {
      const x = COL.x0 + i * COL.pas, hh = COL.h * (.86 + .14 * hash(i * 2.1)) * ease(seg(t, 1.0 + i * .08, 3.6 + i * .05)) * (1 - vide);
      if (hh > 4) { boilSeed('col' + i); paint(rectPts(x, COL.base - hh, COL.w, hh), { wash: mixCol(KH.ivoire, KH.bleuNuit, .55), ink: KH.bleuNuit, sw: .8 }); }
      if (vide < .9 && t > 1.0) boilSeed('socle' + i), inkLine([[x - 6, COL.base + 4], [x + COL.w + 6, COL.base + 4]], 1.2, KH.or, 'ink', 0);
    }
    if (t > .8 && t < 4.2) {                                      // gouttes qui tombent
      boilSeed('pluie');
      for (let k = 0; k < 40; k++) {
        const i = k % 7, x = COL.x0 + i * COL.pas + COL.w * hash(k * 3.7), y = lerp(-80 - 400 * hash(k), COL.base - 40, frac(t * 1.2 + hash(k * 9.1)));
        paint(ellPts(x, y, 4, 4, 8), { wash: KH.bleuNuit, ink: null });
      }
    }

    // ----- B : les 5 stations, reliées par un fil or -----
    const apSt = i => easeOut(seg(t, 4.0 + i * .12, 4.6 + i * .12)) * (1 - ease(seg(t, 15.6, 16.4)));   // elles s'effacent avant le retour du parchemin
    if (t > 4 && t < 16) { boilSeed('filSt'); inkLine([[1000, FY], [ST[0], FY + 8], [ST[4] + 160, FY]], 1.2, mixCol(KH.or, KH.ivoire, .3), 'inkfine', .5); }
    const stations = [
      () => loupe(ST[0], FY - 10, 48, { cle: 'st0' }),
      () => { boilSeed('st1'); paint(rrPts(ST[1] - 55, FY - 55, 110, 110, 10), { wash: KH.ivoire, ink: KH.bleuNuit, sw: 1 });
              [.4, .7, .5, .9].forEach((v, k) => paint(rectPts(ST[1] - 38 + k * 20, FY + 40 - 70 * v, 13, 70 * v), { wash: k === 3 ? KH.or : KH.bleuNuit, ink: null })); },
      () => brosse(ST[2], FY - 30 + Math.sin(t * 7) * 6, 90, { angle: .5 * Math.sin(t * 7), cle: 'st2' }),
      () => rouleaux(ST[3], FY, 200, { t, cle: 'st3' }),
      () => arche(ST[4], FY + 70, 120, 150, { trait: 1.2, double: 6, cle: 'st4' }),
    ];
    stations.forEach((f, i) => { const q = apSt(i); if (q <= 0) return; push(); translate(ST[i], FY); scale(q); translate(-ST[i], -FY); f(); pop(); });

    // le flot de points : actif de 4,4 à 10,2 s
    const debit = seg(t, 4.4, 5.0) * (1 - seg(t, 9.6, 10.2));
    if (debit > 0) {
      for (let k = 0; k < N; k++) {
        const p = frac(k / N + t * .32), x = lerp(950, DB.x - DB.w * .3, p);
        const gris = hash(k * 4.3) < .2;
        let y = FY + (hash(k * 1.9) - .5) * 70;
        if (x > ST[2]) {
          if (gris) { const q = clamp((x - ST[2]) / 180); if (q >= 1) continue; y -= q * 220; }   // la brosse balaie les points erronés
        }
        if (x > ST[3] + 100) y = FY - 30 + (k % 3) * 30;                                         // après la presse : rangés en 3 lignes
        const a = debit * (x < 1000 ? clamp((x - 950) / 50) : 1);
        if (a <= .05) continue;
        boilSeed('pt' + k);
        paint(ellPts(x, y, 6 * a, 6 * a, 8), { wash: gris && x < ST[2] + 180 ? mixCol(KH.ivoire, KH.encre, .35) : KH.bleuNuit, ink: null });
      }
    }

    // ----- C : le tableau de bord -----
    const qo = easeOut(seg(t, 9.0, 10.5));
    let accroches = null;
    const repli = ease(seg(t, 16.0, 17.4));                       // D : le tableau se replie et rétrécit
    if (qo > 0 && repli < 1) {
      const s = qo * lerp(1, .12, repli), py = DB.base - DB.h / 2;
      push(); translate(DB.x, py + lerp(0, -260, repli)); scale(s); translate(-DB.x, -py);
      accroches = tableauDeBord(DB.x, DB.base, DB.w, DB.h, {
        barres: seg(t, 10.5, 11.3), grille: seg(t, 11.3, 12.2), courbe: seg(t, 12.2, 13.0), rouge: ease(seg(t, 13.0, 13.6)) * (1 - repli), t, cle: 'db',
      });
      const qf = ease(seg(t, 13.3, 14.1)) * (1 - repli);
      if (qf > 0 && accroches.caseRouge && accroches.barreRouge) {
        const a = accroches.caseRouge, b = accroches.barreRouge, P = [];
        for (let i = 0; i <= 16; i++) { const q = i / 16; P.push([lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(q * Math.PI) * 120]); }
        boilSeed('filRouge'); inkLine(P.slice(0, Math.max(2, Math.ceil(P.length * qf))), 2, KH.or, 'ink', .5);
      }
      pop();
    }
    camEnd();

    // ----- parchemin : s'envole au début (A), revient au centre à la fin (D) -----
    const qa = seg(t, 0, 1.0);
    if (qa < 1) parchemin(W / 2, lerp(H / 2, -160, easeIn(seg(t, .4, 1.0))), 170, { deroule: 1 - ease(seg(t, 0, .6)), cle: 'parchA' });
    const qd = seg(t, 17.0, 18.2);
    if (qd > 0) {
      parchemin(W / 2, lerp(-160, H / 2, easeOut(qd)), 170, { deroule: ease(seg(t, 18.2, 19.0)), cle: 'parchD' });
    }

    // ----- la narratrice, en petit, en bas à droite -----
    const parle = t > .8 && t < 18.6 ? voixFactice(t - .8) : 0;
    narratriceImage(1730, H + 25, 380, { t, bouche: parle, alpha: ease(seg(t, .3, 1.1)) * (1 - ease(seg(t, 19.0, 19.8))), decalageCligne: 1.7 });
  }

  LOOPS['v1-06-donnees'] = scene;
  LOOPS['v1-06-donnees'].len = 20;
})();
