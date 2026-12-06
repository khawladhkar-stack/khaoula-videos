// v2-07-voix-montage.js : la voix et le montage (vidéo 2, 20 s). Storyboard : storyboards/v2-07-voix-montage.md
//   A 0–7,5 s    l'onde or entre dans un appareil de mesure (aiguille) ; un fil or va jusqu'à la narratrice,
//                dont la bouche suit exactement l'onde (titre au tiers gauche, au montage)
//   B 7,5–14 s   la scène devient une vignette posée sur une frise de montage ; Clawd, chef d'orchestre, pose
//                les clips, les titres (or), les sous-titres (ivoire), la musique (bleu nuit)
//   C 14–20 s    zoom : le curseur avance, la musique se creuse sous chaque bloc de voix ; éclat or ;
//                fondu vers trois petites lumières (vers le clip 8)
// Clawd garde ses couleurs (exception de CLAUDE.md). Voix : assets/voix/v2-07.m4a dès 0,6 s (au montage).
(() => {
  const SOL = 900, U = 24;
  const APP = [640, 640], NARR = [1450, H + 40];
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };
  // une voix fabriquée : syllabes avec des pauses ; la même valeur sert aux barres, à l'aiguille et à la bouche
  const V = tt => (tt > 0 && frac(tt / 2.3) < .72) ? Math.abs(Math.sin(tt * 9.5)) * (.45 + .55 * hash(Math.floor(tt * 4.5))) : 0;

  // ---------- A ----------
  function planA(t) {
    arche(NARR[0], NARR[1], 760, 900, { trait: 1.6, double: 14, clous: true, cle: 'arche7' });
    const parle = ease(seg(t, 3.0, 3.6));
    narratriceImage(NARR[0], NARR[1] + 30, 780, { t, bouche: t > 3.5 ? V(t) : 0, decalageCligne: 1.1 });
    // l'onde : elle arrive par la gauche (0–2 s) et file vers l'appareil
    const arrive = ease(seg(t, 0, 2.0));
    push(); noStroke(); fill(KH.or);
    for (let i = 0; i < 26; i++) {
      const x = lerp(-700, 120, arrive) + i * 22; if (x > APP[0] - 90) continue;
      const v = V(t - (APP[0] - 90 - x) / 380), h = 8 + 120 * v;
      rect(x, APP[1] - h / 2, 12, h, 5);
    }
    pop();
    // l'appareil de mesure et son aiguille
    push(); noStroke(); fill(KH.bleuNuit); rect(APP[0] - 90, APP[1] - 80, 180, 150, 14);
    noFill(); stroke(KH.or); strokeWeight(4); arc(APP[0], APP[1] + 30, 120, 120, Math.PI, TAU);
    const ang = Math.PI + Math.PI * (.1 + .8 * (t > 2 ? V(t) : 0));
    strokeWeight(5); line(APP[0], APP[1] + 30, APP[0] + Math.cos(ang) * 55, APP[1] + 30 + Math.sin(ang) * 55);
    pop();
    // le fil or, de l'appareil à la bouche (il se tend de 2 à 3,5 s)
    const fil = ease(seg(t, 2.0, 3.5));
    if (fil > 0) {
      const P = []; const B = [1500, 728];
      for (let i = 0; i <= 24; i++) { const k = i / 24 * fil; P.push([lerp(APP[0] + 90, B[0], k), lerp(APP[1] - 20, B[1], k) + 90 * Math.sin(k * Math.PI) * (1 - fil * .6)]); }
      boilSeed('fil7'); inkLine(P, 3, KH.or, 'ink', .2);
      if (fil >= 1 && V(t) > .3) glow(B[0], B[1], 40, KH.or, .35 * V(t));
    }
  }

  // ---------- frise ----------
  const FX = 200, FW = 1220, SLOT = i => FX + 10 + i * 244;
  const PISTES = { titres: 290, clips: 400, voix: 530, st: 585, mus: 680 };
  const BLOCS = [[220, 560], [640, 990], [1080, 1380]];           // blocs de voix (x)
  function vignette(i, x, y, s, t) {                               // une vignette de clip (230 × 120)
    push(); translate(x, y); scale(s); noStroke(); fill(KH.or); rect(-4, -4, 238, 128, 4);
    fill(i === 0 ? KH.ivoire : i === 3 ? mixCol(KH.ivoire, KH.or, .2) : IVOIRE_F); rect(0, 0, 230, 120, 3);
    if (i === 3) { fill(mixCol(KH.or, KH.ivoire, .35)); triangle(10, 110, 80, 50, 120, 110); triangle(90, 110, 170, 40, 225, 110); }
    if (i === 4) { fill(KH.or); circle(115, 60, 90); fill(mixCol(KH.or, KH.ivoire, .45)); circle(115, 60, 70); }
    pop();
    if (i === 0) narratriceImage(x + 160 * s, y + 118 * s, 112 * s, { t, bouche: 0 });
    if (i === 0) { push(); noStroke(); fill(KH.or); for (let b = 0; b < 6; b++) { const h = 10 + 40 * V(t - b * .1); rect(x + (20 + b * 12) * s, y + (60 - h / 2) * s, 6 * s, h * s, 3); } pop(); }
    if (i === 1) arche(x + 115 * s, y + 112 * s, 60 * s, 95 * s, { trait: 1, couleur: KH.bleuNuit, cle: 'vgA' });
    if (i === 2) flamant(x + 100 * s, y + 70 * s, 50 * s, 1, t * 9, { cle: 'vgF' });
  }
  function frise(t, kTitres, kST, kMus, curseur) {
    push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .82)); rect(FX - 20, 240, FW + 40, 490, 12);
    stroke(mixCol(KH.bleuNuit, KH.ivoire, .7)); strokeWeight(2); Object.values(PISTES).forEach(y => line(FX, y + 30, FX + FW, y + 30));
    noStroke();
    // titres : barres or
    [[0, 160], [2, 120], [4, 140]].forEach(([s, w], i) => { const k = ease(seg(kTitres, i / 3, (i + 1) / 3)); if (k > 0) { fill(KH.or); rect(SLOT(s) + 20, PISTES.titres, w * k, 26, 6); } });
    // voix : petites barres or dans les blocs (toujours là dès que la frise existe)
    fill(mixCol(KH.or, KH.ivoire, .2)); BLOCS.forEach(([a, b]) => { for (let x = a; x < b; x += 14) { const h = 8 + 30 * Math.abs(Math.sin(x * .37)); rect(x, PISTES.voix + 10 - h / 2, 8, h, 3); } });
    // sous-titres : barres ivoire sous chaque bloc de voix
    BLOCS.forEach(([a, b], i) => { const k = ease(seg(kST, i / 3, (i + 1) / 3)); if (k > 0) { fill(IVOIRE_F); stroke(KH.or); strokeWeight(2); rect(a, PISTES.st, (b - a) * k, 26, 5); noStroke(); } });
    pop();
    // musique : ligne bleu nuit, qui se creuse sous la voix là où le curseur est passé
    if (kMus > 0) {
      const P = [];
      for (let x = FX; x <= FX + FW * kMus; x += 8) {
        let creux = 0;
        if (curseur > x) BLOCS.forEach(([a, b]) => { creux = Math.max(creux, clamp((x - a + 30) / 30) * clamp((b + 30 - x) / 30)); });
        P.push([x, PISTES.mus + 6 * Math.sin(x * .05 + t * 3) + 34 * ease(creux)]);
      }
      if (P.length > 1) { push(); noFill(); stroke(KH.bleuNuit); strokeWeight(6); strokeJoin(ROUND); beginShape(); P.forEach(([a, b]) => vertex(a, b)); endShape(); pop(); }
    }
    if (curseur > FX && curseur < FX + FW + 10) { push(); stroke(KH.or); strokeWeight(5); line(curseur, 260, curseur, 720); noStroke(); fill(KH.or); triangle(curseur - 14, 250, curseur + 14, 250, curseur, 270); pop(); }
  }

  LOOPS['v2-07-voix-montage'] = t => {
    push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
    const zoom = ease(seg(t, 14.0, 15.0));
    camBegin(lerp(960, 900, zoom), lerp(540, 600, zoom), lerp(1, 1.22, zoom));
    if (t < 8.0) {
      // A, puis la réduction en vignette (7,5–8,3)
      const r = ease(seg(t, 7.3, 8.0));
      if (r < 1) { push(); translate(lerp(0, SLOT(0), r), lerp(0, PISTES.clips, r)); scale(lerp(1, 230 / W, r)); planA(t); pop(); }
      if (r > 0) { push(); noStroke(); const c = color(KH.ivoire); c.setAlpha(255 * r * .6); fill(c); pop(); }
    }
    const fr = ease(seg(t, 7.4, 8.0));
    if (fr > 0) {
      push(); translate(0, 40 * (1 - fr));
      frise(t, seg(t, 9.8, 10.6), seg(t, 10.6, 11.4), seg(t, 11.4, 12.4), lerp(FX, FX + FW + 20, seg(t, 15.0, 18.5)));
      for (let i = 0; i < 5; i++) {
        const t0 = i === 0 ? 7.9 : 8.8 + (i - 1) * .25, q = seg(t, t0, t0 + .35); if (q <= 0) continue;
        const tasse = 1 - .1 * Math.sin(seg(t, t0 + .35, t0 + .6) * Math.PI);
        vignette(i, SLOT(i), lerp(-200, PISTES.clips, easeIn(q)) + (1 - tasse) * 40, 1, t);
      }
      pop();
    }
    // éclat or au bout de la frise
    const ec = seg(t, 18.5, 19.4);
    if (ec > 0 && ec < 1) glow(FX + FW, 480, 260 * ec + 60, KH.or, .6 * Math.sin(ec * Math.PI));

    // Clawd : regarde l'appareil puis la bouche (A), chef d'orchestre (B), se balance (C)
    if (t < 7.3 || t > 8.1) {
      const keys = [[0, 'thinking'], [3.6, 'excited'], [8.1, 'determined'], [10.6, 'happy'], [14, 'happy'], [18.5, 'proud']];
      const o = { ...emotions(t, keys), boilKey: 'clawd' };
      let x = 960;
      if (t < 7.3) { o.lookX = t < 3.5 ? -.8 : Math.sin(t * 2); o.lookY = -.3; }
      else {
        x = 1560; o.armR = t < 13 ? pinceau : undefined; o.lookX = -.9;
        if (t < 13) { const k = frac((t - 8.1) / .5); o.aR = .3 + 1.2 * Math.sin(k * Math.PI); o.aL = .3 + .9 * Math.sin(k * Math.PI + 1); }
        if (t >= 14 && t < 18.5) { const m = move('sway', t); o.rot = (o.rot || 0) + m.rot; o.dx = (o.dx || 0) + m.dx; }
      }
      clawd(x, SOL, U, o);
    }
    camEnd();
    // C : fondu vers trois petites lumières (vers le clip 8)
    const f = ease(seg(t, 18.9, 19.8));
    if (f > 0) {
      push(); noStroke(); const c = color(KH.ivoire); c.setAlpha(255 * f); fill(c); rect(-60, -60, W + 120, H + 120); pop();
      [560, 960, 1360].forEach((x, i) => { const k = ease(seg(t, 19.2 + i * .1, 19.8 + i * .1)); glow(x, 560, 120, KH.or, .55 * k); push(); noStroke(); fill(mixCol(KH.or, KH.ivoire, .3)); circle(x, 560, 22 * k); pop(); });
    }
  };
  LOOPS['v2-07-voix-montage'].len = 20;
})();
