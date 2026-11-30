// essai-khaoula.js : planche d'essai de la palette et du zellige KHAOULA (boucle autonome, pas un clip).
//   studio.html?loop=khaoula  ou  node render.mjs --loop=khaoula --stills=1 --out=out/stills
(() => {
  LOOPS.khaoula = t => {
    // gauche : or sur bleu nuit ; droite : bleu nuit sur ivoire
    zellige(0, 0, W / 2, H, { fond: KH.bleuNuit, couleur: KH.or, coeur: 1, cle: 'gauche' });
    zellige(W / 2, 0, W / 2, H, { fond: KH.ivoire, couleur: KH.bleuNuit, trait: .6, cle: 'droite' });
    boilSeed('filet');
    inkLine([[W / 2, -10], [W / 2 + 2, H / 2], [W / 2, H + 10]], 1.4, KH.or, 'ink', .5);   // filet or entre les deux
    glow(W / 4, H / 2, 380, KH.or, .18 + .04 * wob(t, .3));                                // lumière douce et vivante
  };
  LOOPS.khaoula.len = 4;
})();
