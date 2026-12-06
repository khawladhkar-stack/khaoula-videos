// v2-05-animation.js : l'animation par le code (vidéo 2, 22 s). Storyboard : storyboards/v2-05-animation.md
//   A 0–6 s     la page de code se replie en feuille de storyboard (4 cases) ; Clawd attend, mains en l'air ;
//               un tampon frappe la feuille (coche or) ; plongée vers l'écran (titre au tiers gauche, au montage)
//   B 6–14 s    écran bleu nuit : à gauche des lignes or s'écrivent, à droite l'image se construit puis s'anime
//               (barre de temps, points qui défilent) ; elle se découpe en six vignettes qui s'envolent
//   C 14–22 s   les vignettes retombent sur une table lumineuse ; Clawd les passe en revue ; un cercle rouge autour
//               du flamant qui vole à reculons ; il le corrige (coche or) ; on s'approche : le flamant bat des ailes (clip 6)
// Clawd garde ses couleurs (exception de CLAUDE.md). Voix : assets/voix/v2-05.m4a dès 0,8 s (au montage).
(() => {
  const SOL = 960, U = 26;
  const ORANGE = '#D97757';
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const FEUILLE = { x: 1180, y: 450, w: 620, h: 440 };
  const PANNEAU = { x: 1000, y: 190, w: 760, h: 428 };
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };
  const fondPlein = (c, a = 1) => { push(); noStroke(); const k = color(c); k.setAlpha(255 * a); fill(k); rect(-60, -60, W + 120, H + 120); pop(); };
  const coche = (x, y, s, col = KH.or) => { push(); noFill(); stroke(col); strokeWeight(s * .12); strokeCap(ROUND); strokeJoin(ROUND); beginShape(); vertex(x - s * .35, y); vertex(x - s * .1, y + s * .25); vertex(x + s * .4, y - s * .3); endShape(); pop(); };
  // petite étoile de zellige (deux carrés croisés), en traits p5
  function etoile(x, y, r, rot, col = KH.or, sw = 2) {
    push(); translate(x, y); rotate(rot); noFill(); stroke(col); strokeWeight(sw);
    rectMode(CENTER); rect(0, 0, r * 1.41, r * 1.41); rotate(Math.PI / 4); rect(0, 0, r * 1.41, r * 1.41); circle(0, 0, r * .7); pop();
  }

  // le contenu d'une petite image (vignette ou case de storyboard) : i = 0 arche, 1 étoiles, 2 carte, 3 flamant, 4 plat, 5 narratrice
  function contenu(i, x, y, w, h, t, o = {}) {
    const s = h / 170;
    if (i === 0) arche(x, y + h * .42, 70 * s, 120 * s, { trait: 1.2, couleur: KH.bleuNuit, cle: 'v0' + (o.cle || '') });
    if (i === 1) { push(); noStroke(); fill(KH.bleuNuit); rect(x - w / 2, y - h / 2, w, h); pop(); for (let k = 0; k < 3; k++) etoile(x - w * .3 + k * w * .3, y, 30 * s, t * .3, KH.or, 2 * s); }
    if (i === 2) carteTunisie({ x: x - 30 * s, y: y - 70 * s, h: 140 * s, trace: 1, trait: 1.3, cle: 'v2' + (o.cle || '') });
    if (i === 3) {                                               // le flamant : à reculons tant qu'il n'est pas corrigé
      const sens = o.sens ?? 1;
      push(); translate(x, y); scale(sens, 1); flamant(-40 * s, 30 * s, 78 * s, 1, o.battement ?? 0, { cle: 'v3' + (o.cle || '') }); pop();
    }
    if (i === 4) { push(); noStroke(); fill(KH.or); circle(x, y, 120 * s); fill(mixCol(KH.or, KH.ivoire, .45)); circle(x, y, 96 * s); fill(KH.rouge); circle(x + 20 * s, y - 14 * s, 12 * s); pop(); }
    if (i === 5) narratriceImage(x, y + h / 2, h * .95, { t, bouche: 0 });
  }

  // ---------- A ----------
  function planA(t) {
    fondPlein(KH.ivoire);
    const pli = ease(seg(t, 0, 1.0));
    const f = { x: lerp(W / 2, FEUILLE.x, pli), y: lerp(H / 2, FEUILLE.y, pli), w: lerp(W + 40, FEUILLE.w, pli), h: lerp(H + 40, FEUILLE.h, pli) };
    const glisse = ease(seg(t, 4.4, 5.4));
    f.x -= 1400 * glisse;
    push(); noStroke(); rectMode(CENTER);
    fill(mixCol(KH.bleuNuit, IVOIRE_F, pli)); rect(f.x, f.y, f.w, f.h, 6);
    // pupitre
    fill(mixCol(KH.or, KH.encre, .4)); rect(f.x, f.y + f.h / 2 + 14, f.w + 40, 24, 4); rect(f.x, f.y + f.h / 2 + 200, 30, 360);
    pop();
    if (pli >= 1) {                                               // les 4 cases et leurs croquis
      push(); noFill(); stroke(KH.or); strokeWeight(3); rectMode(CENTER);
      const C = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      C.forEach(([a, b]) => rect(f.x + a * f.w / 4, f.y + b * f.h / 4, f.w / 2 - 40, f.h / 2 - 40, 4));
      pop();
      [0, 2, 3, 4].forEach((k, j) => contenu(k, f.x + C4[j][0] * f.w / 4, f.y + C4[j][1] * f.h / 4, f.w / 2 - 50, f.h / 2 - 50, t, { cle: 'sb' }));
      // le tampon : il descend, frappe à 3,8 s, remonte ; la marque reste
      const desc = easeIn(seg(t, 3.3, 3.8)), rem = ease(seg(t, 4.0, 4.5));
      const ty = lerp(-260, f.y + 30, desc) - 600 * rem;
      if (t >= 3.8) { push(); noFill(); stroke(KH.or); strokeWeight(6); circle(f.x + 150, f.y + 60, 120); pop(); coche(f.x + 150, f.y + 60, 80); }
      if (t > 3.3 && t < 4.5) { push(); noStroke(); fill(mixCol(KH.or, KH.encre, .35)); rectMode(CENTER); rect(f.x + 150, ty - 150, 50, 160, 10); fill(KH.bleuNuit); rect(f.x + 150, ty - 40, 150, 70, 10); pop(); }
    }
    // Clawd et son clavier
    const keys = [[0, 'hopeful'], [3.85, 'excited']];
    const o = { ...emotions(t, keys), boilKey: 'clawd', aL: 1.1, aR: 1.1, lookX: .8, lookY: -.7 };
    if (t >= 3.85) { const j = jump(t, 3.9, 4.35, 2.4); o.dy = (o.dy || 0) + j.dy; o.sq = (o.sq || 0) + j.sq; o.lookY = .2; }
    const cx = 470 - 1400 * glisse;
    clawd(cx, SOL, U, o);
    push(); noStroke(); fill(KH.bleuNuit); rect(cx - 170, SOL - 70, 340, 50, 8); fill(KH.or); for (let i = 0; i < 8; i++) rect(cx - 150 + i * 38, SOL - 60, 28, 12, 3); for (let i = 0; i < 7; i++) rect(cx - 132 + i * 38, SOL - 42, 28, 12, 3); pop();
    // plongée vers l'écran (5,2–6,0) : le bleu nuit monte
    fondPlein(KH.bleuNuit, ease(seg(t, 5.2, 6.0)));
  }
  const C4 = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

  // ---------- B ----------
  function planB(t) {
    fondPlein(KH.bleuNuit);
    const L = [[0, 420], [1, 360], [1, 500], [2, 300], [2, 440], [1, 260]];
    let fin = null;
    push(); stroke(KH.or); strokeWeight(10); strokeCap(ROUND);
    L.forEach(([ind, len], i) => {
      const k = seg(t, 6.2 + i * .55, 6.7 + i * .55); if (k <= 0) return;
      const x0 = 150 + ind * 60, y = 230 + i * 70; line(x0, y, x0 + len * k, y); fin = [x0 + len * k + 22, y];
    });
    pop();
    if (fin && Math.floor(t * 2.5) % 2 === 0) { push(); noStroke(); fill(KH.ivoire); rect(fin[0], fin[1] - 16, 12, 32); pop(); }   // le curseur clignote

    const decoupe = ease(seg(t, 12.5, 14.0));
    const P = PANNEAU, cx = P.x + P.w / 2, cy = P.y + P.h / 2;
    if (decoupe <= 0) {
      const e1 = seg(t, 6.7, 7.3), e2 = seg(t, 7.8, 8.4), e3 = seg(t, 8.4, 9.0), e4 = seg(t, 9.0, 9.6);
      push(); noFill(); stroke(KH.or); strokeWeight(3); rect(P.x - 10, P.y - 10, P.w + 20, P.h + 20, 6); pop();
      if (e1 > 0) { push(); noStroke(); const c = color(KH.ivoire); c.setAlpha(255 * e1); fill(c); rect(P.x, P.y, P.w, P.h, 4); pop(); }
      const anime = seg(t, 9.5, 12.5);
      if (e2 > 0) for (let k = 0; k < 5; k++) etoile(P.x + 80 + k * 150, P.y + 70, 34 * e2, anime * 3, KH.or, 2.5);
      if (e3 > 0) arche(cx - 170, P.y + P.h - 20, 190, 280, { trace: ease(e3), trait: 1.6, couleur: KH.bleuNuit, double: 8, cle: 'archeB' });
      if (e4 > 0) narratriceImage(cx + 190, P.y + P.h, 340, { t, alpha: e4, bouche: anime > 0 ? parleVoix(t, 'v2-05-demo', 9.6) : 0 });
      // barre de temps et points (24 par seconde)
      if (t > 9.3) {
        const b = ease(seg(t, 9.3, 9.6));
        push(); noStroke(); fill(mixCol(KH.bleuNuit, KH.ivoire, .25)); rect(P.x, P.y + P.h + 40, P.w, 14 * b, 7);
        fill(KH.or); rect(P.x, P.y + P.h + 40, P.w * anime, 14 * b, 7);
        for (let k = 0; k < 24; k++) { const on = (Math.floor(t * 24) % 24) === k; fill(on ? KH.or : mixCol(KH.bleuNuit, KH.ivoire, .3)); circle(P.x + 16 + k * (P.w - 32) / 23, P.y + P.h + 90, (on ? 14 : 8) * b); }
        pop();
      }
    } else vignettesVolent(t, decoupe);
    // les petites mains de Clawd qui tapent, en bas
    [[860, 0], [1060, 1.7]].forEach(([x, ph]) => {
      const tape = Math.max(0, Math.sin(t * 14 + ph)) * 18 * (t < 9.6 ? 1 : .3);
      push(); stroke(KH.encre); strokeWeight(4); fill(ORANGE); rect(x - 40, H - 80 + tape, 80, 140, 10); pop();
    });
  }
  // les six vignettes : grille finale sur la table lumineuse
  const VW = 300, VH = 170;
  const grille = i => [560 + (i % 3) * 400, 330 + Math.floor(i / 3) * 280];
  function vignettesVolent(t, k) {
    const P = PANNEAU;
    for (let i = 0; i < 6; i++) {
      const x0 = P.x + VW / 2 * 1.27 * ((i % 3) * 2 + 1) * .66, y0 = P.y + (Math.floor(i / 3) + .5) * P.h / 2;
      const x = lerp(x0, x0 + (i - 2.5) * 80, k), y = lerp(y0, -300, Math.pow(k, 1.6));
      push(); noStroke(); fill(KH.or); rectMode(CENTER); rect(x, y, VW * .8 + 10, VH * .8 + 10, 4); fill(KH.ivoire); rect(x, y, VW * .8, VH * .8, 4); pop();
      contenu(i, x, y, VW * .8, VH * .8, t, { cle: 'vol', sens: -1 });
    }
  }

  // ---------- C ----------
  function planC(t) {
    const zoomF = ease(seg(t, 19.6, 21.8)), [fx, fy] = grille(3);
    camBegin(lerp(960, fx, zoomF), lerp(540, fy, zoomF), lerp(1, 5.2, Math.pow(zoomF, 1.5)));
    fondPlein(KH.ivoire);
    glow(960, 470, 900, KH.or, .25);
    push(); noStroke(); fill(mixCol(KH.or, KH.encre, .4)); rect(300, 160, 1320, 640, 12); fill(mixCol(IVOIRE_F, KH.or, .06)); rect(316, 176, 1288, 608, 8); pop();
    for (let i = 0; i < 6; i++) {
      const [gx, gy] = grille(i), q = easeOut(seg(t, 14.0 + i * .1, 14.8 + i * .1));
      const y = lerp(-300, gy, q);
      // la vignette 3 se retourne pendant la correction (18,0–18,8)
      const flip = i === 3 ? Math.cos(Math.PI * ease(seg(t, 18.0, 18.8))) : 1;
      push(); translate(gx, y); scale(Math.abs(flip) < .02 ? .02 : Math.abs(flip), 1); noStroke(); fill(KH.or); rectMode(CENTER); rect(0, 0, VW + 12, VH + 12, 4); fill(KH.ivoire); rect(0, 0, VW, VH, 4); pop();
      if (Math.abs(flip) > .3) contenu(i, gx, y, VW, VH, t, { cle: 'c', sens: i === 3 && t < 18.4 ? -1 : 1, battement: i === 3 ? (t > 19.8 ? t * 9 : 0) : 0 });
      const vue = seg(t, 15.0 + i * .33, 15.4 + i * .33);
      if (vue > 0 && vue < 1) glow(gx, gy, 180, KH.or, .35 * Math.sin(vue * Math.PI));
    }
    // le défaut : cercle rouge (17,0–18,0), puis coche or après correction
    const [dx, dy] = grille(3);
    const r = ease(seg(t, 17.0, 17.5)) * (1 - ease(seg(t, 17.9, 18.1)));
    if (r > 0) { push(); noFill(); stroke(KH.rouge); strokeWeight(7); ellipse(dx, dy, (VW + 60) * r, (VH + 60) * r); pop(); }
    if (t > 18.8 && t < 19.8) coche(dx + VW / 2 - 30, dy - VH / 2 + 30, 60 * backOut(seg(t, 18.8, 19.2)));
    // Clawd passe devant la table
    const keys = [[14, 'thinking'], [17.0, 'suspicious'], [17.9, 'determined'], [18.9, 'proud'], [19.7, 'excited']];
    const o = { ...emotions(t, keys), boilKey: 'clawd', armR: t < 19.4 ? pinceau : undefined, lookY: -.6 };
    let x = lerp(1900, 420, ease(seg(t, 14.4, 15.2)));
    if (t >= 15.2) x = lerp(420, 1500, ease(seg(t, 15.2, 17.0)));
    if (t >= 17.0) x = lerp(1500, dx + 200, ease(seg(t, 17.0, 17.6)));
    if (t >= 15 && t < 19) { const k = frac((t - 15) / .66); o.aR = .6 + .7 * Math.sin(k * Math.PI); o.lookX = -.4; }
    if (t < 20.2) clawd(x + 900 * easeIn(seg(t, 19.6, 20.2)), SOL, U, o);
    camEnd();
  }

  LOOPS['v2-05-animation'] = t => (t < 6 ? planA(t) : t < 14 ? planB(t) : planC(t));
  LOOPS['v2-05-animation'].len = 22;
})();
