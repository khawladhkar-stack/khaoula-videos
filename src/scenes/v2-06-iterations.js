// v2-06-iterations.js : les itérations (vidéo 2, 22 s). Storyboard : storyboards/v2-06-iterations.md
//   A 0–6,5 s     flamants à reculons → drapeau rouge (une main venue du haut) → Clawd gêné → coup de pinceau → coche or
//   B 6,5–12 s    dunes rondes comme des vagues → drapeau → ampoule → crêtes pointues, palmier → coche
//   C 12–17,5 s   le sous-titre arrive avant l'onde de la voix → drapeau → Clawd le fait glisser → coche
//   D 17,5–22 s   les trois cadres corrigés en haut ; une boucle or (signaler → corriger) qui devient une onde (clip 7)
// Clawd garde ses couleurs (exception de CLAUDE.md). Voix : assets/voix/v2-06.m4a dès 0,8 s (au montage).
(() => {
  const SOL = 960, U = 26, FW = 760, FH = 430;
  const ACTIF = [1150, 470];
  const SLOTS = [[480, 180], [960, 180], [1440, 180]];
  // pour chaque cadre : entrée, drapeau, correction (début, fin), coche, départ vers sa place en haut
  const PH = [
    { in: -1, dr: 2.0, c0: 4.2, c1: 5.0, ok: 5.0, out: 5.6 },
    { in: 6.5, dr: 7.4, c0: 9.2, c1: 10.4, ok: 10.4, out: 11.2 },
    { in: 12.0, dr: 12.8, c0: 13.5, c1: 15.5, ok: 15.5, out: 16.6 },
  ];
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const SABLE = mixCol(KH.or, KH.ivoire, .35), SABLE_OMBRE = mixCol(KH.or, KH.encre, .2);
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };
  const coche = (x, y, s) => { if (s <= 0) return; push(); noFill(); stroke(KH.or); strokeWeight(s * .14); strokeCap(ROUND); strokeJoin(ROUND); beginShape(); vertex(x - s * .35, y); vertex(x - s * .1, y + s * .25); vertex(x + s * .4, y - s * .3); endShape(); pop(); };
  function drapeau(x, y, k) {                                   // petit drapeau rouge planté (k : 0..1)
    if (k <= 0) return;
    push(); translate(x, y); scale(k); noStroke(); fill(mixCol(KH.or, KH.encre, .4)); rect(-4, -120, 8, 120, 3);
    fill(KH.rouge); beginShape(); vertex(4, -120); vertex(80, -100 + 6 * Math.sin(T * 6)); vertex(4, -76); endShape(CLOSE); pop();
  }

  // ---- le contenu de chaque cadre, en coordonnées locales (centre 0,0) ----
  function flamants(t, ok) {
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.bleuNuit, .12)); rect(-FW / 2, -FH / 2, FW, FH); fill(mixCol(KH.bleuNuit, KH.ivoire, .55)); rect(-FW / 2, FH * .2, FW, FH * .3); pop();
    for (let k = 0; k < 3; k++) {
      const x = -FW / 2 + 60 + ((t * 70 + k * 230) % (FW - 120)), y = -60 + k * 70 + 10 * Math.sin(t * 2 + k);
      push(); translate(x, y); scale(ok ? 1 : -1, 1); flamant(0, 0, 60, 1, t * 9 + k, { cle: 'it' + k }); pop();
    }
  }
  function dunes(t, k) {                                         // k : 0 = vagues rondes, 1 = crêtes pointues
    push(); noStroke(); fill(mixCol(KH.ivoire, KH.or, .15)); rect(-FW / 2, -FH / 2, FW, FH);
    for (let r = 0; r < 2; r++) {
      const base = 40 + r * 90, amp = 70 - r * 15, per = 220 - r * 40;
      fill(r ? SABLE : mixCol(SABLE, KH.ivoire, .3)); beginShape(); vertex(-FW / 2, FH / 2);
      for (let x = -FW / 2; x <= FW / 2; x += 6) {
        const ph = frac((x + r * 90) / per), rond = Math.abs(Math.sin(ph * Math.PI));
        const pointu = ph < .7 ? ph / .7 : (1 - ph) / .3;          // pente douce, chute raide : une vraie dune
        vertex(x, base - amp * lerp(rond, Math.pow(pointu, 1.4), k));
      }
      vertex(FW / 2, FH / 2); endShape(CLOSE);
      if (k > .5) {                                              // l'ombre du côté raide
        fill(SABLE_OMBRE); for (let c = -FW / 2 - per; c < FW / 2; c += per) { const cx = c + per * .7 - r * 90 + per; if (cx < -FW / 2 || cx > FW / 2 - 20) continue; triangle(cx, base - amp, cx + per * .3, base, cx, base); }
      }
      if (k < .5) { fill(255, 255, 255, 200 * (1 - k * 2)); for (let c = -FW / 2 - per; c < FW / 2; c += per) { const ex = c + per * .5 - r * 90 + per; if (ex > -FW / 2 + 40 && ex < FW / 2 - 40) ellipse(ex, base - amp + 4, 50, 12); } }   // l'« écume » : c'est bien raté
    }
    pop();
    if (k > .5) palmier(260, 30, 120, ease(seg(k, .5, 1)), { cle: 'palmIt' });
  }
  function sousTitre(t, k) {                                     // k : 0 = en avance, 1 = calé sur la voix
    push(); noStroke(); fill(KH.bleuNuit); rect(-FW / 2, -FH / 2, FW, FH);
    const VOIX0 = -60;
    for (let i = 0; i < 40; i++) {                               // l'onde de la voix : plate avant VOIX0
      const x = -FW / 2 + 30 + i * 18, h = x < VOIX0 ? 4 : 20 + 70 * Math.abs(Math.sin(i * 1.7 + t * 6)) * (.5 + .5 * hash(i));
      fill(KH.or); rect(x, -60 - h / 2, 10, h, 4);
    }
    const sx = lerp(-FW / 2 + 40, VOIX0, k);
    fill(IVOIRE_F); rect(sx, 90, 300, 56, 6);
    stroke(KH.bleuNuit); strokeWeight(6); strokeCap(ROUND); line(sx + 24, 112, sx + 230, 112); line(sx + 24, 128, sx + 160, 128);
    noStroke(); fill(mixCol(KH.or, KH.ivoire, .3)); rect(VOIX0 - 2, -FH / 2 + 20, 4, FH - 40);   // repère : le début de la voix
    pop();
  }

  function cadre(i, t) {
    const p = PH[i]; if (t < p.in) return;
    const entre = p.in < 0 ? 1 : easeOut(seg(t, p.in, p.in + .7)), part = ease(seg(t, p.out, p.out + 1.0));
    const x = lerp(lerp(2300, ACTIF[0], entre), SLOTS[i][0], part), y = lerp(ACTIF[1], SLOTS[i][1], part), s = lerp(1, .38, part);
    const kc = ease(seg(t, p.c0, p.c1));
    push(); translate(x, y); scale(s);
    push(); noStroke(); fill(KH.or); rect(-FW / 2 - 14, -FH / 2 - 14, FW + 28, FH + 28, 10); pop();
    if (i === 0) flamants(t, t >= (p.c0 + p.c1) / 2);
    if (i === 1) dunes(t, kc);
    if (i === 2) sousTitre(t, kc);
    // drapeau (de son arrivée jusqu'à la correction), puis coche
    const kd = backOut(seg(t, p.dr, p.dr + .4)) * (1 - ease(seg(t, p.c1 - .2, p.c1 + .2)));
    drapeau(FW / 2 - 10, -FH / 2 + 6, kd);
    coche(FW / 2 - 50, -FH / 2 + 50, 70 * backOut(seg(t, p.ok, p.ok + .4)));
    pop();
    // la main qui plante le drapeau (vient du haut)
    const m = ease(seg(t, p.dr - .5, p.dr)) * (1 - ease(seg(t, p.dr + .2, p.dr + .8)));
    if (m > 0 && part === 0) main(x + FW / 2 - 10, lerp(-200, y - FH / 2 - 120, m), Math.PI / 2, 80, { cle: 'mainIt' + i, manche: KH.bleuNuit });
  }

  LOOPS['v2-06-iterations'] = t => {
    push(); noStroke(); fill(KH.ivoire); rect(-60, -60, W + 120, H + 120); pop();
    [0, 1, 2].forEach(i => cadre(i, t));

    // D : la boucle or, puis l'onde
    if (t > 18.5) {
      const k = ease(seg(t, 18.5, 20.0)), o = ease(seg(t, 20.0, 21.6)), C = [960, 560];
      const P = []; const n = Math.floor(80 * k);
      for (let i = 0; i <= n; i++) {
        const a = -Math.PI / 2 + i / 80 * TAU * .92;
        const r = lerp(1, 0, o);
        const x = lerp(C[0] + Math.cos(a) * 300, C[0] - 450 + i / 80 * 900, o), y = lerp(C[1] + Math.sin(a) * 110, C[1] + 60 * Math.sin(i * .6 + t * 8) * (.4 + .6 * hash(i)), o);
        P.push([x, y]);
      }
      if (P.length > 1) { boilSeed('boucle'); inkLine(P, 6, KH.or, 'ink', .3); }
      if (k >= 1 && o < .3) { const [ax, ay] = P[P.length - 1]; push(); noStroke(); fill(KH.or); translate(ax, ay); rotate(-.2); triangle(0, -16, 0, 16, 28, 0); pop(); }
    }

    // Clawd
    const keys = [[0, 'happy'], [2.2, 'shy'], [4.0, 'determined'], [5.0, 'relieved'], [7.6, 'confused'], [8.6, 'idea'], [9.2, 'determined'], [10.4, 'happy'],
                  [12.8, 'surprised'], [13.4, 'thinking'], [13.8, 'determined'], [15.5, 'proud'], [17.5, 'proud']];
    const o = { ...emotions(t, keys), boilKey: 'clawd' };
    let x = 470;
    const corrige = PH.some(p => t >= p.c0 && t < p.c1);
    if (corrige) { o.armR = pinceau; const k = frac(t / .5); o.aR = .4 + 1.0 * Math.sin(k * Math.PI); o.lookX = .9; }
    if (t > 2.8 && t < 4.2) { o.aL = 1.5; o.lookX = .5; }                 // il se gratte la tête, gêné
    if (t >= 13.5 && t < 15.5) { x = lerp(470, 560, ease(seg(t, 13.5, 15.5))); o.sq = (o.sq || 0) + .08; o.rot = (o.rot || 0) - .08; }
    if (t >= 16.6) x = lerp(t >= 13.5 ? 560 : 470, 960, ease(seg(t, 16.6, 17.6)));
    if (t >= 17.6) { o.aR = 1.4; o.lookX = .6; o.lookY = -.6; }
    clawd(x, SOL, U, o);
  };
  LOOPS['v2-06-iterations'].len = 22;
})();
