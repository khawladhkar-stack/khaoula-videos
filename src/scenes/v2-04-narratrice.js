// v2-04-narratrice.js : la narratrice (vidéo 2, 18 s). Storyboard : storyboards/v2-04-narratrice.md
//   A 0–6,5 s     recul : un chevalet ; Clawd peint la narratrice par le code (la vraie version abandonnée, narratrice()) ;
//                 il recule, penche la tête : « ? » (titre au tiers gauche, au montage)
//   B 6,5–11 s    la toile glisse à gauche, un cadre doré arrive : l'image de ChatGPT ; Clawd compare, sourit ; la toile sort
//   C 11–18 s     le cadre se divise en ses 4 images (bouche fermée, mi-ouverte, ouverte, yeux fermés) ; Clawd les touche ;
//                 regroupées, la narratrice parle et cligne ; la caméra passe par sa bouche vers une page de code (clip 5)
// Les images de ChatGPT sont seulement affichées (lecture de _texNarr(), sans modification). Voix : v2-04 dès 0,8 s (au montage).
(() => {
  const SOL = 960, U = 26, TX = 1180;                       // TX : centre de la toile
  const IVOIRE_F = mixCol(KH.ivoire, '#FFFFFF', .5);
  const pinceau = (u, sw) => {
    push(); rotate(-1.1);
    paint(rectPts(-u * .2, -u * .2, u * 2.6, u * .4, 2), { wash: mixCol(KH.or, KH.encre, .45), ink: PAL.ink, sw: sw * .6 });
    paint(rectPts(u * 2.2, -u * .26, u * .5, u * .52, 2), { wash: KH.or, ink: PAL.ink, sw: sw * .5 });
    paint(ellPts(u * 3.05, 0, u * .55, u * .3, 12), { wash: KH.bleuNuit, ink: PAL.ink, sw: sw * .5 });
    pop();
  };
  // une des quatre images de ChatGPT, telle quelle, ajustée à la hauteur h (bas en y)
  function imageNarr(nom, x, y, h, al = 1) {
    const g = _texNarr(nom); if (!g || al <= 0) return;
    const w = h * g.width / g.height;
    if (al < 1) tint(255, 255 * al);
    image(g, x - w / 2, y - h, w, h);
    if (al < 1) noTint();
  }
  function cadre(x, y, w, h, fond = KH.bleuNuit) {
    push(); noStroke(); fill(KH.or); rect(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 10); fill(fond); rect(x - w / 2, y - h / 2, w, h, 6); pop();
  }

  // la toile sur son chevalet ; peint : 0..1 (la peinture monte de bas en haut)
  function toile(x, t, peint) {
    push(); noStroke(); fill(mixCol(KH.or, KH.encre, .4));
    quad(x - 200, SOL, x - 180, SOL, x - 60, 200, x - 80, 200); quad(x + 180, SOL, x + 200, SOL, x + 80, 200, x + 60, 200);
    rect(x - 12, 260, 24, SOL - 260); rect(x - 260, 800, 520, 22, 4);
    fill(KH.or); rect(x - 250, 150, 500, 650, 6); fill(IVOIRE_F); rect(x - 238, 162, 476, 626, 4); pop();
    if (peint <= 0) return;
    narratrice(x, 610, 17.5, { expr: 'accueillante', t, cle: 'peinte' });
    // ce qui n'est pas encore peint est recouvert d'ivoire, au pinceau aussi (un aplat p5 passerait dessous)
    if (peint < 1) { boilSeed('cache'); paint(rectPts(x - 238, 162, 476, 626 * (1 - peint)), { wash: IVOIRE_F, washOp: 255, ink: null }); }
  }

  LOOPS['v2-04-narratrice'] = t => {
    // C (16–18 s) : la caméra plonge dans la bouche, puis page de code
    const plonge = ease(seg(t, 16.0, 17.4));
    const recul = ease(seg(t, 0, 1.0));
    const BOUCHE = [960, 470];
    camBegin(lerp(TX, BOUCHE[0], plonge), lerp(475, BOUCHE[1], plonge), lerp(2.2, 1, recul) * lerp(1, 14, Math.pow(plonge, 2.4)));
    push(); noStroke(); fill(KH.ivoire); rect(-800, -400, 3600, 2000); pop();

    // ---- A et B : la toile (elle glisse à gauche dès 6,5 s, sort à 9,5 s) ----
    const tx = TX - 700 * ease(seg(t, 6.5, 7.5)) - 900 * ease(seg(t, 9.3, 10.8));
    if (t < 10.8) toile(tx, t, ease(seg(t, 1.0, 4.0)));
    // le cadre doré arrive par la droite
    const arrive = easeOut(seg(t, 6.5, 7.6));
    if (t >= 6.5 && t < 11.0) { const cx = lerp(2300, TX, arrive); cadre(cx, 475, 476, 626); imageNarr('bouche0', cx, 788, 600); }

    // ---- C : quatre cadres, puis un seul qui parle ----
    const NOMS = ['bouche0', 'bouche1', 'bouche2', 'yeux'];
    if (t >= 11.0 && t < 15.3) {
      const div = ease(seg(t, 11.0, 12.0)), reg = ease(seg(t, 14.5, 15.3));
      NOMS.forEach((nom, i) => {
        const fx = lerp(lerp(TX, 480 + i * 320, div), 960, reg), fh = lerp(lerp(626, 320, div), 626, reg), fw = fh * .76;
        const touche = seg(t, 12.0 + i * .6, 12.5 + i * .6);
        if (touche > 0 && touche < 1) glow(fx, 475, fw, KH.or, .5 * Math.sin(touche * Math.PI));
        cadre(fx, 475, fw, fh);
        imageNarr(nom, fx, 475 + fh / 2, fh * .96, i === 0 ? 1 : Math.max(div, .001) * (1 - reg));
      });
    }
    if (t >= 15.3) {
      cadre(960, 475, 476, 626);
      narratriceImage(960, 475 + 313, 600, { t, bouche: parleVoix(t, 'v2-04-demo', 15.3), decalageCligne: .2 });
    }

    // ---- Clawd ----
    if (t < 16.2) {
      const keys = [[0, 'determined'], [4.2, 'thinking'], [5.2, 'confused'], [6.8, 'surprised'], [8.6, 'happy'], [11.0, 'excited'], [15.0, 'proud']];
      const o = { ...emotions(t, keys), boilKey: 'clawd' };
      let x = lerp(-250, 820, ease(seg(t, .7, 1.4)));
      if (t < 4.0) { o.armR = pinceau; o.lookX = .9; const k = frac((t - 1) / .6); o.aR = .3 + 1.0 * Math.sin(k * Math.PI); }
      if (t >= 4.0 && t < 6.5) { x = lerp(820, 720, ease(seg(t, 4.0, 4.6))); o.lookX = .9; o.rot = (o.rot || 0) + .15 * ease(seg(t, 4.6, 5.2)); o.aR = -.5; o.armR = pinceau; }
      if (t >= 6.5 && t < 11) {
        x = lerp(720, 830, ease(seg(t, 6.5, 7.2)));
        o.lookX = t < 7.5 ? .9 : t < 9 ? Math.sin((t - 7.5) * 4.2) : .9;
        if (t > 9.0 && t < 10.0) o.aR = 1.4;
      }
      if (t >= 11) {                                                // il va toucher chaque petit cadre
        const i = Math.min(3, Math.max(0, Math.floor((t - 11.8) / .6)));
        x = t < 11.8 ? lerp(830, 480, ease(seg(t, 11.0, 11.8))) : t < 14.4 ? lerp(480 + Math.max(0, i - 1) * 320, 480 + i * 320, ease(seg(t, 11.8 + i * .6, 12.1 + i * .6))) : lerp(1440, 1500, ease(seg(t, 14.4, 15)));
        o.armR = t < 14.5 ? pinceau : undefined;
        if (t >= 12.0 && t < 14.5) { const k = frac((t - 12.0) / .6); o.aR = .4 + 1.1 * Math.sin(k * Math.PI); o.lookY = -.8; }
        if (t >= 15) { o.lookX = -.9; }
      }
      clawd(x, SOL, U, o);
    }
    camEnd();

    // la page de code (vers le clip 5) : lignes or sur bleu nuit, en fondu
    const code = ease(seg(t, 16.9, 17.6));
    if (code > 0) {
      push(); noStroke(); const c = color(KH.bleuNuit); c.setAlpha(255 * code); fill(c); rect(-60, -60, W + 120, H + 120);
      stroke(red(color(KH.or)), green(color(KH.or)), blue(color(KH.or)), 255 * code); strokeWeight(10); strokeCap(ROUND);
      for (let i = 0; i < 12; i++) { const ind = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1, 1, 0][i]; const L = 260 + 520 * hash(i * 4.3); const k = seg(t, 17.2 + i * .05, 17.6 + i * .05); if (k > 0) line(260 + ind * 70, 160 + i * 64, 260 + ind * 70 + L * k, 160 + i * 64); }
      pop();
    }
  };
  LOOPS['v2-04-narratrice'].len = 18;
})();
