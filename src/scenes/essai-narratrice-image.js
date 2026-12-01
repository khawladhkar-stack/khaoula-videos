// essai-narratrice-image.js : essai de la narratrice ChatGPT utilisée telle quelle (boucle autonome).
//   studio.html?loop=narratriceImage  ou  node render.mjs --loop=narratriceImage --stills=2 --out=out/stills
// Fond bleu nuit et zellige or à gauche (zone calme réservée au titre à droite du personnage... ici à gauche).
(() => {
  LOOPS.narratriceImage = t => {
    zellige(0, 0, W, H, { fond: KH.bleuNuit, couleur: mixCol(KH.bleuNuit, KH.or, .45), pas: 200, trait: .5, cle: 'fond' });
    glow(1300, 520, 520, KH.or, .22);
    narratriceImage(1300, H + 70, 1060, { bouche: voixFactice(t), t });
  };
  LOOPS.narratriceImage.len = 6;
})();
