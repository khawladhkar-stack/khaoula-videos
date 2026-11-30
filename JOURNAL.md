# Journal de bord — Projet vidéos KHAOULA

Une entrée par séance. Ce journal alimente le README.md, le Design-System.html et la vidéo 2.

Modèle :

```
## AAAA-MM-JJ · Outil · Sujet
- Demande :
- Contexte fourni :
- Résultat :
- Problème :
- Correction :
- Lien de la conversation ou commit :
```

---

## 2026-11-23 · Claude (chat) · Design System KHAOULA v1
- **Demande** : créer un guide graphique pour produire les 3 vidéos à partir de mon Design System texte KHAOULA v1.0.
- **Contexte fourni** : le Design System v1.0 (identité, palette, typographies, motifs, mise en page, composants, animation, audio, déclinaison des 3 vidéos, prompt réutilisable).
- **Résultat** : un Design System publié (tokens de couleurs et de typographie, 13 composants 16:9, storyboards des 3 vidéos, prompts de génération, contrôle qualité), plus des logos, des motifs, des fonds et des écrans d'ouverture et de conclusion en PNG.
- **Itérations** :
  - Le premier zellige (octogones et étoile) ressemblait à une grille → redessiné en motif « étoile et croix », plus fidèle au zellige.
  - Les titres longs (vidéos 2 et 3) dépassaient de l'arche de l'écran d'ouverture → arche élargie de 880 à 1040 px et titres sur deux lignes.
  - Les chiffres de Playfair Display (« 2026 », « 9 ») étaient en style ancien, peu lisibles → chiffres alignés.
  - Les icônes or sur fond ivoire manquaient de contraste (2,1:1) → icônes en bleu nuit sur ivoire, or sur bleu nuit.
- **Lien de la conversation** : [à ajouter : Partager → copier le lien]

## 2026-11-30 · Claude (chat) · Analyse de l'énoncé du projet
- **Demande** : lire l'énoncé et me poser des questions.
- **Écarts relevés** : durée totale de 6 à 8 min alors que nos storyboards faisaient environ 8 min 10 ; la vidéo 1 doit valoriser l'expertise en IA ; le Design System doit être un fichier `Design-System.html` qui montre aussi les itérations, les choix, les difficultés et les apprentissages ; il faut garder les traces du processus.
- **Décisions** : vidéo 1 orientée recherche d'emploi (audit + IA) avec le projet de fiches de constat comme preuve ; voix synthétique ; 7 min au total (2 min 15 / 2 min 45 / 2 min proposés) ; remise sur Moodle fin décembre ; ce journal tenu dès maintenant.

## 2026-11-30 · Claude (chat) · Choix de l'outil d'animation
- **Choix** : le dépôt GitHub ClaudeAnimationBase (p5.js + p5.brush, licence MIT), piloté par Claude Code.
- **Pourquoi** : l'énoncé encourage les assistants de programmation pour l'animation ; le dépôt impose une méthode (storyboard → construction → planches-contacts → corrections) qui rend chaque itération visible.
- **Adaptations prévues** : Clawd seulement dans la vidéo 2, dans le rôle de Claude ; palette et motifs KHAOULA peints au pinceau ; pas de texte dans l'animation (titres ajoutés au montage) ; rendu limité aux moments forts, car il est lent sans carte graphique dédiée.
- **Changement par rapport au Design System v1** : 24 images par seconde au lieu de 30, pour accélérer le rendu (24 est aussi le standard de l'animation).
- **Fichier de contexte créé** : `CLAUDE.md`.

## 2026-11-30 · Claude Code · Test de vitesse, palette et premier zellige
- **Demande** : mesurer le temps de rendu d'une image, décider si j'évite les remplissages aquarelle, créer `src/khaoula.js` (palette + premier motif zellige) et le montrer sur une image fixe.
- **Contexte fourni** : `CLAUDE.md`, `RESUME-PROJET.md`, `ANIMATION_GUIDE.md`.
- **Résultat** :
  - Installation des dépendances (`npm install`). Le rendu utilise la puce graphique intégrée Intel UHD (pas de carte dédiée).
  - Test de vitesse sur la démo du kit (fonds en aquarelle `fill`) : **environ 5 s par image** (de 2,2 à 6,5 s sur 13 images d'affilée). C'est plus que la limite de 2 s fixée dans `CLAUDE.md` → **décision : pas de `fill` dans les fonds**, seulement `wash` (aplats) et `hatch`.
  - `src/khaoula.js` : constante `KH` (bleu nuit, ivoire, or, rouge, encre), `PAL.paper = KH.ivoire`, `PAL.ink = KH.encre`, et la fonction `zellige()` (étoiles à 8 branches et croix, lignes fines, option de cœur rouge et d'apparition progressive du centre vers les bords).
  - Planche d'essai `src/scenes/essai-khaoula.js` (boucle `khaoula`) : or sur bleu nuit à gauche, bleu nuit sur ivoire à droite. Image : `out/stills/t1_00.png`. **1,6 s par image**, sous la limite, grâce aux lignes et aplats sans aquarelle.
- **Problème** : la démo du kit est 3 fois trop lente pour mon portable ; 7 minutes de vidéo prendraient environ 14 h de rendu avec ce style de fond.
- **Correction** : motifs en lignes fines et fonds en aplat ; rendre seulement les moments forts, avec `--frames --workers=2` pour les longs rendus.
- **Lien de la conversation ou commit** : [à ajouter après validation]
