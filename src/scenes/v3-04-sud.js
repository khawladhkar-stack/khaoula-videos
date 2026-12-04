// v3-04-sud.js : le Sahara (vidéo 3, 14 s). Storyboard : storyboards/v3-04-sud.md
//   A 0–4,5 s   l'or du clip 3 se creuse en dunes (Douz) ; le vent soulève un voile de sable (titre au tiers gauche, au montage)
//   B 4,5–8,5 s la caméra passe derrière une dune : une oasis de palmiers autour d'une eau calme (Tozeur)
//   C 8,5–14 s  la nuit tombe, les étoiles apparaissent une à une ; une étoile or grandit (vers le clip de l'histoire)
// Pas de narratrice. Voix : assets/voix/v3-04.m4a, de 0,8 à environ 9,0 s (au montage).
// Les grandes surfaces (ciel, dunes) sont des aplats unis : peintes au pinceau, elles disparaissaient parfois ;
// les crêtes gardent un trait au pinceau pour le style.
(() => {
  const OR_PLEIN = mixCol(KH.or, KH.ivoire, .15);
  const DUNES = [   // base, amplitude, longueur d'onde, graine, couleur de jour
    [600, 170, 1300, 1, mixCol(KH.or, KH.ivoire, .55)],
    [720, 200, 1600, 2, mixCol(KH.or, KH.ivoire, .3)],
    [880, 230, 2000, 3, KH.or],
  ];
  const profil = (base, amp, L, g, dx) => {
    const P = [];
    for (let x = -100; x <= W + 100; x += 30) {
      // crête pointue et dissymétrique : pente douce au vent, versant raide sous le vent
      const u = ((x + dx) / L + g * .37) % 1, v = u < 0 ? u + 1 : u;
      const f = v < .7 ? Math.pow(v / .7, 1.6) : Math.pow((1 - v) / .3, .8);
      P.push([x, base - amp * f * (.75 + .25 * Math.sin((x + dx) * .002 + g))]);
    }
    return P;
  };
  const ETOILES = Array.from({ length: 70 }, (_, i) => [hash(i * 1.37) * W, hash(i * 2.91) * 520, 9.6 + hash(i * 5.3) * 2.4, 1.5 + hash(i * 7.1) * 2.5]);

  LOOPS['v3-04-sud'] = t => {
    const creuse = ease(seg(t, 0, 1.5));                       // A : les dunes sortent de l'or
    const nuit = ease(seg(t, 8.5, 10.0));                      // C : la nuit tombe
    const pan = ease(seg(t, 4.2, 6.5));                        // B : on passe derrière la dune
    const ciel = mixCol(mixCol(OR_PLEIN, KH.ivoire, creuse), KH.bleuNuit, nuit);
    push(); noStroke(); fill(ciel); rect(-60, -60, W + 120, H + 120); pop();

    // C : les étoiles, puis l'étoile qui guide
    if (nuit > 0) {
      ETOILES.forEach(([x, y, t0, r], i) => {
        const a = seg(t, t0, t0 + .6); if (a <= 0) return;
        const s = r * a * (1 + .25 * Math.sin(t * 1.7 + i));    // scintillement lent
        push(); noStroke(); fill(mixCol(KH.ivoire, KH.or, hash(i) * .6)); circle(x, y, s * 2); pop();
      });
    }

    // les dunes, du fond vers le devant ; le devant glisse plus vite (parallaxe) et s'écarte pour l'oasis
    DUNES.forEach(([base, amp, L, g, col], i) => {
      const dx = t * (8 + i * 14) + pan * (150 + i * 500);
      const P = profil(base + (1 - creuse) * 60, amp * (.3 + .7 * creuse), L, g, dx);
      const c = mixCol(mixCol(OR_PLEIN, col, creuse), mixCol(KH.bleuNuit, KH.encre, .4), nuit * (.75 + i * .08));
      push(); noStroke(); fill(c); beginShape(); P.forEach(([x, y]) => vertex(x, y)); vertex(W + 100, H + 100); vertex(-100, H + 100); endShape(CLOSE); pop();
      boilSeed('crete' + i);
      inkLine(P, 1.4, mixCol(c, KH.encre, .35), 'inkfine', .5);
      // le vent soulève un voile de sable sur les crêtes (jour seulement)
      if (nuit < 1 && creuse > .5) {
        boilSeed('voile' + i);
        const k = (t * .35 + i * .3) % 1, j = Math.floor(k * (P.length - 4)) + 2;
        const [vx, vy] = P[j];
        paint(ellPts(vx + 40, vy - 8, 90, 7, 12, .3, -.15), { wash: KH.ivoire, washOp: 120 * (1 - nuit), ink: null });
      }

      // B : l'oasis, posée entre la dune du milieu et celle du devant
      if (i === 1 && pan > 0) {
        const ox = 1250 - (1 - pan) * 900, oy = 720;
        const eau = mixCol(mixCol(KH.ivoire, KH.or, .25), KH.bleuNuit, nuit * .8);
        push(); noStroke(); fill(eau); ellipse(ox, oy, 520, 70); pop();
        boilSeed('reflet');
        inkLine([[ox - 150, oy], [ox + 150, oy]], 1.2, mixCol(KH.or, KH.ivoire, .3 + .3 * Math.sin(t * 3)), 'inkfine', 0);
        const ombre = mixCol(KH.bleuNuit, KH.encre, nuit);
        [[-200, 0, 300, .1], [-60, -10, 380, -.08], [110, 5, 330, .12], [230, 0, 270, -.1]].forEach(([dx2, dy2, h, c2], k) => {
          palmier(ox + dx2, oy + dy2 - 10, h, seg(t, 4.6 + k * .2, 5.8 + k * .2), {
            cle: 'oasis' + k, courbe: c2, vent: Math.sin(t * 1.2 + k), couleur: ombre, tronc: mixCol(mixCol(KH.or, KH.encre, .35), KH.encre, nuit),
          });
        });
      }
    });
    // l'étoile qui guide, devant tout : elle grandit jusqu'à remplir l'écran
    if (t > 11.5) {
      const g = ease(seg(t, 12.3, 14.0));
      const r = 6 + 30 * ease(seg(t, 11.5, 12.3)) + 2600 * Math.pow(g, 2.2);
      glow(960, 300, 160 + r * .8, KH.or, .35 + .3 * g);
      push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .3)); circle(960, 300, r); pop();
    }
  };
  LOOPS['v3-04-sud'].len = 14;
})();
