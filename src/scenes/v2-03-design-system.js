// v2-03-design-system.js : le Design System (vidéo 2, 18 s). Storyboard : storyboards/v2-03-design-system.md
//   A 0–6,5 s     les quatre points du carnet deviennent des pots ; Clawd peint la palette en bandes proportionnées ;
//                 il hésite devant le rouge et n'en pose qu'une goutte (titre au tiers gauche, au montage)
//   B 6,5–13,5 s  un carreau de zellige, une arche, deux pavés de traits (police de titre, police de texte) ; coches or
//   C 13,5–18 s   recul : la planche entière ; un fil d'or vers trois cadres (vidéo 1, vidéo 3, « ? ») ;
//                 le cadre de la vidéo 1 grandit, la narratrice y apparaît (vers le clip 4)
// Clawd garde ses couleurs (exception de CLAUDE.md). Voix : assets/voix/v2-03.m4a dès 0,8 s (au montage).
(() => {
  const SOL = 960, U = 26;
  const P = { x: 700, y: 110, w: 940, h: 760 };             // la planche
  const POTS = [[1480, KH.bleuNuit, 1], [1570, KH.ivoire, 1], [1650, KH.or, .85], [1715, KH.rouge, .55]];
  const CADRES = [[2150, 260], [2150, 540], [2150, 820]];
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };
  const coche = (x, y, k) => {
    if (k <= 0) return;
    push(); noFill(); stroke(KH.or); strokeWeight(6); strokeCap(ROUND);
    const a = [x - 16, y], b = [x - 4, y + 12], c = [x + 20, y - 16], q = Math.min(1, k * 2), r = Math.max(0, k * 2 - 1);
    line(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q)); if (r > 0) line(b[0], b[1], lerp(b[0], c[0], r), lerp(b[1], c[1], r));
    pop();
  };
  // les bandes de la palette : x, largeur, couleur, début (proportions : beaucoup de bleu nuit et d'ivoire, un peu d'or, une goutte de rouge)
  const BANDES = [[760, 380, KH.bleuNuit, 2.6], [1160, 150, KH.or, 3.4], [1330, 230, KH.ivoire, 4.2], [1580, 34, KH.rouge, 5.6]];

  function planche(t) {
    const app = easeOut(seg(t, .9, 1.6));
    if (app <= 0) return;
    push(); noStroke();
    fill(mixCol(KH.encre, KH.ivoire, .88)); rect(P.x + 8, P.y + 10, P.w, P.h * app, 8);
    fill(IVOIRE_F); rect(P.x, P.y, P.w, P.h * app, 8);
    noFill(); stroke(KH.or); strokeWeight(3); rect(P.x + 16, P.y + 16, P.w - 32, P.h * app - 32, 6);
    pop();
    if (app < 1) return;
    // A : les bandes de couleur
    BANDES.forEach(([x, w, c, t0], i) => {
      const k = ease(seg(t, t0, t0 + .7)); if (k <= 0) return;
      push(); noStroke(); fill(c); rect(x, 170, w * k, 170, 4);
      if (i === 2) { noFill(); stroke(KH.or); strokeWeight(2); rect(x, 170, w * k, 170, 4); }
      pop();
    });
    // B : zellige, arche, polices, coches
    const z = ease(seg(t, 7.2, 8.2)), a = ease(seg(t, 8.2, 9.2)), f1 = ease(seg(t, 9.2, 10.1)), f2 = ease(seg(t, 10.1, 11.0));
    if (z > 0) {
      push(); noStroke(); fill(KH.bleuNuit); rect(760, 420, 240, 240, 6); pop();
      // une étoile de zellige à huit pointes (deux carrés croisés), tracée dans le carreau seulement
      push(); translate(880, 540); noFill(); stroke(KH.or); strokeWeight(3); strokeCap(ROUND);
      const sq = (r, a0) => { const V = [0, 1, 2, 3, 4].map(i => [r * Math.cos(a0 + i * Math.PI / 2), r * Math.sin(a0 + i * Math.PI / 2)]);
        const n = 4 * z; for (let i = 0; i < Math.floor(n); i++) line(...V[i], ...V[i + 1]);
        const f = n - Math.floor(n), i = Math.floor(n); if (i < 4 && f > 0) line(...V[i], lerp(V[i][0], V[i + 1][0], f), lerp(V[i][1], V[i + 1][1], f)); };
      sq(95, Math.PI / 4); sq(95, 0); if (z > .6) { strokeWeight(2); circle(0, 0, 70 * ease(seg(z, .6, 1))); }
      pop();
    }
    if (a > 0) arche(1150, 660, 170, 240, { trace: a, trait: 2, double: 10, couleur: KH.bleuNuit, clous: a >= 1, cle: 'ads' });
    push(); strokeCap(SQUARE);
    for (let i = 0; i < 3; i++) {                              // police de titre : traits épais à empattements
      const k = seg(f1, i / 3, (i + 1) / 3); if (k <= 0) continue;
      const y = 440 + i * 50, L = (i === 2 ? 170 : 270) * k;
      stroke(KH.bleuNuit); strokeWeight(14); line(1310, y, 1310 + L, y);
      strokeWeight(3); for (let x = 1310; x < 1310 + L - 10; x += 34) { line(x, y - 11, x + 10, y - 11); line(x, y + 11, x + 10, y + 11); }
    }
    for (let i = 0; i < 4; i++) {                              // police de texte : traits fins et droits
      const k = seg(f2, i / 4, (i + 1) / 4); if (k <= 0) continue;
      stroke(mixCol(KH.bleuNuit, KH.ivoire, .25)); strokeWeight(6); line(1310, 600 + i * 30, 1310 + (i === 3 ? 150 : 270) * k, 600 + i * 30);
    }
    pop();
    [[8.2, 1040, 450], [9.2, 1250, 450], [10.1, 1600, 440], [11.0, 1600, 600]].forEach(([t0, x, y]) => coche(x, y, ease(seg(t, t0 + .1, t0 + .5))));
  }

  function pots(t) {
    // 0–1,5 s : les quatre points de la couverture grossissent et glissent jusqu'aux pots
    const q = ease(seg(t, 0, 1.5));
    POTS.forEach(([x, c, s], i) => {
      const px = lerp(894 + i * 52, x, q), py = lerp(520, SOL - 40 * s, q), r = lerp(30, 0, q);
      if (q < 1) { push(); noStroke(); fill(KH.or); circle(px, py, lerp(38, 90 * s, q)); fill(c); circle(px, py, lerp(30, 80 * s, q)); pop(); return; }
      push(); noStroke(); fill(KH.or); rect(x - 40 * s, SOL - 80 * s, 80 * s, 80 * s, 8); fill(c); rect(x - 34 * s, SOL - 74 * s, 68 * s, 30 * s, 6);
      fill(mixCol(KH.or, KH.encre, .3)); rect(x - 44 * s, SOL - 84 * s, 88 * s, 12 * s, 4); pop();
    });
  }

  function cadres(t) {
    CADRES.forEach(([x, y], i) => {
      const k = backOut(seg(t, 14.5 + i * .6, 15.1 + i * .6)); if (k <= 0) return;
      const fil = ease(seg(t, 14.2 + i * .6, 14.8 + i * .6));
      push(); stroke(KH.or); strokeWeight(4); line(P.x + P.w, 500, lerp(P.x + P.w, x - 160, fil), lerp(500, y, fil)); pop();
      push(); translate(x, y); scale(k); noStroke(); fill(KH.or); rect(-170, -100, 340, 200, 8);
      fill(i === 0 ? KH.bleuNuit : IVOIRE_F); rect(-160, -90, 320, 180, 6); pop();
      if (k < .9) return;
      if (i === 0) { arche(x, y + 80, 90, 140, { trait: 1.4, couleur: KH.or, cle: 'cad1' }); }
      if (i === 1) carteTunisie({ x: x - 40, y: y - 80, h: 160, trace: 1, trait: 1.6, cle: 'cad2' });
      if (i === 2) emote('?', x, y + 20, 70, 1, t - 16);
    });
  }

  LOOPS['v2-03-design-system'] = t => {
    const recul = ease(seg(t, 13.5, 14.5)), entre = ease(seg(t, 16.5, 18));
    // C : la caméra recule pour tout montrer, puis plonge dans le cadre de la vidéo 1
    const cx = lerp(lerp(1300, 1460, recul), CADRES[0][0], entre), cy = lerp(540, CADRES[0][1], entre);
    const zoom = lerp(1, .72, recul) * lerp(1, 5.5, Math.pow(entre, 2));
    camBegin(t < 1.5 ? lerp(960, 1300, ease(seg(t, .2, 1.5))) : cx, cy, zoom);
    push(); noStroke(); fill(KH.ivoire); rect(-800, -400, 4000, 2000); pop();
    planche(t); pots(t);

    // Clawd : il trempe le pinceau dans chaque pot puis peint ; hésite au rouge
    if (t > 1.2) {
      const keys = [[1.2, 'happy'], [2.4, 'determined'], [4.9, 'confused'], [5.6, 'relieved'], [6.5, 'determined'], [11.2, 'happy'], [13.8, 'proud']];
      const o = { ...emotions(t, keys), boilKey: 'clawd', armR: t < 13.8 ? pinceau : undefined };
      const arr = stroll(t, 1.2, 2.2, 2300, 1840, U);
      let x = arr.x;
      if (t < 2.2) Object.assign(o, { walk: arr.walk, view: arr.view, flip: arr.flip });
      if (t >= 2.2 && t < 11.2) { o.lookX = -.9; const k = frac((t - 2.2) / .8); o.aR = .2 + 1.2 * Math.sin(k * Math.PI); }
      if (t >= 4.9 && t < 5.6) { o.lookX = .8; o.lookY = .6; o.aR = -.3; }
      if (t >= 11.2 && t < 12) { const tk = take(t, 11.3, .5); o.sq = (o.sq || 0) + tk.sq; o.dy = (o.dy || 0) + tk.dy; }
      if (t >= 12) x = lerp(1840, 1760, ease(seg(t, 12, 12.6)));
      if (t >= 13.8) { o.aR = -.6; o.aL = -.6; }
      clawd(x, SOL, U, o);
    }
    cadres(t);
    // la narratrice apparaît dans le cadre de la vidéo 1
    const n = ease(seg(t, 16.8, 17.8));
    if (n > 0) narratriceImage(CADRES[0][0], CADRES[0][1] + 92, 175, { t, alpha: n, bouche: 0 });
    camEnd();
  };
  LOOPS['v2-03-design-system'].len = 18;
})();
