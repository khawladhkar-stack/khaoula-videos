// v3-07-accueil.js : l'accueil (vidéo 3, 12 s). Storyboard : storyboards/v3-07-accueil.md
//   A 0–4 s     la vapeur devient celle d'un verre de thé qui se verse (pignons) ; une main casse une brik dorée
//   B 4–10 s    l'hôte pose une assiette devant l'invité ; l'invité mange ; l'hôte revient avec la louche,
//               l'invité lève la main « non merci »… et l'hôte ressert quand même
//   C 10–12 s   des fleurs de jasmin tombent et couvrent l'écran (vers la conclusion)
// Pas de narratrice, pas de rouge. Voix : assets/voix/v3-07.m4a, de 0,6 à environ 10,5 s (au montage).
(() => {
  const NAPPE = mixCol(KH.ivoire, KH.or, .08);
  const fond = () => { push(); noStroke(); fill(NAPPE); rect(-60, -60, W + 120, H + 120); pop(); };
  const nappe = () => zellige(-100, -100, W + 200, H + 200, { pas: 260, trait: .5, couleur: mixCol(KH.or, KH.ivoire, .45), cle: 'nappe' });

  function verreThe(x, base, s, k, t) {                         // k : niveau du thé (0..1)
    const top = base - s * 1.3, P = [[x - s * .45, top], [x - s * .35, base], [x + s * .35, base], [x + s * .45, top]];
    if (k > 0) {
      const y = lerp(base, top + s * .12, k), l = lerp(.35, .44, (base - y) / (base - top));
      push(); noStroke(); fill(mixCol(KH.or, KH.encre, .15)); quad(x - s * l, y, x - s * .35, base, x + s * .35, base, x + s * l, y); pop();
      if (k > .8) { push(); noStroke(); fill(KH.ivoire); for (let i = 0; i < 7; i++) ellipse(x - s * .3 + i * s * .1, y + 3 + Math.sin(i * 2 + t) * 2, s * .07, s * .04); pop(); }   // pignons
    }
    boilSeed('verre');
    inkLine([...P, P[0]], 1.6, KH.encre, 'ink', .2);
    inkLine([[x - s * .42, top + s * .3], [x + s * .42, top + s * .3]], 1, KH.or, 'inkfine', 0);   // filet doré du verre
  }

  function brik(x, y, s, casse) {                               // triangle doré ; casse 0..1 : les deux moitiés s'écartent
    const d = s * .25 * easeOut(casse), dore = mixCol(KH.or, KH.encre, .1);
    boilSeed('brikG');
    paint([[x - s - d, y + s * .5], [x - d * .6, y - s * .55], [x - d * .6, y + s * .5]], { wash: dore, ink: mixCol(KH.or, KH.encre, .5), sw: 1.2 });
    boilSeed('brikD');
    paint([[x + d * .6, y - s * .55], [x + s + d, y + s * .5], [x + d * .6, y + s * .5]], { wash: dore, ink: mixCol(KH.or, KH.encre, .5), sw: 1.2 });
    if (casse > 0) { push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .3)); for (let i = 0; i < 8; i++) { const a = hash(i * 3.3) * TAU, r = s * (.2 + .5 * casse) * hash(i); circle(x + Math.cos(a) * r, y - s * .2 * casse + Math.sin(a) * r, 6); } pop(); }
  }

  function assiette(x, y, f) {                                  // f : quantité de nourriture (0..1)
    push(); noStroke(); fill(KH.bleuNuit); ellipse(x, y, 380, 230); fill(mixCol(KH.bleuNuit, KH.ivoire, .15)); ellipse(x, y, 300, 175); pop();
    boilSeed('filet');
    paint(ellPts(x, y, 175, 104, 30), { ink: KH.or, sw: 1.4 });
    if (f > 0) { push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .3)); ellipse(x, y, 220 * f, 120 * f); fill(mixCol(KH.or, KH.ivoire, .1)); ellipse(x - 20 * f, y - 12 * f, 110 * f, 50 * f); pop(); }
  }
  function louche(x, y, pleine) {
    push(); noStroke(); fill(mixCol(KH.or, KH.encre, .25)); rect(x, y - 8, 300, 16, 8); fill(mixCol(KH.or, KH.encre, .35)); circle(x, y, 90);
    if (pleine) { fill(mixCol(KH.or, KH.ivoire, .3)); circle(x, y, 66); } pop();
  }

  LOOPS['v3-07-accueil'] = t => {
    fond(); nappe();
    if (t < 4.3) {
      camBegin(1000, 600, 1.25);
      // A : le thé et la brik
      const k = ease(seg(t, 1.5, 3.4));
      if (t > 1.3 && t < 3.6) { boilSeed('versé'); const yb = 520 - 360 * k, F = []; for (let i = 0; i <= 12; i++) F.push([760 + Math.sin(i + t * 8) * 1.5, lerp(-60, yb, i / 12)]); inkLine(F, 7, mixCol(KH.or, KH.encre, .15), 'ink', .1); }   // filet versé de haut
      verreThe(760, 760, 260, k, t);
      vapeur(760, 380, 160, 200, t, 1 - ease(seg(t, 0, 1.4)) * .3, { cle: 'vapThe' });
      brik(1250, 680, 150, seg(t, .5, 1.3));
      if (t < 1.4) main(1250 + 260 - 120 * ease(seg(t, 0, .6)), 560, Math.PI * .85, 95, { cle: 'mainBrik' });
      camEnd();
      const v = ease(seg(t, 3.7, 4.3));                       // passage doux vers la table (fondu nappe)
      if (v > 0) { push(); noStroke(); const c = color(NAPPE); c.setAlpha(255 * v); fill(c); rect(-60, -60, W + 120, H + 120); pop(); }
      return;
    }
    // B : l'invité passe avant tout
    camBegin(960, 640, 1.3);
    const pose = easeOut(seg(t, 4.3, 5.3)), mange = seg(t, 5.6, 6.6), ressert = ease(seg(t, 8.4, 9.3));
    const f = t < 5.6 ? 1 : t < 8.4 ? 1 - mange : ressert;
    const AX = 960, AY = lerp(260, 600, pose);
    assiette(AX, AY, f);
    // la main de l'hôte, en haut : pose l'assiette, repart, revient avec la louche
    const hote = t < 5.6 ? 1 - ease(seg(t, 5.2, 5.6)) : 0;
    if (hote > 0) main(AX + 120, AY - 230 * hote - 20, Math.PI / 2, 95, { cle: 'hote', manche: KH.bleuNuit });
    const lq = ease(seg(t, 6.8, 7.6)) * (1 - ease(seg(t, 9.5, 10)));
    if (lq > 0) {
      const lx = lerp(1500, AX + 40, lq), ly = lerp(80, AY - 150, lq) + 60 * ressert * (1 - ease(seg(t, 9.2, 9.5)));
      louche(lx, ly, t < 9.2);
      main(lx + 330, ly, Math.PI, 95, { cle: 'hoteL', manche: KH.bleuNuit });
    }
    // les mains de l'invité, en bas ; la droite se lève pour dire « non merci »
    main(AX - 220, 980, -Math.PI / 2 + .25 + .1 * Math.sin(mange * 9) * (mange > 0 && mange < 1), 95, { cle: 'invG' });
    const leve = ease(seg(t, 7.4, 8.0)) * (1 - ease(seg(t, 9.4, 10)));
    main(AX + 230, lerp(980, 820, leve), lerp(-Math.PI / 2 - .25, -Math.PI / 2, leve), lerp(95, 110, leve), { cle: 'invD' });

    camEnd();
    // C : le jasmin tombe, de plus en plus près, jusqu'à couvrir l'écran
    if (t > 9.8) {
      const q = seg(t, 9.8, 12);
      for (let i = 0; i < 40 * Math.min(1, q * 1.4); i++) {
        const t0 = 9.8 + hash(i * 2.3) * 1.6, u = seg(t, t0, t0 + 1.2); if (u <= 0) continue;
        const r = lerp(18, 60 + 140 * hash(i * 5.1), u * q);
        boilSeed('jas' + i);
        jasmin(hash(i * 1.1) * W, lerp(-80, hash(i * 7.7) * H, easeOut(u)), r, { rot: hash(i) * 6 + u * 2, trait: .4, encre: mixCol(KH.or, KH.ivoire, .3) });
      }
      const v = ease(seg(t, 11.2, 12));
      if (v > 0) { push(); noStroke(); const c = color(KH.ivoire); c.setAlpha(255 * v); fill(c); rect(-60, -60, W + 120, H + 120); pop(); }
    }
  };
  LOOPS['v3-07-accueil'].len = 12;
})();
