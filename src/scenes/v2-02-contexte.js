// v2-02-contexte.js : le contexte (vidéo 2, 20 s). Storyboard : storyboards/v2-02-contexte.md
//   A 0–5 s     pluie de feuilles : Clawd en attrape trop, la pile vacille sur sa tête (« ? », sueur)
//   B 5–12 s    la grande feuille CLAUDE.md (bord or, petite arche) descend ; tout s'arrête ; Clawd lit, ampoule,
//               et range quatre feuilles dans le classeur (« le public, le style, les couleurs, la langue »)
//   C 12–20 s   la caméra glisse vers le carnet du journal : lignes et coches, une tache (l'erreur), une correction ;
//               les pages tournent, le carnet se ferme, quatre points de couleur sur la couverture (vers le clip 3)
// Clawd garde ses couleurs (exception de CLAUDE.md). Pas de narratrice. Voix : assets/voix/v2-02.m4a dès 1,0 s (au montage).
(() => {
  const SOL = 900, U = 30, CLX = 1150;
  const CLASSEUR = [640, 830], CARNET = [2860, 700];
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const fond = () => { push(); noStroke(); fill(KH.ivoire); rect(-400, -200, W + 2400, H + 400); pop(); };

  function feuille(x, y, s, rot, grande) {
    push(); translate(x, y); rotate(rot); noStroke();
    fill(mixCol(KH.encre, KH.ivoire, .85)); rect(-s * .5 + 4, -s * .65 + 5, s, s * 1.3, 4);
    fill(IVOIRE_F); rect(-s * .5, -s * .65, s, s * 1.3, 4);
    if (grande) {
      noFill(); stroke(KH.or); strokeWeight(s * .03); rect(-s * .44, -s * .59, s * .88, s * 1.18, 3);
      beginShape(); archePts(0, -s * .3, s * .26, s * .26).forEach(([a, b]) => vertex(a, b)); endShape(CLOSE);
    }
    stroke(KH.or); strokeWeight(Math.max(1.5, s * .035));
    const y0 = grande ? -s * .12 : -s * .45;
    for (let i = 0; i < (grande ? 5 : 6); i++) { const yy = y0 + i * s * .14; line(-s * .32, yy, s * (i % 3 === 2 ? .05 : .32), yy); }
    pop();
  }
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };

  // le classeur : boîte bleu nuit à quatre onglets de couleur ; n = feuilles déjà rangées
  function classeur(x, y, n, app) {
    if (app <= 0) return;
    push(); translate(x, y); scale(backOut(app)); noStroke();
    const ong = [KH.bleuNuit, KH.or, mixCol(KH.ivoire, KH.or, .25), '#D97757'];
    ong.forEach((c, i) => { fill(c); rect(-130 + i * 66, -150 - (i < n ? 12 : 0), 56, 40, 6); });
    for (let i = 0; i < n; i++) { fill(IVOIRE_F); rect(-115 + i * 4, -140 + i * 3, 230, 60, 3); }
    fill(KH.bleuNuit); rect(-150, -120, 300, 150, 8);
    stroke(KH.or); strokeWeight(3); noFill(); rect(-138, -108, 276, 126, 6);
    pop();
  }

  // les feuilles de la pluie : position à l'instant t (figées dès 5,2 s, puis rangées une à une à partir de 8,5 s)
  const N = 14;
  function pluie(i, t) {
    const t0 = hash(i * 2.3) * 3.2, tf = Math.min(t, 5.2), u = seg(tf, t0, t0 + 3.4);
    const h = hash(i * 1.1), x = (h < .5 ? 220 + h * 2 * 700 : 1380 + (h - .5) * 2 * 420) + 50 * Math.sin(u * 6 + i), y = lerp(-120, 980, u);
    return { x, y, r: .7 * Math.sin(u * 5 + i), vis: u > 0 && u < 1 };
  }

  LOOPS['v2-02-contexte'] = t => {
    const glisse = ease(seg(t, 12.0, 13.2));
    camBegin(lerp(960, 2480, glisse), 540, 1);
    fond();
    const arret = ease(seg(t, 5.0, 5.4));                  // la grande feuille fige tout

    // ---- Clawd ----
    const keys = [[0, 'excited'], [1.6, 'confused'], [3.2, 'scared'], [6.4, 'thinking'], [8.0, 'idea'], [8.5, 'determined'],
                  [12.0, 'happy'], [13.2, 'determined'], [14.1, 'surprised'], [14.8, 'relieved'], [16.2, 'proud']];
    let o = { ...emotions(t, keys), boilKey: 'clawd' };
    let x = CLX;
    if (t < 5) {                                            // petits pas affolés à gauche et à droite
      const v = seg(t, 2.5, 5) * (1 - arret);
      x += 70 * Math.sin(t * 3.2) * v; o.rot = (o.rot || 0) + .08 * Math.sin(t * 5) * v;
    }
    if (t >= 6.4 && t < 8.0) { o.lookY = -.8; o.lookX = -.7 + 1.4 * frac((t - 6.4) / .8); o.aL = 1.3; o.aR = 1.3; }
    if (t >= 8.5 && t < 12) { o.lookX = -.9; const k = frac((t - 8.5) / .7); o.aL = .3 + .9 * Math.sin(k * Math.PI); }
    const s = stroll(t, 12.0, 13.2, CLX, 2330, U);
    if (t >= 12) { x = s.x; if (t < 13.2) o = { ...o, walk: s.walk, view: s.view, flip: s.flip, dy: (o.dy || 0) + s.dy }; }
    if (t >= 13.2 && t < 16.0) { o.lookX = .9; o.lookY = .4; o.armR = pinceau; o.aR = .3 + .25 * Math.sin(t * 9); }
    if (t >= 18.4 && t < 19.4) { const tk = take(t, 18.6, .6); o.sq = (o.sq || 0) + tk.sq; o.dy = (o.dy || 0) + tk.dy; }
    clawd(x, SOL, U, o);

    // ---- A : la pluie (et la pile de travers sur sa tête) ----
    const pile = Math.floor(5 * seg(t, 1.2, 4.6));
    for (let i = 0; i < N; i++) {
      if (t > 8.5 && i < 4) continue;                         // les quatre premières vont au classeur
      const p = pluie(i, t); if (!p.vis || t > 12) continue;
      feuille(p.x, p.y, 70, p.r, false);
    }
    if (t < 6.4) for (let i = 0; i < pile; i++) {
      const vac = .12 * Math.sin(t * 4 + i) * (1 - arret);
      feuille(x + (i - 2) * 6 + 20 * Math.sin(t * 3 + i) * (1 - arret), SOL - 8 * U - 75 - i * 12, 80, -.2 + .1 * i + vac, false);
    }

    // ---- B : la grande feuille, le classeur ----
    if (t >= 5.0 && t < 12.5) {
      const q = easeOut(seg(t, 5.0, 6.5));
      glow(CLX, lerp(-100, SOL - 8 * U - 170, q), 260, KH.or, .3 * (1 - ease(seg(t, 8.0, 9.0))));
      feuille(CLX, lerp(-200, SOL - 8 * U - 170, q), 200, .08 * Math.sin(t * 2) * (1 - q), true);
    }
    // la pile de la tête s'envole d'abord (6,4–7,2), puis quatre feuilles se rangent
    if (t >= 6.4 && t < 7.4) for (let i = 0; i < 5; i++) {
      const q = ease(seg(t, 6.4 + i * .1, 7.2 + i * .1));
      feuille(lerp(x + (i - 2) * 6, CLASSEUR[0], q), lerp(SOL - 8 * U - 75 - i * 12, CLASSEUR[1] - 120, q) - 120 * Math.sin(q * Math.PI), lerp(80, 30, q), -.2 + .1 * i + q * 2, false);
    }
    const rangees = t < 8.5 ? 0 : Math.min(4, Math.floor((t - 8.5) / .7 + 1e-6) + (t >= 8.5 + .6 ? 0 : 0));
    classeur(CLASSEUR[0], CLASSEUR[1], rangees + (t >= 7.2 ? 0 : 0), ease(seg(t, 6.2, 6.8)));
    for (let i = 0; i < 4; i++) {
      const t0 = 8.5 + i * .7, q = ease(seg(t, t0, t0 + .6)); if (q <= 0 || q >= 1) continue;
      const p = pluie(i, 5.2);
      feuille(lerp(p.x, CLASSEUR[0], q), lerp(p.y, CLASSEUR[1] - 130, q) - 100 * Math.sin(q * Math.PI), lerp(70, 40, q), lerp(p.r, 0, q), false);
    }

    // ---- C : le journal ----
    if (t > 11.8) carnet(t);
    camEnd();
  };

  function carnet(t) {
    const [cx, cy] = CARNET;
    push(); noStroke(); fill(mixCol(KH.or, KH.encre, .35)); rect(cx - 330, cy + 150, 660, 26, 6); rect(cx - 300, cy + 176, 24, 160); rect(cx + 276, cy + 176, 24, 160); pop();   // la table
    const ferme = ease(seg(t, 18.4, 19.2));
    if (ferme >= 1) {                                           // carnet fermé + palette sur la couverture
      push(); noStroke(); fill(KH.bleuNuit); rect(cx - 150, cy - 190, 300, 340, 10);
      stroke(KH.or); strokeWeight(5); line(cx - 130, cy - 190, cx - 130, cy + 150); noStroke();
      [KH.bleuNuit, KH.or, KH.ivoire, KH.rouge].forEach((c, i) => {
        const k = backOut(seg(t, 19.2 + i * .15, 19.6 + i * .15)); if (k <= 0) return;
        fill(KH.or); circle(cx - 66 + i * 52, cy - 20, 38 * k); fill(c); circle(cx - 66 + i * 52, cy - 20, 30 * k);
      });
      pop(); return;
    }
    const lw = 300 * (1 - ferme);                               // la page de droite se rabat
    push(); noStroke(); fill(KH.bleuNuit); rect(cx - 320, cy - 200, 320 + lw + 20, 360, 10);
    fill(IVOIRE_F); rect(cx - 300, cy - 185, 290, 330, 4); if (lw > 10) rect(cx + 10, cy - 185, lw - 10, 330, 4);
    stroke(KH.or); strokeWeight(3); line(cx, cy - 190, cx, cy + 150);
    // page de gauche : déjà pleine
    strokeWeight(4); for (let i = 0; i < 7; i++) line(cx - 270, cy - 150 + i * 42, cx - 40 - (i % 3) * 40, cy - 150 + i * 42);
    pop();
    // page de droite : on écrit (13,2–16)
    const flip = seg(t, 16.0, 18.2), page = Math.floor(flip * 4), kf = frac(flip * 4);
    if (lw > 10) {
      const L = [[13.3, true], [13.8, true], [14.3, false], [14.9, true]];
      push(); stroke(KH.or); strokeWeight(4);
      if (page === 0) L.forEach(([t0, ok], i) => {
        const k = ease(seg(t, t0, t0 + .45)); if (k <= 0) return;
        const y = cy - 150 + i * 52;
        line(cx + 40, y, cx + 40 + (180 - (i === 2 ? 60 : 0)) * k, y);
        if (ok && k >= 1) { noFill(); strokeWeight(5); beginShape(); vertex(cx + 240, y - 2); vertex(cx + 252, y + 10); vertex(cx + 274, y - 16); endShape(); strokeWeight(4); }
      });
      else for (let i = 0; i < 6; i++) line(cx + 40, cy - 150 + i * 42, cx + 230 - (i % 2) * 50, cy - 150 + i * 42);
      pop();
      // la tache (14,1 s) : l'erreur ; elle reste visible, la correction est en dessous
      const tc = backOut(seg(t, 14.1, 14.5));
      if (page === 0 && tc > 0) { push(); noStroke(); fill(KH.encre); ellipse(cx + 190, cy - 46, 34 * tc, 26 * tc); circle(cx + 214, cy - 30, 9 * tc); circle(cx + 168, cy - 60, 7 * tc); pop(); }
      // une page qui tourne
      if (flip > 0 && flip < 1) { push(); noStroke(); fill(mixCol(IVOIRE_F, KH.or, .15)); const w = (lw - 10) * Math.cos(kf * Math.PI); rect(w >= 0 ? cx + 10 : cx + 10 + w, cy - 185, Math.abs(w), 330, 4); pop(); }
    }
  }
  LOOPS['v2-02-contexte'].len = 20;
})();
