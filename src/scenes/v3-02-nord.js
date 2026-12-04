// v3-02-nord.js : le nord, autour d'Aïn Draham (vidéo 3, 11 s). Storyboard : storyboards/v3-02-nord.md
//   A 0–4,5 s   cinq crêtes montent et s'étagent dans la brume, le soleil se lève (titre au tiers gauche, au montage)
//   B 4,5–9 s   la caméra descend dans la vallée ; trois chênes-lièges poussent au premier plan
//   C 9–11 s    un oiseau s'envole ; la caméra le suit vers la droite, où la mer apparaît (vers le clip de la côte)
// Exception de palette validée : vert olive (OLIVE, src/objets.js), seulement dans ce clip.
// Pas de narratrice. Voix : assets/voix/v3-02.m4a, de 1,0 à environ 8,0 s (au montage).
(() => {
  const N = 5;
  const VERT = mixCol(OLIVE, KH.bleuNuit, .3);
  // couleur de chaque crête : du fond (pâle, bleuté, dans la brume) au devant (vert olive soutenu)
  const couleur = i => mixCol(VERT, mixCol(KH.bleuNuit, KH.ivoire, .7), .9 * (1 - i / (N - 1)));
  const CHENES = [[420, 1.0, 5.0], [760, .8, 5.4], [1180, .9, 5.8]];   // x, taille relative, départ de la pousse

  LOOPS['v3-02-nord'] = t => {
    const descente = ease(seg(t, 4.5, 6.8));                  // B : la caméra descend
    const pan = ease(seg(t, 9.3, 11.0));                      // C : la caméra suit l'oiseau
    // ciel ivoire, lumière du matin
    push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
    const lever = ease(seg(t, .5, 4.5));
    const sx = 1320 - pan * 300, sy = 420 - lever * 150 + descente * 120;
    glow(sx, sy, 480, KH.or, .22 + .1 * lever);
    boilSeed('soleil');
    paint(ellPts(sx, sy, 58, 58, 24), { wash: mixCol(KH.or, KH.ivoire, .35), ink: null });

    // les crêtes, du fond vers le devant, avec la brume entre elles
    for (let i = 0; i < N; i++) {
      const monte = (1 - easeOut(seg(t, .1 + i * .18, 1.5 + i * .18))) * 420;
      const base = 470 + i * 105 + monte - descente * (60 + i * 70) + pan * (20 + i * 40);
      const dx = t * (6 + i * 10) + pan * (180 + i * 260);
      crete(base, 190 - i * 18, i + 1, dx, couleur(i), { cle: 'nord' });
      if (i < N - 1) {                                        // une bande de brume glisse au pied de chaque crête
        boilSeed('brume' + i);
        const bx = ((t * 18 * (i + 1) + i * 500) % (W + 900)) - 450;
        paint(ellPts(bx + W * .3, base + 40, 700, 46, 24), { wash: KH.ivoire, washOp: 110, ink: null });
      }
    }

    // B : les chênes-lièges du premier plan, posés sur la dernière crête
    const sol = H + 60 - descente * 40;
    CHENES.forEach(([x, s, t0], i) => {
      const k = seg(t, t0, t0 + 2.2);
      chenLiege(x - pan * 1400, sol, 520 * s, k, { cle: 'chene' + i, vent: 5 * Math.sin(t * 1.3 + i) });
    });

    // C : la mer entre par la droite, au-dessus des collines du devant, avec un rivage courbe et un liseré de sable
    if (pan > 0) {
      const mx = W + 420 - pan * 1000, hz = 600;
      const rive = []; for (let i = 0; i <= 10; i++) { const u = i / 10; rive.push([mx - 380 * Math.pow(1 - u, 1.6) + 30 * Math.sin(u * 7), lerp(H + 40, hz, u)]); }
      boilSeed('sable');
      paint([...rive.map(([x, y]) => [x - 26, y]), [W + 400, hz - 8], [W + 400, H + 40]], { wash: mixCol(KH.or, KH.ivoire, .55), ink: null });
      boilSeed('mer');
      paint([...rive, [W + 400, hz], [W + 400, H + 40]], { wash: KH.nuance('bleuNuit', 'ivoire', .3), ink: null });
      vagues(mx + 40, W + 60, hz + 40, { t, cle: 'merNord' });
    }
    // l'oiseau s'envole du chêne du milieu
    const q = seg(t, 9.0, 11.0);
    if (q > 0) oiseau(lerp(760 - pan * 1400 + 30, 1500, easeIn(q) * .6 + q * .4), lerp(sol - 470, 260, easeOut(q)), 36, t * 16, { cle: 'oiseauNord' });
  };
  LOOPS['v3-02-nord'].len = 11;
})();
