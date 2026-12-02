// v1-07-atouts.js : ce que j'apporte (15 s). Storyboard : storyboards/v1-07-atouts.md
// Au montage : après v1-04, avant v1-05 (commence et finit sur l'or pâle plein écran).
//   A 0–4,5 s    l'audit à gauche, les données à droite, un pont d'or les relie   (titre : en haut)
//   B 4,5–8 s    j'encadre l'IA : une grille de zellige autour de l'étoile, qui la retient
//   C 8–11 s     je vérifie : la loupe sur la fiche, le fil vers la source
//   D 11–15 s    je documente : pages, dossier, sceau ; arche de lumière plein écran (titre : centre)
//   node render.mjs --loop=v1-07-atouts --clip --out=out/v1-07-atouts.mp4
(() => {
  const OR_PALE = mixCol(KH.or, KH.ivoire, .6);
  const ETOILE = { x: 960, y: 470, r: 80 }, CADRE = 230;

  function scene(t) {
    push(); noStroke(); fill(mixCol(OR_PALE, KH.ivoire, ease(seg(t, 0, 1.0)))); rect(-60, -60, W + 120, H + 120); pop();

    // ----- A : deux langages, un pont -----
    const ecarte = ease(seg(t, 4.5, 5.3));                        // B : les deux groupes s'écartent et sortent
    const qg = backOut(seg(t, .6, 1.1)), qd = backOut(seg(t, 1.0, 1.5));
    if (qg > 0 && ecarte < 1) {
      const dx = -ecarte * 700;
      push(); translate(dx, 0);
      push(); translate(470, 520); scale(qg); translate(-470, -520);
      medaille(380, 330, 36, { rot: Math.sin(t * 1.2) * .05, cle: 'aMed' });
      fiche(540, 540, 120, 160, { cle: 'aFiche' });
      pop(); pop();
    }
    if (qd > 0 && ecarte < 1) {
      const dx = ecarte * 700;
      push(); translate(dx, 0);
      push(); translate(1420, 520); scale(qd); translate(-1420, -520);
      tableauDeBord(1440, 680, 300, 300, { rouge: 1, t, cle: 'aDb' });
      boilSeed('aPts');
      for (let k = 0; k < 15; k++) paint(ellPts(1290 + (k % 5) * 18, 300 + Math.floor(k / 5) * 18, 5, 5, 8), { wash: KH.bleuNuit, ink: null });
      pop(); pop();
    }
    const qp = ease(seg(t, 1.2, 3.0)) * (1 - ecarte);
    if (qp > 0) {
      const a = [640, 470], b = [1270, 470], P = [];
      for (let i = 0; i <= 24; i++) { const q = i / 24; P.push([lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(q * Math.PI) * 190]); }
      boilSeed('pont'); inkLine(P.slice(0, Math.max(2, Math.ceil(P.length * qp))), 2.6, KH.or, 'ink', .5);
      const ql = seg(t, 3.0, 4.5);                                 // une lumière fait l'aller-retour sur le pont
      if (ql > 0 && ql < 1) { const k = ql < .5 ? ease(ql * 2) : 1 - ease((ql - .5) * 2), L = P[Math.round(k * 24)]; glow(L[0], L[1], 70, KH.or, .6); }
    }

    // ----- B : l'étoile de l'IA, encadrée par une grille de zellige -----
    const qe = easeOut(seg(t, 4.6, 5.5)), sortB = ease(seg(t, 10.6, 11.1));
    if (qe > 0 && sortB < 1) {
      const pousse = Math.sin(clamp(seg(t, 6.8, 7.4)) * Math.PI) * 55 - spring(t, 7.4, 6, 18) * 20;   // elle pousse, le cadre la retient
      const monte = ease(seg(t, 8.0, 8.8)), s = (1 - sortB) * lerp(1, .45, monte);   // C : elle monte et rapetisse pour laisser la place
      push(); translate(ETOILE.x, lerp(ETOILE.y, 210, monte)); scale(s); translate(-ETOILE.x, -ETOILE.y);
      const qz = seg(t, 5.5, 6.8);
      if (qz > 0) {
        zellige(ETOILE.x - CADRE, ETOILE.y - CADRE, 2 * CADRE, 2 * CADRE, { couleur: mixCol(KH.or, KH.ivoire, .2), pas: 115, trait: .5, apparition: ease(qz), cle: 'grille' });
        const bord = 1 + .04 * Math.max(0, pousse) / 55;          // le cadre se tend un peu quand elle pousse
        boilSeed('cadreIA');
        paint(rrPts(ETOILE.x - CADRE * bord, ETOILE.y - CADRE, 2 * CADRE * bord, 2 * CADRE, 18), { ink: KH.or, sw: 2.2 * ease(qz) + .1 });
      }
      etoileIA(lerp(ETOILE.x, ETOILE.x, 0) + pousse, lerp(-150, ETOILE.y, qe), ETOILE.r, { t, eclat: .5, cle: 'iaB' });
      pop();
    }

    // ----- C : je vérifie -----
    const qf = easeOut(seg(t, 8.0, 8.8));
    if (qf > 0 && sortB < 1) {
      const s = 1 - sortB, fx = lerp(ETOILE.x, 1330, qf), fy = lerp(210, 560, qf);
      push(); translate(960, 540); scale(s); translate(-960, -540);
      page(560, 600, 170, 230, { rangee: 1, cle: 'source' });
      fiche(fx, fy, 170 * lerp(.3, 1, qf), 225 * lerp(.3, 1, qf), { cle: 'cFiche' });
      const ql = seg(t, 8.8, 9.8);
      if (ql > 0 && ql < 1) loupe(lerp(1280, 1390, ql), lerp(470, 640, ql), 50, { cle: 'cLoupe' });
      const qk = ease(seg(t, 9.6, 10.5));
      if (qk > 0) {
        const a = [1330 - 170 * .41, 560 - 225 * .24 + 225 * .17], b = [560, 560], P = [];
        for (let i = 0; i <= 20; i++) { const q = i / 20; P.push([lerp(a[0], b[0], q), lerp(a[1], b[1], q) - Math.sin(q * Math.PI) * 130]); }
        boilSeed('cFil'); inkLine(P.slice(0, Math.max(2, Math.ceil(P.length * qk))), 2.2, KH.or, 'ink', .5);
        if (qk >= 1) { boilSeed('cCercle'); paint(ellPts(560, 560, 40, 14, 18), { ink: KH.or, sw: 2 }); }
      }
      pop();
    }

    // ----- D : je documente -----
    const D = { x: 960, y: 590, w: 230, h: 300 };
    if (t > 11.0) {
      [0, 1, 2, 3].forEach(i => {
        const q = easeOut(seg(t, 11.0 + i * .18, 11.45 + i * .18)); if (q <= 0) return;
        if (t < 12.0) page(D.x + (3 - i) * 4, lerp(-200, D.y - i * 3, q), D.w, D.h, { rangee: 1, cle: 'dp' + i });
      });
      if (t >= 11.8) rapport(D.x, D.y, D.w, D.h, { ouvert: 1 - ease(seg(t, 11.8, 12.4)), cle: 'dossier' });
      const qs = seg(t, 12.4, 13.2);
      if (qs > 0) {
        const monte = qs < .3 ? Math.sin(qs / .3 * Math.PI) * 30 : 0, tombe = easeIn(seg(qs, .3, .8)), sy = lerp(D.y - 330, D.y + 30, tombe) - monte;
        const ec = spring(t, 12.8, 8, 20) * .12;
        push(); translate(D.x, sy); scale(1 + ec, 1 - ec); translate(-D.x, -sy); sceau(D.x, sy, 62, { cle: 'dSceau' }); pop();
      }
    }
    // l'arche de lumière or pâle remplit l'écran (comme à la fin de v1-04)
    const qa = seg(t, 13.2, 15);
    if (qa > 0) {
      const s = lerp(.15, 7, easeIn(qa)), ax = D.x, ay = lerp(D.y, H / 2, ease(qa));
      boilSeed('archeLum');
      paint(archePts(ax, ay + 200 * s, 360 * s, 520 * s), { wash: OR_PALE, ink: null });
      if (s < 2.2) arche(ax, ay + 200 * s, 360 * s, 520 * s, { trait: 1.6, cle: 'archeL' });
    }

    // ----- la narratrice, en petit, en bas à droite -----
    const parle = t > .8 && t < 13.2 ? voixFactice(t - .8) : 0;
    narratriceImage(1730, H + 25, 380, { t, bouche: parle, alpha: ease(seg(t, .3, 1.1)) * (1 - ease(seg(t, 14.0, 14.8))), decalageCligne: 3.0 });
  }

  LOOPS['v1-07-atouts'] = scene;
  LOOPS['v1-07-atouts'].len = 15;
})();
