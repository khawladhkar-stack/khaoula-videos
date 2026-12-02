// v1-02-projet-phare.js : le projet phare de la vidéo 1 (18 s). Storyboard : storyboards/v1-02-projet-phare.md
//   A 0–4 s      le pinceau de v1-01 se retire ; le rapport arrive et s'ouvre        (titre : tiers droit)
//   B 4–8,5 s    les pages passent dans les rouleaux (script) et sortent rangées
//   C 8,5–13,5 s le contexte se pose sur l'IA (étoile), trois fiches en sortent       (titre : en haut)
//   D 13,5–18 s  fil or vers le paragraphe source, loupe, sceau ; iris en arche     (chiffre : tiers gauche)
// La narratrice parle en petit, en bas à droite. Voix : voixFactice() en attendant le vrai fichier audio.
//   node render.mjs --loop=v1-02-projet-phare --clip --out=out/v1-02-projet-phare.mp4
(() => {
  // positions dans le monde (la caméra glisse de gauche à droite, comme la chaîne)
  const RAP = { x: 520, y: 600, w: 300, h: 400 };
  const ROU = { x: 1120, y: 560, w: 320 };
  const PAGE = { w: 190, h: 255 };
  const SORTIE = { x: 1420, y: 600 };                       // où les pages rangées attendent
  const IA = { x: 1900, y: 540, r: 130 };
  const PILE = { x: 2420, y: 590, w: 250, h: 330 };
  const COLS = [mixCol(KH.or, KH.ivoire, .55), mixCol(KH.or, KH.ivoire, .25)];   // mêmes couleurs que la sortie de v1-01

  function camera(t) {
    const x = kf(t, [[0, 760], [4, 820], [6.2, 1180], [8.5, 1330], [10, 1960], [13.5, 2060], [14.6, 1480]]);
    const z = kf(t, [[0, 1.04], [4, 1.08], [8.5, 1.05], [13.5, 1.05], [14.6, .62], [18, .64]]);
    const y = kf(t, [[0, 560], [13.5, 560], [14.6, 590]]);
    return [x, y, z];
  }

  // une page qui quitte le rapport, traverse les rouleaux et attend rangée
  function pageVoyage(t, t0, d, i) {
    const q = seg(t, t0, t0 + d); if (q <= 0) return;
    const q1 = seg(q, 0, .45), q2 = seg(q, .45, .62), q3 = seg(q, .62, 1);
    const entree = [ROU.x - ROU.w / 2 - 20, ROU.y], sortie = [ROU.x + ROU.w / 2 + 40, ROU.y];
    const attente = [SORTIE.x + i * 14, SORTIE.y - i * 10];
    let p, rangee = 0;
    if (q < .45) p = arcPt([RAP.x, RAP.y - 20], entree, 170, ease(q1));
    else if (q < .62) { p = [lerp(entree[0], sortie[0], q2), ROU.y]; rangee = q2; }
    else { p = arcPt(sortie, attente, 40, easeOut(q3)); rangee = 1; }
    const s = q < .45 ? lerp(1, .7, q1) : q < .62 ? .7 : lerp(.7, .85, q3);   // la page passe à plat entre les rouleaux
    page(p[0], p[1], PAGE.w * s, PAGE.h * s, { rangee, cle: 'pv' + i });
  }

  function scene(t) {
    boilSeed('fond');
    paint(rectPts(-60, -60, W + 120, H + 120), { wash: KH.ivoire, ink: null });
    const [cx, cy, z] = camera(t);
    camBegin(cx, cy, z);

    // ----- le rapport : arrive sur un arc (lourd), se tasse, s'ouvre -----
    const qa = seg(t, 1.0, 2.4), pos = arcPt([-420, RAP.y + 40], [RAP.x, RAP.y], 120, easeOut(qa));
    const tasse = spring(t, 2.4, 7, 16) * .05;
    push(); translate(pos[0], pos[1] + RAP.h / 2); scale(1 + tasse, 1 - tasse); translate(-pos[0], -pos[1] - RAP.h / 2);
    rapport(pos[0], pos[1], RAP.w, RAP.h, { ouvert: ease(seg(t, 2.6, 3.6)) });
    pop();

    // ----- B : les rouleaux et les pages -----
    const ouvRou = easeOut(seg(t, 3.6, 4.2));
    if (ouvRou > 0) { push(); translate(ROU.x, ROU.y); scale(ouvRou); translate(-ROU.x, -ROU.y); rouleaux(ROU.x, ROU.y, ROU.w, { t }); pop(); }
    const pages = [[4.0, 2.4], [6.2, 1.5], [6.8, 1.5]];
    pages.forEach(([t0, d], i) => { if (t < 8.5 || i > 2) pageVoyage(t, t0, d, i); });
    // rouleaux redessinés par-dessus le haut de la page qui les traverse : elle semble passer entre eux
    if (ouvRou >= 1 && pages.some(([t0, d]) => { const q = seg(t, t0, t0 + d); return q > .45 && q < .62; }))
      rouleaux(ROU.x, ROU.y, ROU.w, { t, cle: 'rouleaux2' });

    // ----- C : les pages rangées vont vers l'IA, le contexte se pose, les fiches sortent -----
    const eclat = ease(seg(t, 9.8, 10.6)) - .5 * ease(seg(t, 12.8, 14));
    if (t > 7.6) etoileIA(IA.x, IA.y, IA.r * easeOut(seg(t, 7.6, 8.4)), { t, eclat: Math.max(0, eclat) });
    if (t >= 8.5) {
      [0, 1, 2].forEach(i => {
        const q = seg(t, 8.5 + i * .15, 9.3 + i * .15); if (q >= 1) return;
        const p = arcPt([SORTIE.x + i * 14, SORTIE.y - i * 10], [IA.x, IA.y], 60, ease(q)), s = .85 * (1 - .9 * easeIn(q));
        page(p[0], p[1], PAGE.w * s, PAGE.h * s, { rangee: 1, cle: 'pc' + i });
      });
    }
    // le parchemin du contexte : arrive d'en haut, se déroule, puis se pose et entre dans l'étoile
    const qp = seg(t, 8.5, 9.0), qd = seg(t, 9.0, 9.5), qe = seg(t, 9.5, 9.9);
    if (t > 8.5 && qe < 1) {
      const py = lerp(lerp(-120, IA.y - 260, easeOut(qp)), IA.y, easeIn(qe)), s = 1 - .85 * easeIn(qe);
      push(); translate(IA.x, py); scale(s); translate(-IA.x, -py);
      parchemin(IA.x, py, 150, { deroule: ease(qd) });
      pop();
    }
    // les trois fiches
    [0, 1, 2].forEach(i => {
      const t0 = 10.6 + i * .9, q = seg(t, t0, t0 + .8); if (q <= 0) return;
      const fin = [PILE.x + i * 16, PILE.y - i * 14];
      let p = arcPt([IA.x, IA.y], fin, 120, easeOut(q)), s = lerp(.3, 1, easeOut(q));
      if (i === 2) {                                                       // D : la fiche du dessus s'avance
        const qa2 = ease(seg(t, 13.5, 14.5));
        p = [lerp(p[0], PILE.x - 140, qa2), lerp(p[1], PILE.y - 40, qa2)]; s *= lerp(1, 1.18, qa2);
      }
      fiche(p[0], p[1], PILE.w * s, PILE.h * s, { cle: 'fiche' + i });
    });

    // ----- D : fil or vers le paragraphe du rapport, loupe, sceau -----
    const F = { x: PILE.x - 140, y: PILE.y - 40, w: PILE.w * 1.18, h: PILE.h * 1.18 };
    const qf = ease(seg(t, 14.5, 15.7));
    if (qf > 0) {
      const a = [F.x - F.w * .38, F.y - F.h * .24 + F.h * .17], b = [RAP.x + RAP.w * .2, RAP.y - RAP.h * .05];
      const P = []; for (let i = 0; i <= 24; i++) { const k = i / 24; P.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k) + Math.sin(k * Math.PI) * 160]); }
      const n = Math.max(2, Math.ceil(P.length * qf));
      boilSeed('fil');
      inkLine(P.slice(0, n), 2.4, KH.or, 'ink', .5);
      paint(ellPts(b[0], b[1], 34, 12, 20), { ink: KH.or, sw: 2 });           // le paragraphe source, entouré
      const L = P[Math.min(P.length - 1, n - 1)];
      if (t < 16.4) loupe(L[0], L[1] - 30, 46);
    }
    const qs = seg(t, 15.7, 16.7);
    if (qs > 0) {
      const monte = Math.sin(clamp(qs / .35) * Math.PI) * 40 * (qs < .35 ? 1 : 0), tombe = qs < .35 ? 0 : easeIn(seg(qs, .35, .7));
      const sy = lerp(F.y - F.h * .9, F.y + F.h * .2, tombe) - monte, ecrase = spring(t, 16.2, 8, 20) * .12;
      push(); translate(F.x + F.w * .22, sy); scale(1 + ecrase, 1 - ecrase); translate(-(F.x + F.w * .22), -sy);
      sceau(F.x + F.w * .22, sy, 58);
      pop();
    }
    const centreFiche = toScreen(F.x, F.y);
    camEnd();

    // ----- la narratrice, en petit, en bas à droite (elle porte la voix) -----
    const parle = t > .8 && t < 17.2 ? voixFactice(t - .8) : 0;
    narratriceImage(1730, H + 25, 380, { t, bouche: parle, alpha: ease(seg(t, .6, 1.4)), decalageCligne: 1.1 });

    // ----- transitions -----
    if (t < 1.0) brushWipe(.5 + t / 2, COLS);                                // la sortie de v1-01 se retire
    const qi = seg(t, 16.9, 18);
    if (qi > 0) {                                                            // iris en arche qui se referme sur la fiche
      const s = lerp(9, .02, easeIn(qi));
      irisShape(archePts(centreFiche[0], centreFiche[1] + 260 * s, 300 * s, 400 * s), KH.bleuNuit);
    }
  }

  LOOPS['v1-02-projet-phare'] = scene;
  LOOPS['v1-02-projet-phare'].len = 18;
})();
