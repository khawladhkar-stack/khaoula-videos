// fiche-narratrice.js : fiche de modèle de la narratrice (boucle autonome, référence seulement).
//   studio.html?loop=narratrice  ou  node render.mjs --loop=narratrice --stills=1 --out=out/stills
// Comme les fiches du kit, c'est le seul endroit où de petites étiquettes sont permises.
(() => {
  const etiquette = (txt, x, y) => letter(txt, x, y, 22, KH.encre, { alpha: .75 });
  LOOPS.narratrice = t => {
    boilSeed('fond');
    paint(rectPts(-20, -20, W + 40, H + 40), { wash: KH.ivoire, ink: null });
    const cw = W / 4, u = 15;
    // rangée 1 : de face, les quatre expressions
    ['accueillante', 'attentive', 'souriante', 'fiere'].forEach((ex, i) => {
      narratrice(cw * i + cw / 2, 470, u, { expr: ex, t: t + i * .9, cle: 'f' + i });
      etiquette(ex, cw * i + cw / 2, 505);
    });
    // rangée 2 : trois-quarts, puis trois ouvertures de bouche
    narratrice(cw / 2, 1010, u, { vue: 'trois-quarts', expr: 'accueillante', t: t + .4, cle: 'q' });
    etiquette('trois-quarts', cw / 2, 1045);
    [0, .5, 1].forEach((b, i) => {
      narratrice(cw * (i + 1) + cw / 2, 1010, u, { expr: 'accueillante', bouche: b, t: t + 2 + i, cle: 'b' + i });
      etiquette('bouche ' + b, cw * (i + 1) + cw / 2, 1045);
    });
    boilSeed('filets');
    inkLine([[60, 540], [W / 2, 542], [W - 60, 540]], .8, KH.or, 'inkfine', .5);
  };
  LOOPS.narratrice.len = 4;
})();
