// v3-03-cote.js : la côte, de Tabarka à Djerba, puis Tunis (vidéo 3, 18 s). Storyboard : storyboards/v3-03-cote.md
//   A 0–8,5 s   travelling le long de la côte : fort de Tabarka, village blanc et porte bleue, plage et palmier de Djerba
//   B 8,5–16 s  passage par l'ivoire, puis Tunis au crépuscule : flamants roses sur le lac, Porte de France, médina
//   C 16–18 s   le soleil couchant remplit l'écran d'or (le clip du sud commence sur ce sable)
// Pas de narratrice. Voix : assets/voix/v3-03.m4a, de 0,8 à environ 15,5 s (au montage).
(() => {
  const HZ = 620;                                                  // ligne du rivage
  const MER = () => KH.nuance('bleuNuit', 'ivoire', .3);
  const voile = (a, col = KH.ivoire) => {                          // aplat par-dessus l'image (fondus)
    if (a <= 0) return;
    push(); noStroke(); const c = color(col); c.setAlpha(255 * clamp(a)); fill(c); rect(-60, -60, W + 120, H + 120); pop();
  };

  // ----- A : la côte de jour -----
  function cote(t) {
    const px = t * 240;                                            // la caméra avance vers la droite
    push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
    crete(470, 120, 11, px * .35, mixCol(KH.or, KH.ivoire, .62), { cle: 'cote' });   // collines au loin
    crete(560, 70, 12, px * .7, mixCol(KH.or, KH.ivoire, .45), { cle: 'cote' });
    fort(780 - px, HZ + 20, 330, { cle: 'tabarka' });
    villageBlanc(1750 - px, HZ - 10, 760, { cle: 'sidibou' });
    porteBleue(1900 - px, HZ - 50, 110, 200, { cle: 'porteSBS' });
    // la mer, puis la plage de Djerba et son palmier
    boilSeed('merA');
    paint(rectPts(-60, HZ, W + 120, H), { wash: MER(), ink: null });
    vagues(-40, W + 40, HZ + 50, { t, cle: 'vaguesA' });
    const bx = 2650 - px;
    if (bx < W + 400) {
      boilSeed('plage');
      const S = []; for (let i = 0; i <= 12; i++) { const u = i / 12; S.push([bx - 260 + u * 1400, HZ + 4 + Math.sin(Math.min(u * 2.2, 1) * Math.PI / 2) * 150]); }
      paint([[bx - 260, HZ - 2], ...S, [bx + 1140, HZ - 2]], { wash: mixCol(KH.or, KH.ivoire, .5), ink: null });
      palmier(bx + 120, HZ + 90, 380, 1, { cle: 'djerba', vent: Math.sin(t * 1.5) });
      palmier(bx + 330, HZ + 70, 300, 1, { cle: 'djerba2', vent: Math.sin(t * 1.5 + 1), courbe: -.1 });
    }
    // l'oiseau du clip du nord traverse et sort par la droite
    const q = seg(t, 0, 2.5);
    if (q > 0 && q < 1) oiseau(lerp(1500, W + 120, q), lerp(260, 200, q), 36, t * 16, { cle: 'oiseauCote' });
  }

  // ----- B : Tunis au crépuscule -----
  const FLAMANTS = Array.from({ length: 9 }, (_, i) => [180 + i * 150 + hash(i * 4.1) * 50, 810 + hash(i * 2.7) * 80, 10.5 + i * .18]);
  function tunis(t) {
    const soir = ease(seg(t, 8.5, 11));
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.or, .15 + .3 * soir)); rect(-60, -60, W + 120, H + 120); pop();
    const sy = 470 + 60 * ease(seg(t, 9, 16));
    glow(1250, sy, 520, KH.or, .25 + .15 * soir);
    boilSeed('soleilT');
    paint(ellPts(1250, sy, 62, 62, 24), { wash: mixCol(KH.or, KH.ivoire, .25), ink: null });
    // la médina en silhouette sur l'autre rive, avec le minaret et la Porte de France
    const ville = mixCol(KH.bleuNuit, KH.or, .25), RIVE = 640;
    boilSeed('medina');
    for (let i = 0; i < 14; i++) {
      const x = 80 + i * 130, w = 90 + hash(i * 1.7) * 60, h = 50 + hash(i * 3.3) * 70;
      if (x > 760 && x < 1160) continue;                         // place pour la porte
      paint(rectPts(x, RIVE - h, w, h + 4), { wash: ville, ink: null });
    }
    paint(rectPts(560, RIVE - 260, 46, 262), { wash: ville, ink: null });           // minaret carré
    paint(rectPts(568, RIVE - 300, 30, 44), { wash: ville, ink: null });
    boilSeed('mur');
    paint(rectPts(780, RIVE - 150, 360, 152), { wash: ville, ink: null });           // mur de la porte
    boilSeed('ouv');
    paint(archePts(960, RIVE, 110, 125), { wash: mixCol(KH.or, KH.ivoire, .35), ink: null });
    arche(960, RIVE, 150, 150, { trace: ease(seg(t, 13.5, 15.2)), trait: 2, clous: t > 15.2, cle: 'porteFrance' });
    // le lac, qui reflète le ciel doré
    // aplat uni (pas p5.brush) : peint au pinceau, ce grand aplat disparaissait sur certaines images
    push(); noStroke(); fill(mixCol(MER(), KH.or, .2 * soir)); rect(-60, RIVE, W + 120, H); pop();
    for (let l = 0; l < 4; l++) {
      boilSeed('reflet' + l);
      inkLine([[1150 - l * 30, RIVE + 30 + l * 40], [1350 + l * 30, RIVE + 30 + l * 40]], 2, mixCol(KH.or, KH.ivoire, .3), 'inkfine', 0);
    }
    // les flamants : debout dans l'eau, puis envol en ligne vers la droite
    FLAMANTS.forEach(([x, y, t0], i) => {
      const v = ease(seg(t, t0, t0 + .8)), d = Math.max(0, t - t0);
      flamant(x + d * 260, y - Math.min(d, 4) * 110 * v, 56, v, t * 11 + i, { cle: 'fl' + i });
    });
  }

  LOOPS['v3-03-cote'] = t => {
    if (t < 9.2) { cote(t); voile(seg(t, 8.5, 9.2)); }               // passage par l'ivoire
    else { tunis(t); voile(1 - seg(t, 9.2, 9.9)); }
    if (t > 16) {                                                  // C : l'or envahit l'écran
      glow(1250, 530, 520 + 900 * ease(seg(t, 16, 18)), KH.or, .4);
      voile(ease(seg(t, 16.6, 18)), mixCol(KH.or, KH.ivoire, .15));
    }
  };
  LOOPS['v3-03-cote'].len = 18;
})();
