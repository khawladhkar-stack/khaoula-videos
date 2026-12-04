// v3-01-ouverture.js : ouverture de la vidéo 3 (13 s). Storyboard : storyboards/v3-01-ouverture.md
//   A 0–2,6 s   le zellige or renaît sur le bleu nuit, une arche se trace puis s'ouvre sur l'ivoire (titre « La Tunisie » au centre, au montage)
//   B 2,6–11 s  la narratrice salue ; la carte de la Tunisie se trace au fil d'or ; montagne, vague, dune ; point rouge sur Tunis
//   C 11–13 s   la petite montagne s'éclaire, la caméra plonge dedans (vers le clip du nord)
// Voix : assets/voix/v3-01.m4a à partir de 3,0 s (en attendant le fichier : voixFactice()).
(() => {
  const CX = 960, CY = 540;
  const ARCHE = { w: 420, h: 600, base: 840 };
  const CARTE = { x: 330, y: 185, h: 780 };                    // la carte, à gauche ; le haut (titre) reste libre
  const echelle = (P, s) => P.map(([x, y]) => [CX + (x - CX) * s, CY + (y - CY) * s]);
  const MONT = carteXY(8.85, 36.45, CARTE), VAGUE = carteXY(11.55, 35.4, CARTE), DUNE = carteXY(9.35, 31.6, CARTE);
  const TUNIS = carteXY(10.18, 36.8, CARTE);

  // ----- A : la nuit, le zellige, l'arche qui s'ouvre -----
  function nuit(t) {
    push(); noStroke(); fill(KH.bleuNuit); rect(-60, -60, W + 120, H + 120); pop();   // aplat uni (voir v1-01)
    camBegin(CX, CY, 1 + .05 * ease(seg(t, 0, 2.6)));
    const app = easeOut(seg(t, .2, 1.4));
    zellige(-200, -200, W + 400, H + 400, { couleur: KH.or, pas: 200, trait: .7, apparition: app, cle: 'z3' });
    boilSeed('calme');
    paint(ellPts(CX, CY, 430, 250, 40), { wash: KH.bleuNuit, washOp: 150, ink: null });   // centre calme pour le titre
    if (t > 1) { boilSeed('coeur'); paint(ellPts(CX - 600, CY + 200, 9, 9, 12), { wash: KH.rouge, ink: null }); }
    glow(CX, CY, 520, KH.or, .16 * app);
    const trace = ease(seg(t, 1.4, 2.0)), k = ease(seg(t, 2.0, 2.6)), s = lerp(1, 6.2, Math.pow(k, 1.6));
    if (k > 0) { boilSeed('ouverture'); paint(echelle(archePts(CX, ARCHE.base, ARCHE.w, ARCHE.h), s), { wash: KH.ivoire, ink: null }); }
    if (trace > 0 && s < 2.5) {
      const b = CY + (ARCHE.base - CY) * s;
      arche(CX, b, ARCHE.w * s, ARCHE.h * s, { trace, trait: 1.4, double: k > 0 ? 0 : 10, clous: k === 0 && trace >= 1, cle: 'archeA' });
    }
    camEnd();
  }

  // un signe qui apparaît avec un petit rebond (0,6 s)
  const rebond = q => q <= 0 ? 0 : 1 + .25 * Math.sin(q * Math.PI) * (1 - q);

  // ----- B + C : la lumière, la narratrice, la carte, la plongée -----
  function jour(t) {
    const p = ease(seg(t, 11.6, 13.0));                                   // C : plongée dans la montagne
    const zoom = lerp(1, 9, Math.pow(p, 2.2));
    const cx = lerp(CX - 20 * ease(seg(t, 2.6, 11)), MONT[0], ease(seg(t, 11.0, 12.4)));
    const cy = lerp(CY, MONT[1], ease(seg(t, 11.0, 12.4)));
    camBegin(cx, cy, zoom);
    boilSeed('ivoire');
    paint(rectPts(-200, -200, W + 400, H + 400), { wash: KH.ivoire, ink: null });
    arche(1350, H + 40, 1000, 1000, { trace: ease(seg(t, 2.6, 3.6)), trait: 1.6, double: 16, clous: true, cle: 'cadre' });

    // la carte se trace du nord vers le sud (4,0–7,0 s)
    carteTunisie({ ...CARTE, trace: ease(seg(t, 4.0, 7.0)), trait: 2.6, cle: 'carte3' });
    // les trois visages du pays (7,0–9,5 s), puis Tunis en rouge (9,5 s)
    const qM = seg(t, 7.0, 7.6), qV = seg(t, 7.8, 8.4), qD = seg(t, 8.6, 9.2);
    const eclat = .25 * ease(seg(t, 11.0, 11.6));                        // la montagne s'éclaire avant la plongée
    if (qM > 0) { boilSeed('mont'); signeMontagne(MONT[0], MONT[1], 46 * rebond(qM), mixCol(KH.or, KH.bleuNuit, .15 - eclat), 2.2); }
    if (eclat > 0) glow(MONT[0], MONT[1], 90, KH.or, eclat);
    if (qV > 0) { boilSeed('vague'); signeVague(VAGUE[0], VAGUE[1], 40 * rebond(qV), KH.nuance('bleuNuit', 'ivoire', .25), 2.2); }
    if (qD > 0) { boilSeed('dune'); signeDune(DUNE[0], DUNE[1], 48 * rebond(qD), KH.or, 2.2); }
    const qT = seg(t, 9.5, 10.0);
    if (qT > 0) { boilSeed('tunis'); paint(ellPts(TUNIS[0], TUNIS[1], 9 * rebond(qT), 9 * rebond(qT), 12), { wash: KH.rouge, ink: null }); }

    // la narratrice : entre à 2,6 s, parle dès 3,0 s, sort en fondu pendant la plongée
    narratriceImage(1350, H + 70, 1000, {
      t, bouche: parleVoix(t, 'v3-01', 3.0), decalageCligne: 1.9,
      alpha: ease(seg(t, 2.6, 3.2)) * (1 - ease(seg(t, 11.2, 11.9))), dy: 40 * (1 - easeOut(seg(t, 2.6, 3.4))),
    });
    camEnd();
  }

  //   node render.mjs --loop=v3-01-ouverture --clip --out=out/v3-01-ouverture.mp4
  LOOPS['v3-01-ouverture'] = t => (t < 2.6 ? nuit(t) : jour(t));
  LOOPS['v3-01-ouverture'].len = 13;
})();
