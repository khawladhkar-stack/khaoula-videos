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
- **Validation** : clip validé par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Relecture de l'énoncé, questions et ressources
- **Demande** : prendre connaissance de l'énoncé (`Projet de fin de session - LLM.pdf`) et me poser des questions ; puis lire mes deux présentations et m'expliquer le dossier `Motion-Design`.
- **Contexte fourni** : l'énoncé PDF, `Fiches de constats d'audit assistées par LLM1.pptx`, `Presentation_Accidents_Quebec.pptx`, l'archive `Motion-Design/editing-os-v3.zip`.
- **Résultat** :
  - 7 questions posées ; décisions : vidéo 3 élargie à l'artisanat, avatar de moi pour la vidéo 1, Copilot disponible, livrables dans `khaoula-videos`.
  - Les deux présentations résumées pour nourrir la vidéo 1 (chiffres et formule clé dans `RESUME-PROJET.md`).
  - Analyse du kit Editing OS : complément utile au kit p5.js (qui n'a pas de texte), mais pensé pour des reels verticaux et pour Mac.
- **Problème** : trois points mal couverts par le plan face à l'énoncé (contexte partagé entre outils, conservation des essais ratés, Design System utilisé pendant la production) ; la règle « pas de personne réelle » contredit l'idée d'avatar.
- **Correction** : nouveaux points ouverts dans `RESUME-PROJET.md` (style de l'avatar, Design System de référence, bibliothèque PDF → Markdown).
- **Lien de la conversation ou commit** : [à ajouter]
- **Suite (même jour), décisions** : avatar **réaliste** de moi pour la vidéo 1 (exception ajoutée dans `CLAUDE.md`, la règle « pas de personne réelle » reste valable pour tout le reste) ; Design System de référence : **celui de Claude (v1)** ; conversion PDF → Markdown : **pymupdf4llm**.
- **Suite, changement de cap sur le personnage** : j'ai d'abord choisi un avatar réaliste de moi, puis j'y ai renoncé. Trois options comparées : (A) portrait réaliste généré par IA qui parle, (B) portrait illustré animé par un outil de photo parlante, (C) narratrice peinte dans le kit. **Choix : C**, une narratrice tunisienne voilée fictive, peinte au pinceau. Pourquoi : cohérente avec les clips, gratuite, réutilisable dans la vidéo 3, et sans risque de confusion avec une vraie personne (A aurait pu faire croire que c'est moi). Pas de photo d'une vraie personne : pas de droits d'image. `CLAUDE.md` mis à jour.

## 2026-12-01 · Claude Code · Fiche de modèle de la narratrice (v1)
- **Demande** : peindre la narratrice choisie (option C) d'après la fiche validée : foulard bleu nuit bordé d'or, jasmin, haut ivoire avec frise mergoum, broche rouge, 4 expressions, bouche animée.
- **Contexte fourni** : `CLAUDE.md` (palette, règle « pas de personne réelle »), la fiche du personnage validée dans la conversation.
- **Résultat** : `src/personnage.js` (fonction `narratrice()`, expressions `accueillante`, `attentive`, `souriante`, `fiere`, respiration, clignements, `boucheVoix()` pour suivre le volume de la voix) ; `jasmin()` ajouté à `src/khaoula.js` ; fiche `src/scenes/fiche-narratrice.js` (boucle `narratrice`). Image : `out/stills/t1_00.png`, environ 1,7 s par image.
- **Problème** : 1re version, filet or coupé à droite du visage et vue de trois-quarts presque identique à la vue de face.
- **Correction** : filet or redessiné comme un contour fermé ; visage plus décalé et plus étroit en trois-quarts. Reste à juger avec Khaoula : expressions encore peu différentes, petit point parasite près de la joue en trois-quarts.
- **Validation** : clip validé par Khaoula le 1er décembre 2026.
- **Itération v2 (même jour), à ma demande « expressions plus marquées »** : chaque expression a maintenant sa forme propre. Souriante : yeux rieurs en arcs, bouche ouverte avec dents. Attentive : sourcils hauts relevés au centre, grands yeux, regard de côté, tête penchée. Fière : paupières mi-closes, sourcils bas vers le nez, menton relevé. Accueillante : large sourire entrouvert. Correction aussi : en trois-quarts, l'œil proche sortait du visage (c'était le point parasite) ; la « bouche 0 » de la fiche n'était pas fermée. La fiche de 8 narratrices prend 2,2 s par image ; un clip n'en montrera qu'une, donc beaucoup moins.
- **Itération v3 (même jour), à ma demande « voile plus fin, pas très ample sur le visage »** : contour de la tête resserré (largeur 6,4u → 5,1u, hauteur 7,2u → 6u), drapé moins large (épaules du voile 9,8u → 8u), plis, broche et jasmin rapprochés. Problème apparu : le bandeau du front dépassait du voile avec des coins carrés → bandeau raccourci. Le jasmin flottait hors du voile → recalé. Reste : quand la tête penche (souriante, fière), la 2e fleur de jasmin touche le haut du front. Rendu : 1,5 s par image pour la fiche.

## 2026-12-01 · ChatGPT + Claude Code · Narratrice v4 d'après une référence ChatGPT
- **Demande** : raffiner la narratrice. Claude Code m'a rédigé un prompt pour ChatGPT (reprenant les règles de `CLAUDE.md` : palette exacte, personnage fictif, aucun texte, style 2D peint redessinable par code) ; j'ai joint la fiche v3.
- **Contexte fourni** : à ChatGPT, le prompt et la fiche v3 ; à Claude Code, l'image produite par ChatGPT, gardée dans `docs/references/narratrice-chatgpt-v1.webp`.
- **Résultat** : `src/personnage.js` redessiné en s'inspirant de la référence, sans la copier : visage ovale affiné vers le menton, yeux en amande avec iris, reflet et trait de cils relevé, sourcils arqués, nez en trait, lèvres colorées, drapé enroulé sous le menton avec plis, coutures des manches, frise mergoum en losanges espacés, jasmin qui suit la tête.
- **Problèmes** : à la taille de la fiche, les traits épais du pinceau « ink » bouchaient les yeux (taches sombres), puis les sourcils étaient trop épais ; les yeux rieurs faisaient aussi des taches ; la frise était trop serrée.
- **Correction** : pinceau fin (`inkfine`) pour les cils et les yeux rieurs, sourcils allégés, frise espacée. Vérifié avec des zooms (`--crop`). Rendu de la fiche : 2,4 s par image (8 personnages ; un clip en aura un seul).
- **Leçon** : un outil d'image (ChatGPT) donne vite une bonne direction visuelle ; le code ne peut pas la copier telle quelle, il faut la traduire en formes simples, et vérifier chaque détail en zoomant.
- **Lien de la conversation ou commit** : [à ajouter : lien de la conversation ChatGPT]

## 2026-12-01 · Claude Code · Essai : la narratrice de ChatGPT utilisée telle quelle
- **Demande** : ne plus redessiner la narratrice par code, mais utiliser l'image de ChatGPT sans modification.
- **Contexte fourni** : la fiche ChatGPT (`docs/references/narratrice-chatgpt-v1.webp`).
- **Méthode** : animation par remplacement. Les 3 bouches de la rangée du bas (fermée, mi-ouverte, ouverte) sont découpées par un script Python et intégrées dans `src/assets-narratrice.js` (fonctionne hors ligne). `narratriceImage()` dans `src/personnage.js` affiche la bouche qui correspond au volume de la voix, avec une respiration très légère. Voix d'essai : `voixFactice()`, en attendant le vrai fichier audio.
- **Résultat** : `out/stills/t2_00.png`, vidéo d'essai de 6 s `out/essai-narratrice-image.mp4`. Rendu : environ 0,2 s par image, 10 fois plus rapide que la version peinte.
- **Problèmes** : (1) les 3 poses de ChatGPT n'étaient pas au même endroit (décalages de 14 et 26 px) → réalignement automatique par comparaison des pixels ; (2) le détourage passait par le bas de l'image et effaçait le haut ivoire → découpe plus haute et détourage depuis le haut et les côtés seulement ; (3) liseré blanc autour du personnage → retiré en grande partie.
- **Limites restantes** : image un peu floue en grand (environ 400 px de large agrandis 2,5 fois) ; la tête bouge très légèrement entre deux bouches ; pas de clignement des yeux ; fin pointillé clair au bord du voile. Solution prévue : demander à ChatGPT des images séparées, en haute résolution, sur fond transparent, dont une avec les yeux fermés.
- **Lien de la conversation ou commit** : [à ajouter]
- **Décision** : je garde l'image de ChatGPT telle quelle. Pourquoi : elle est plus fidèle à ce que je voulais que la version peinte, et le rendu est 10 fois plus rapide. `CLAUDE.md` et `RESUME-PROJET.md` mis à jour. Prochaine étape : demander à ChatGPT les images en haute résolution sur fond transparent, avec une version yeux fermés.

## 2026-12-01 · ChatGPT + Claude Code · Narratrice en haute résolution, avec clignement
- **Demande** : remplacer les images découpées par 4 images séparées que ChatGPT a produites avec mon prompt (bouche fermée, mi-ouverte, ouverte, yeux fermés ; fond transparent ; 1360 × 1500 px).
- **Contexte fourni** : les 4 images (originaux dans `docs/references/narratrice-*.webp`).
- **Résultat** : images réalignées sur « bouche fermée » et réduites à 1100 px de haut (`assets/narratrice/`, `src/assets-narratrice.js`). Ajout du clignement : l'image « yeux fermés » s'affiche environ 0,17 s toutes les 3 à 5 s, seulement quand la bouche est fermée. Image nette, plus de liseré blanc. Vidéo d'essai : `out/essai-narratrice-image.mp4` ; environ 0,1 à 0,2 s par image.
- **Problèmes** : même avec la consigne « même position », ChatGPT a décalé les images de 2 à 14 px → réalignement automatique sur la silhouette. Le premier clignement tombait pendant la parole, donc il était sauté → réglage `decalageCligne` pour le placer dans une pause (avec la vraie voix, il faudra le recaler sur les silences). Le bas du buste apparaissait → personnage descendu sous le bord de l'image.
- **Limite** : avec les yeux fermés, la tête bouge très légèrement (environ 10 px) ; à peine visible sur 4 images.
- **Lien de la conversation ou commit** : [à ajouter : lien de la conversation ChatGPT]

## 2026-12-01 · Claude Code · Storyboard de l'ouverture de la vidéo 1
- **Demande** : écrire le storyboard de l'ouverture de la vidéo 1.
- **Contexte fourni** : `CLAUDE.md` (style, mouvement, zones de titre), `ANIMATION_GUIDE.md` (format du storyboard, « lectures » minutées), la narratrice validée.
- **Résultat** : `storyboards/v1-01-ouverture.md`, 16 s en 4 plans : zellige qui naît (zone du logo au centre), arche qui s'ouvre de la nuit vers l'ivoire, narratrice qui présente Khaoula (zone du titre à gauche), sortie au pinceau. Chaque plan a ses lectures minutées et sa transition.
- **Problème** : la narratrice ne peut ni bouger la tête ni faire de geste (on ne modifie pas ses images) → l'action vient du décor (zellige, arche, jasmin) et de sa parole.
- **Correction** : en attente de validation ; 3 questions posées (phrase, fond du plan C, clip suivant).

## 2026-12-01 · Claude Code · Clip v1-01-ouverture (16 s)
- **Demande** : construire l'ouverture de la vidéo 1 après validation du storyboard (phrase validée, fond ivoire, clip suivant : projet phare).
- **Contexte fourni** : `storyboards/v1-01-ouverture.md` validé, `CLAUDE.md`, la narratrice.
- **Résultat** : `src/scenes/v1-01-ouverture.js` ; `arche()` et `archePts()` ajoutés à `src/khaoula.js` ; `narratriceImage()` accepte un fondu (`alpha`) et un décalage (`dy`) ; `src/config.js` réglé à 16 s et 72 bpm ; `studio.html` charge la scène à la place de la démo. Vidéo : `out/v1-01-ouverture.mp4` (384 images, environ 0,26 s par image, rendu en moins de 2 minutes).
- **Problèmes et corrections** :
  - Le fond bleu nuit disparaissait sur certaines images pendant l'apparition du zellige (écran ivoire avec une ellipse bleue). Essais : fond sorti de la caméra, puis petites étoiles ignorées ; le défaut changeait de place → défaut aléatoire de p5.brush. Correction : fond bleu nuit posé en aplat uni sans p5.brush (rendu identique). Les étoiles de moins de 12 px ne sont plus peintes.
  - Le grand cadre en arche passait sur le visage de la narratrice → arche plus petite, centrée sur elle : elle se tient dans la porte, et le tiers gauche reste libre pour le titre.
  - Jasmin trop petit, puis contour trop épais (taches brunes) → fleurs plus grandes, contour fin or pâle.
  - Le coup de pinceau final couvrait trop tôt, en brun → plus lent et plus clair.
- **Écart avec le storyboard** : la narratrice est dans une arche à droite au lieu d'un cadre sur toute l'image.
- **Validation** : clip validé par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Storyboard du clip v1-02 (projet phare)
- **Demande** : écrire le storyboard du clip sur le projet phare (fiches de constat d'audit).
- **Contexte fourni** : `CLAUDE.md`, ma présentation « Fiches de constats d'audit assistées par LLM », le clip v1-01 validé.
- **Résultat** : `storyboards/v1-02-projet-phare.md`, 18 s en 4 plans : le rapport arrive, les pages se rangent (script pymupdf4llm), l'IA guidée par le fichier de contexte produit les fiches, l'auditrice vérifie (fil or vers le paragraphe source) et scelle. Sans texte ni logo : l'IA est une étoile de zellige.
- **Choix** : chiffre affiché « 3 constats sur 3 retrouvés » (essai Rawdon), aucun gain de temps affirmé, car ma présentation le dit « supposé ».
- **En attente** : validation, et 3 questions (voix, clip v1-03 pour la comparaison sans/avec contexte, présence de la narratrice).

## 2026-12-01 · Claude Code · Clip v1-02-projet-phare (18 s)
- **Demande** : construire le clip du projet phare après validation du storyboard (voix validée, narratrice en petit dans un coin, comparaison sans/avec contexte reportée au clip v1-03).
- **Contexte fourni** : `storyboards/v1-02-projet-phare.md` validé, ma présentation sur les fiches de constat.
- **Résultat** :
  - `src/objets.js` (nouveau, réutilisable) : `page()` qui passe du désordre aux blocs rangés, `rapport()`, `rouleaux()`, `parchemin()`, `etoileIA()`, `fiche()`, `sceau()`, `loupe()`.
  - `src/scenes/v1-02-projet-phare.js` : rapport qui arrive et s'ouvre, pages qui traversent la presse et ressortent rangées, contexte qui se pose sur l'étoile, trois fiches, fil or vers le paragraphe source, loupe, sceau, iris en arche vers le bleu nuit. Narratrice en bas à droite.
  - Organisation : chaque clip est maintenant une boucle nommée, rendable à tout moment (`node render.mjs --loop=v1-01-ouverture --clip ...`) ; `studio.html` choisit le clip en cours ; `src/config.js` à 18 s.
  - Vidéo : `out/v1-02-projet-phare.mp4` (432 images, environ 0,44 s par image).
- **Problèmes et corrections** : les arcs partaient vers le bas (signe inversé dans `arcPt`) → corrigé ; la presse était plus petite que les pages → presse agrandie, la page passe dessous à plat et ressort rangée (vérifié image par image).
- **Limite** : quand la caméra recule (plan D), les objets sont petits ; le fil or reste lisible.
- **Validation** : clip validé par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Storyboard du clip v1-03 (sans contexte / avec contexte)
- **Demande** : écrire le storyboard du clip qui compare les essais sans contexte (A) et avec contexte (C).
- **Contexte fourni** : `CLAUDE.md`, ma présentation (diapos 6, 10, 11), les clips v1-01 et v1-02 validés, `src/objets.js`.
- **Résultat** : `storyboards/v1-03-contexte.md`, 18 s en écran partagé (gauche sans contexte, droite avec). Résultat 1 (VGQ) : le fil de la cause trouve son paragraphe à droite, retombe à gauche. Résultat 2 (AMP-CHUM) : à gauche 4 fiches pour 2 places, à droite 2 fiches qui s'emboîtent dans le corrigé manuel. Fin : l'arche de droite s'ouvre en grand.
- **Choix** : toujours montrer d'abord la droite (la règle), puis la gauche (l'erreur), pour une seule lecture à la fois ; mention d'honnêteté proposée (« un seul essai par niveau : des tendances, pas une preuve »).
- **En attente** : validation et 4 questions (voix, narratrice, clip suivant, mention d'honnêteté).

## 2026-12-01 · Claude Code · Clip v1-03-contexte (18 s)
- **Demande** : construire le clip sans contexte / avec contexte après validation du storyboard (voix validée, voix seule, mention d'honnêteté au montage, clip suivant : le parcours).
- **Contexte fourni** : `storyboards/v1-03-contexte.md` validé, ma présentation (diapos 6, 10, 11), `src/objets.js`.
- **Résultat** : `src/scenes/v1-03-contexte.js` en écran partagé (deux arches sur le bleu nuit). Résultat 1 : à droite le fil de la cause trouve son paragraphe, à gauche il cherche puis retombe, la bande se borde de rouge. Résultat 2 : silhouettes en pointillés du corrigé manuel ; à gauche 4 fiches dont 2 en trop (contour rouge, elles sortent de l'arche), à droite 2 fiches qui s'emboîtent et s'illuminent. Fin : la gauche s'éteint, l'arche de droite s'ouvre en grand sur le parchemin du contexte. `src/objets.js` : `fiche()` accepte `erreur` et `enTrop`, nouvelle `ficheVide()`. Vidéo : `out/v1-03-contexte.mp4` (environ 0,42 s par image).
- **Problèmes et corrections** : le rapport apparaissait au-dessus des arches avant leur ouverture → il n'arrive qu'une fois les arches ouvertes ; les fiches qui sortent vers le bas restaient visibles au bord → elles descendent plus loin.
- **Validation** : clip validé par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Storyboard du clip v1-04 (parcours)
- **Demande** : écrire le storyboard du clip sur mon parcours.
- **Contexte fourni** : `CLAUDE.md` (« Qui je suis »), les clips v1-01 à v1-03 validés.
- **Résultat** : `storyboards/v1-04-parcours.md`, 19 s en 5 plans autour d'un fil d'or qui avance de gauche à droite : le parchemin de v1-03 devient le fil ; porte bleue de Sidi Bou Saïd et 9 étoiles pour 9 ans d'audit ; médaille du CISA ; traversée vers un Québec d'hiver et l'étoile de l'IA ; nœud entre l'audit et l'IA, porte de lumière.
- **Choix** : aucune date ni sigle à l'écran (tout au montage) ; arc de couleur chaud → nuit d'hiver → lumière or ; l'étoile de l'IA reprend celle des clips précédents pour être reconnue.
- **En attente** : validation et 3 questions (voix, narratrice, clip suivant).

## 2026-12-01 · Claude Code · Clip v1-04-parcours (19 s)
- **Demande** : construire le clip du parcours après validation du storyboard (voix validée, narratrice en petit dans un coin, clip suivant : la conclusion).
- **Contexte fourni** : `storyboards/v1-04-parcours.md` validé, `CLAUDE.md` (« Qui je suis »).
- **Résultat** : `src/scenes/v1-04-parcours.js` : le parchemin de v1-03 devient un fil d'or ; porte bleue cloutée, jasmin, registres et 9 étoiles (9 ans d'audit) ; médaille du CISA qui s'accroche et se balance ; mer, nuit d'hiver, neige, toits et étoile de l'IA ; recul, nœud entre la médaille et l'étoile, arche de lumière qui remplit l'écran. Nouveaux : `porteBleue()` (dans `src/khaoula.js`, réutilisable pour la vidéo 3), `registres()`, `medaille()`, `vagues()`, `toits()`, `flocons()` (dans `src/objets.js`). Vidéo : `out/v1-04-parcours.mp4`.
- **Problèmes et corrections** :
  - Le fil d'or disparaissait quand il devenait plus long que l'écran (défaut de p5.brush sous la caméra, signalé dans le guide) → fil tracé en morceaux d'environ 600 px.
  - Le rendu s'est arrêté : un morceau du fil n'avait qu'un seul point → protection ajoutée (fil et vagues).
  - L'arche de lumière finale ne couvrait qu'une partie de l'écran → elle grandit davantage et se recentre.
  - Le mur derrière la porte formait un rectangle visible → mur retiré ; toits déplacés pour moins gêner la narratrice ; étoiles des années agrandies.
- **Validation** : clip validé par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Storyboard du clip v1-05 (conclusion)
- **Demande** : écrire le storyboard de la conclusion de la vidéo 1.
- **Contexte fourni** : `CLAUDE.md`, les clips v1-01 à v1-04 validés.
- **Résultat** : `storyboards/v1-05-conclusion.md`, 14 s en 4 plans : retour à la lumière et à la narratrice dans son arche ; mot de la fin avec un résumé visuel (médaille, fiche, étoile de l'IA) ; l'arche se referme en bleu nuit pendant que le zellige réapparaît des bords vers le centre ; signature KHAOULA et fondu au bleu nuit.
- **Choix** : la conclusion fait le chemin inverse de l'ouverture, pour que la vidéo forme une boucle (règle « faire rimer la fin avec le début » du guide).
- **En attente** : validation et 3 questions (phrase et type de poste, coordonnées, suite avec la vidéo 3).

## 2026-12-01 · Claude Code · Clip v1-05-conclusion (14 s)
- **Demande** : construire la conclusion de la vidéo 1 après validation du storyboard (phrase validée, coordonnées : LinkedIn, suite : la vidéo 3).
- **Contexte fourni** : `storyboards/v1-05-conclusion.md` validé, le clip d'ouverture v1-01.
- **Résultat** : `src/scenes/v1-05-conclusion.js` : la lumière or pâle devient ivoire, l'arche se trace et la narratrice revient ; mot de la fin avec la médaille, la fiche et l'étoile de l'IA en résumé ; la porte lumineuse rétrécit dans la nuit pendant que le zellige revient des bords vers le centre ; cœur rouge au même endroit qu'à l'ouverture ; fondu au bleu nuit. `zellige()` accepte `depuisBords`. Vidéo : `out/v1-05-conclusion.mp4`.
- **Problèmes et corrections** :
  - Au début, la forme de l'arche se voyait comme un bloc ivoire sur l'or pâle → le fond de la porte n'est peint qu'au moment où elle rétrécit.
  - Une ellipse bleu clair apparaissait à 8,9 s : un voile ivoire dessiné en aplat passait **sous** les formes peintes par p5.brush (qui s'affichent par-dessus) → le passage de l'ivoire au bleu nuit se fait dans la couleur du fond lui-même, et la zone calme n'est peinte qu'une fois la nuit installée.
- **Bilan de la vidéo 1** : 5 clips, 85 s d'animation (16 + 18 + 18 + 19 + 14).
- **Validation** : clip validé par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Script complet de la vidéo 1
- **Demande** : terminer la vidéo 1 (et non passer à la vidéo 3) ; première étape : le script complet.
- **Constat** : l'animation est finie, mais pas la vidéo. Les 5 clips font 85 s et leurs phrases environ 160 mots (70 s de voix), pour une vidéo visée de 2 min 15. Il manque aussi la voix réelle, la synchronisation des bouches, la musique et le montage.
- **Contexte fourni** : les 5 storyboards validés, mes deux présentations, `CLAUDE.md`.
- **Résultat** : `scripts/v1-script.md` : déroulé en 7 clips (2 nouveaux : `v1-06-donnees` sur le second projet, `v1-07-atouts` sur ce que j'apporte), 239 mots pour 2 min, texte complet de la voix, tableau des titres à poser au montage avec leur minutage et leur zone.
- **Choix proposé** : 2 min au lieu de 2 min 15 (total des trois vidéos d'environ 6 min 45, toujours dans la fourchette 6 à 8 min de l'énoncé).
- **En attente** : validation (nouveaux clips, durée, textes des sections 4 et 6).

## 2026-12-01 · Claude Code · Script validé, storyboards v1-06 et v1-07
- **Décisions** : script de la vidéo 1 validé (deux nouveaux clips, durée de 2 min, textes validés).
- **Résultat** : `storyboards/v1-06-donnees.md` (20 s : pluie de points dans 7 colonnes, flot à travers 5 étapes, tableau de bord muet avec une case rouge, retour au parchemin) et `storyboards/v1-07-atouts.md` (15 s : pont d'or entre l'audit et les données, puis encadrer, vérifier, documenter).
- **Choix** : raccords exacts avec les clips voisins (v1-06 part et revient sur l'image de fin de v1-03, car v1-04 commence ainsi ; v1-07 part et revient sur l'or pâle) ; réemploi des objets déjà vus pour que le spectateur les reconnaisse.
- **En attente** : validation des deux storyboards.

## 2026-12-01 · Claude Code · Clips v1-06-donnees (20 s) et v1-07-atouts (15 s)
- **Demande** : construire les deux nouveaux clips après validation de leurs storyboards.
- **Contexte fourni** : `storyboards/v1-06-donnees.md`, `storyboards/v1-07-atouts.md`, `scripts/v1-script.md`, ma présentation sur les accidents routiers.
- **Résultat** :
  - `src/scenes/v1-06-donnees.js` : le parchemin s'envole ; une pluie de points remplit 7 colonnes ; un flot traverse 5 stations (loupe, graphique, brosse qui balaie les points erronés, presse, cadre) et ressort rangé ; un tableau de bord muet se construit (barres, grille, courbe), une case rouge et un fil vers sa barre ; le tableau se range, le parchemin revient au centre (raccord avec v1-04).
  - `src/scenes/v1-07-atouts.js` : pont d'or entre les objets de l'audit et ceux des données ; l'étoile de l'IA encadrée par une grille de zellige, qui la retient quand elle pousse ; la loupe et le fil vers la source ; pages, dossier, sceau ; arche de lumière or pâle plein écran (raccord avec v1-05).
  - `src/objets.js` : `tableauDeBord()`, `brosse()`.
  - Vidéos : `out/v1-06-donnees.mp4`, `out/v1-07-atouts.mp4`.
- **Problèmes et corrections** : les socles des colonnes et les stations restaient visibles jusqu'à la fin de v1-06, ce qui cassait le raccord avec v1-04 → ils s'effacent avant le retour du parchemin. Dans v1-07, le fil de vérification traversait le cadre de l'étoile ; le courber davantage ne suffisait pas → l'étoile encadrée monte et rapetisse pendant la vérification, pour laisser la place au fil.
- **Bilan** : la vidéo 1 compte 7 clips, soit 2 min d'animation, dans l'ordre du montage : v1-01, v1-02, v1-03, v1-06, v1-04, v1-07, v1-05.
- **Validation** : clips validés par Khaoula le 1er décembre 2026.

## 2026-12-01 · Claude Code · Préparation du test des voix
- **Demande** : préparer le test des voix synthétiques pour la vidéo 1.
- **Contexte fourni** : `scripts/v1-script.md`, le choix de voix de `RESUME-PROJET.md`.
- **Résultat** : `docs/voix/test-voix.md` : texte de test d'environ 30 s qui réunit les pièges (Aslema, Khaoula, CISA, TI, SAAQ, 886 795, IA) avec les prononciations voulues et des astuces d'écriture ; trois outils à comparer (ElevenLabs, voix neuronales Microsoft par Clipchamp ou Azure, un troisième au choix) ; question de l'accent (France, Québec, touche tunisienne) ; grille de notation sur 35 ; consignes d'export (un fichier WAV par clip dans `assets/voix/`) pour la synchronisation des bouches. Dossiers `docs/voix/essais/` et `assets/voix/` créés.
- **À faire par moi** : écouter 2 ou 3 voix, remplir la grille, garder les essais, puis exporter les 7 fichiers de la voix retenue.

## 2026-12-04 · Claude Code · Voix : premier essai et gain de temps dans le script
- **Demande** : tester les voix ; ajouter au projet phare l'idée que l'IA fait gagner du temps à l'auditrice.
- **Contexte fourni** : `docs/voix/test-voix.md`, `scripts/v1-script.md`, mon essai `docs/voix/essais/clipchamp-france.m4a`.
- **Résultat** :
  - Outil de voix retenu : **la synthèse vocale gratuite de Windows 11 (Clipchamp)**. Raison : elle suffit pour le projet et ne coûte rien ; la comparaison se fait entre des voix du même outil (accent de France, du Québec).
  - Premier essai mesuré : 24 s pour le texte de test, environ 150 mots par minute (proche des 140 visés) ; pause d'1 s après « Aslema ! ».
  - Projet phare (script et storyboard v1-02) : « l'IA rédige **en quelques minutes** une fiche par constat. **Mon temps va à vérifier** chaque fiche contre le rapport, avant de la valider. »
- **Problème** : je n'ai pas mesuré le temps de l'IA (seulement le relevé manuel de Rawdon, 20 à 35 min) ; une phrase avec un chiffre précis ne serait pas prouvée. La première version de la phrase ajoutait 10 mots (environ 4 s de trop pour un clip de 18 s).
- **Correction** : formulation sans chiffre inventé (version B), fusionnée avec la phrase précédente : 44 mots au lieu de 40, environ 18 s de voix.
- **À venir** : la phrase d'ouverture dure 7,4 s avec cette voix, contre 5 s prévues dans v1-01 → allonger le moment où la narratrice parle quand le fichier `v1-01` sera prêt.
- **Suite (section 3, sans / avec contexte)** : même idée prolongée : « Avec mon contexte, chaque cause est appuyée par le rapport, l'IA retrouve le découpage humain, **et j'ai moins à corriger**. » Formulation prouvée par l'essai (sans contexte, l'IA invente une cause), sans parler de temps non mesuré. 48 mots au lieu de 45 (environ 19 s pour un clip de 18 s, à vérifier avec la vraie voix).

## 2026-12-04 · Claude Code · Bouche de la narratrice synchronisée sur la vraie voix
- **Demande** : faire suivre la bouche de la narratrice aux 7 fichiers de voix générés avec Clipchamp.
- **Contexte fourni** : les 7 fichiers audio, `scripts/v1-script.md`, les scènes v1-01 à v1-07.
- **Résultat** :
  - `scripts/extraire_voix.py` : mesure le volume de chaque voix 24 fois par seconde (une valeur par image) et écrit `src/voix-v1.js`.
  - `parleVoix(t, clip, début)` dans `src/personnage.js` remplace la voix factice : la bouche s'ouvre selon le vrai volume et se ferme dans les pauses.
  - Durées par clip : v1-01 8,2 s · v1-02 17,3 s · v1-03 19,3 s · v1-06 17,8 s · v1-04 15,1 s · v1-07 11,9 s · v1-05 9,0 s.
  - Débuts de la voix : v1-01 à 6,5 s (au lieu de 7,6, pour finir avant le pinceau de sortie) ; v1-02 et v1-04 à 0,6 s ; v1-06 à 1,35 s (laisse finir la voix de v1-03, qui déborde de 1,3 s au montage) ; v1-07 à 0,8 s ; v1-05 à 1,8 s (au lieu de 3,2 : la voix finit à 10,8 s, sur la fermeture de la porte).
- **Problème** : j'avais numéroté les fichiers audio dans l'ordre du montage (1 à 7), alors que le code cherchait chaque fichier par le nom de son clip (v1-06 passe avant v1-04 au montage). Les durées ne correspondaient pas : la conclusion semblait durer 15 s.
- **Correction** : fichiers renommés selon le nom du clip (montage n° 4 → `v1-06`, n° 5 → `v1-04`, n° 6 → `v1-07`, n° 7 → `v1-05`) ; tout tient dans les clips sans les allonger.
- **Rendu** : les 7 clips sont re-rendus avec la bouche synchronisée (`out/v1-0X-….mp4`, image seule pour le montage) ; une version de contrôle avec la voix placée au bon moment (`out/v1-0X-…-voix.mp4`). Ordre du montage : v1-01, v1-02, v1-03, v1-06, v1-04, v1-07, v1-05.

## 2026-12-04 · Claude Code · Clips renumérotés dans l'ordre du montage
- **Demande** : que les clips suivent l'ordre chronologique du script : 1 ouverture, 2 projet phare, 3 contexte, 4 données, 5 parcours, 6 ce que j'apporte, 7 conclusion.
- **Problème** : les numéros suivaient l'ordre de création (les clips « données » et « atouts » ajoutés après coup s'appelaient v1-06 et v1-07) ; dans le dossier `out/`, les vidéos apparaissaient dans le désordre, et cela avait déjà causé l'erreur de correspondance des fichiers de voix.
- **Correction** : renommage partout (scènes, storyboards, voix, vidéos, références dans le script, les storyboards et `studio.html`) : v1-06-donnees → **v1-04-donnees**, v1-04-parcours → **v1-05-parcours**, v1-07-atouts → **v1-06-atouts**, v1-05-conclusion → **v1-07-conclusion**. Les fichiers de voix reprennent ma numérotation d'origine (ordre du montage). Les entrées précédentes de ce journal gardent les anciens noms.

## 2026-12-04 · Claude Code · Vidéo 1 assemblée (version de contrôle)
- **Demande** : générer une vidéo qui réunit les 7 clips.
- **Résultat** : `scripts/assembler_v1.py` met les 7 clips bout à bout et place chaque voix au moment prévu → `out/video1-complete.mp4`, **2 min 00 exactement**, avec la voix. La voix de v1-03 (19,3 s) finit à 53,25 s, juste avant celle de v1-04 (53,35 s) : pas de chevauchement.
- **Reste pour la version finale** : musique et signature sonore, titres (Playfair Display, Montserrat) et sous-titres, au logiciel de montage.

## 2026-12-04 · Claude Code · Installation du kit Editing OS (montage par le code)
- **Demande** : suivre la recommandation du prof (cours 16 : HyperFrames + Whisper en local) et installer le kit Editing OS dans un dossier à part (choix A).
- **Contexte fourni** : la synthèse du cours 16, `Motion-Design/editing-os-v3.zip`.
- **Analyse du kit** : agents de montage pour vidéos face caméra, construits sur HyperFrames. Utiles pour la vidéo 1 : sous-titres, titres animés, mixage audio, transcription Whisper. Inutiles : coupe des silences et des erreurs (voix de synthèse déjà propre), images d'illustration. Pensé pour Mac et pour des reels verticaux.
- **Résultat** : kit copié dans `Documents\editing-os`, dépendances installées (HyperFrames 0.7.106). Vérification (`hyperframes doctor`) : Node, FFmpeg et disque OK.
- **Problèmes** : manquent le navigateur de rendu (Chrome Headless Shell) et whisper.cpp (pas de commande `brew` sous Windows) ; npm a bloqué trois scripts d'installation (esbuild, onnxruntime-node, protobufjs) ; mémoire libre faible (1,5 Go sur 15,7).
- **Correction** : avec mon accord, les trois scripts sont autorisés et Chrome Headless Shell est téléchargé (version 152). Nouvelle vérification : le rendu est prêt. Reste whisper.cpp : version Windows officielle repérée (`whisper-bin-x64.zip`, 9,2 Mo, sur la page GitHub de ggml-org/whisper.cpp) ; le script de transcription du kit cherche whisper avec `which`, une commande absente de Windows, donc il faudra l'adapter.

## 2026-12-04 · Claude Code · Whisper en local sous Windows
- **Demande** : installer la transcription locale (Whisper) recommandée par le prof, pour les sous-titres.
- **Résultat** :
  - Programme officiel `whisper-bin-x64.zip` (9,2 Mo, ggml-org/whisper.cpp, version b5907) dans `Documents\editing-os\outils\whisper-cpp\`.
  - Modèles téléchargés par le kit dans `Documents\editing-os\models\` : `small` (environ 470 Mo, français) et le détecteur de voix silero.
  - Essai sur `v1-01` : 8,1 s de voix transcrites en 14 s, un horodatage par mot.
- **Problème** : le script du kit cherchait Whisper avec `which` (commande Mac/Linux) et indiquait `brew install`.
- **Correction** : `scripts/transcribe-whisper.mjs` cherche d'abord la copie locale `whisper-cli.exe`, puis utilise `where` sous Windows.
- **Constat** : Whisper fait des fautes sur les noms (« Kaula » pour Khaoula, « alie » pour allie) et a entendu « Bonjour » au début. On gardera donc le texte exact du script pour les sous-titres, et Whisper ne servira qu'à placer chaque mot dans le temps.
- **Suite (transcription des 7 voix)** : les 7 fichiers sont transcrits (`Documents\editing-os\video-projects\khaoula-v1\voix\*.json`, environ 9 s chacun). Le contenu correspond au script, sauf le premier mot : la voix dit « Bonjour » et non « Aslema » (confirmé par moi). Script et storyboard v1-01 mis à jour. Les autres écarts sont des fautes de Whisper (« FARR » pour phare, « Lia » pour l'IA, « piton » pour Python), pas de la voix : les sous-titres reprendront le texte du script.

## 2026-12-04 · Claude Code · Montage final de la vidéo 1 avec HyperFrames
- **Demande** : assembler la vraie vidéo 1 par le code (recommandation du cours 16), avec titres, sous-titres, musique et lien LinkedIn.
- **Contexte fourni** : les 7 clips et les 7 voix, le tableau des titres de `scripts/v1-script.md`, les zones réservées des storyboards, la musique « Open Minded » de Kit Wheston (Unminus, licence Unminus), mon lien LinkedIn.
- **Résultat** :
  - `scripts/composer_v1.py` génère la composition HyperFrames `Documents\editing-os\video-projects\khaoula-v1\index.html` : 7 clips, 7 voix, 22 titres (Playfair Display et Montserrat, couleurs KHAOULA, apparition douce de 0,6 s), 41 lignes de sous-titres, fond musical. Polices et GSAP copiés en local (rendu hors ligne).
  - Musique : coupée à 2 min, fondus d'entrée (2,5 s) et de sortie (4 s), baisse automatique sous la voix (environ −37 dB sous la voix à −22 dB). Fichier gardé hors du dépôt (licence à documenter).
  - Vérification `hyperframes check` : 0 erreur, mise en page OK, 9/9 tests de contraste WCAG AA.
  - Rendu : `renders/video1-finale.mp4`, 1920 × 1080, 24 i/s, 2 min 00, 147 Mo, en 7 min 8 s.
- **Problèmes et corrections** :
  - Premier passage de `check` : 8 erreurs (titres simultanés sur une même piste, sorties sans « hard kill », registre des timelines non initialisé) → une piste par titre qui en chevauche un autre, `tl.set` après chaque fondu de sortie.
  - Les horaires des mots donnés par Whisper (modèle small) étaient faux par endroits (« projet » étalé de 1,7 à 4,6 s) → sous-titres calés sur les pauses réelles de la voix ; Whisper sert de contrôle du texte.
  - Lignes de sous-titres coupées sur « le » ou « de » → une ligne ne se termine plus sur un petit mot.
  - Première musique trop basse (−49 dB sous la voix, inaudible) → volume relevé et compression adoucie.

## 2026-12-04 · Claude Code · Sous-titres recalés, licence de la musique, script de la vidéo 3
- **Demande 1** : vers 1:00, le sous-titre « Avec neuf scripts… » arrivait avant la fin de « de 2016 à 2022 ».
- **Cause** : le texte était réparti selon le nombre de lettres ; les nombres (886 795, 2016, 2022) ont peu de lettres mais sont longs à dire.
- **Correction** (`scripts/composer_v1.py`) : une ligne qui finit sur une ponctuation finit à une vraie pause de la voix, et la suivante commence quand la voix reprend. Nouveau rendu : `renders/video1-finale.mp4` (108 Mo, 8 min 27 s).
- **Licence** : capture de la page Unminus de « Open Minded » (Kit Wheston), téléchargement gratuit « $0+ » : `docs/licences/unminus-open-minded.png`.
- **Demande 2** : commencer le script de la vidéo 3 (la Tunisie).
- **Résultat** : `scripts/v3-script.md`, brouillon : 8 clips, 2 min, environ 205 mots ; couscous (UNESCO 2020), harissa (UNESCO 2022), cuisine de rue, fêtes et douceurs, artisanat (Nabeul, Kairouan, Sidi Bou Saïd), accueil ; mots tunisiens Aslema, bnin, Saha. 3 questions en attente.
- **Suite, script v2 de la vidéo 3, à ma demande** : le premier brouillon était trop culinaire. Nouveau fil : paysages du nord au sud (forêts de Kroumirie, plages de Tabarka à Djerba, Sahara), histoire (Carthage, El Jem, Kairouan), puis la table qui réunit ces cultures. Couscous « souvent le dimanche » (et non le vendredi) ; images de piments rouges pour la harissa. 8 clips, 2 min, environ 197 mots. Une vidéo de présentation de la Tunisie servira d'inspiration seulement (droits d'auteur).
- **Suite, inspiration et Tunis** : deux films de « The Dreamer Wild and Free » regardés (sans voix : images seulement), idées notées dans `scripts/v3-script.md` sans réutiliser leurs images. À ma demande, Tunis ajoutée au clip de la côte (flamants roses du lac, médina) : clip 3 passé à 18 s, nord à 13 s, sud à 14 s ; total 2 min, environ 211 mots.
- **Suite** : « montagnes de Kroumirie » remplacé par « autour d'Aïn Draham, les montagnes… » (nom plus connu, plus facile à prononcer pour la voix).
- **Script de la vidéo 3 validé** (4 décembre 2026).
- **Storyboard v3-01-ouverture validé** : zellige et arche de la vidéo 1, narratrice, carte de la Tunisie au fil d'or (montagne, vague, dune, point rouge sur Tunis), plongée vers le nord. Durée 13 s (prise au clip du nord, 11 s).
- **Storyboard v3-02-nord validé** : crêtes dans la brume, chênes-lièges, envol vers la mer. Exception à la palette choisie par moi : un vert olive sourd (#5F6B3A), seulement dans ce clip, parce que la voix dit « vertes toute l'année ».
- **Storyboard v3-03-cote validé** : Tabarka, Sidi Bou Saïd, Djerba, puis Tunis au crépuscule (flamants roses, Porte de France) ; le soleil couchant devient le sable du sud.
- **Storyboard v3-04-sud validé** : dunes de Douz, oasis de Tozeur, nuit étoilée ; une étoile or ouvre le chapitre de l'histoire.
- **Storyboard v3-05-histoire validé** : fil d'or et trois arches (Carthage, El Jem, Kairouan) ; leurs lumières forment le plat du clip 6.
- **Storyboard v3-06-table validé** : couscous du dimanche partagé (mains), guirlandes de piments rouges au soleil, pot de harissa ; deux sceaux UNESCO. Exception validée : plus de rouge dans le plan des piments (5 s).
- **Storyboard v3-07-accueil validé** : brik et thé aux pignons, l'hôte ressert malgré le « non merci », jasmin qui couvre l'écran.
- **Storyboard v3-08-conclusion validé** : la narratrice revient, quatre petites arches résument le voyage, « Saha ! », l'arche se referme sur le zellige et le logo. **Les 8 storyboards de la vidéo 3 sont validés.**
- **Scène v3-01-ouverture construite** : `src/scenes/v3-01-ouverture.js` (13 s) ; nouveaux dans `src/khaoula.js` : `carteTunisie()` (contour simplifié d'environ 35 points, tracé progressif), `carteXY()`, `signeMontagne()`, `signeVague()`, `signeDune()`. Voix provisoire (`voixFactice`) en attendant `assets/voix/v3-01.m4a`. Première planche : carte trop petite et trait trop fin → carte agrandie (hauteur 680 → 780 px), trait et signes épaissis. Vidéo : `out/v3-01-ouverture.mp4`.
- **Clip v3-01 validé** (vidéo avec voix provisoire).
- **Scène v3-02-nord construite** : `src/scenes/v3-02-nord.js` (11 s) ; nouveaux dans `src/objets.js` : `OLIVE`, `crete()`, `chenLiege()`, `oiseau()`. Problème à la première planche : la mer apparaissait comme un rectangle plaqué, puis restait cachée derrière les collines → mer dessinée par-dessus avec un rivage courbe et un liseré de sable. Troncs affinés. Vidéo : `out/v3-02-nord.mp4`.
- **Clip v3-02 validé**.
- **Changement demandé** : le dernier mot de la vidéo 3 devient « Beslema ! » (au revoir) au lieu de « Saha ! » (script, storyboard v3-08, titre et prononciation).
- **Scène v3-03-cote construite** : `src/scenes/v3-03-cote.js` (18 s) ; nouveaux dans `src/objets.js` : `fort()`, `villageBlanc()`, `palmier()`, `flamant()` (rose = nuance rouge et ivoire). Problèmes à la première planche : lieux trop petits et trop rapides, flamants minuscules, lac brun, palmiers lourds → travelling ralenti, lieux agrandis, flamants deux fois plus grands, lac bleu doré, troncs et palmes affinés. Vidéo : `out/v3-03-cote.mp4`.
- **Correction demandée (clip 3)** : les flamants semblaient voler à reculons (pattes fines tendues = bec, cou épais = queue) → tête visible, bec noir recourbé vers l'avant, cou plus fin, pattes courtes. Lac en aplat uni (il disparaissait sur certaines images).
- **Clip v3-03 validé**.
- **Scène v3-04-sud construite** : `src/scenes/v3-04-sud.js` (14 s). Ciel et dunes en aplats unis (plus de disparitions), crêtes au pinceau. Problèmes à la première planche : dunes trop régulières (on aurait dit des vagues), étoile finale cachée derrière les palmiers → crêtes pointues et dissymétriques, étoile dessinée devant tout. Vidéo : `out/v3-04-sud.mp4`.
- **Clip v3-04 validé**.
- **Scène v3-05-histoire construite** : `src/scenes/v3-05-histoire.js` (20 s) ; nouveaux dans `src/objets.js` : `portCarthage()`, `amphitheatre()`, `minaret()`. Problèmes à la première planche : fil d'or invisible (ligne de deux points seulement), cour du minaret plus large que l'arche, arches encore visibles sous le cercle final (les traits au pinceau passent par-dessus un voile) → fil en 25 points, cour resserrée, traits qui pâlissent jusqu'à l'ivoire. Vidéo : `out/v3-05-histoire.mp4`.
- **Clip v3-05 validé**.
- **Scène v3-06-table construite** : `src/scenes/v3-06-table.js` (20 s) ; nouveaux dans `src/objets.js` : `platCouscous()` (motif de poterie de Nabeul), `vapeur()`, `main()`, `piment()`, `guirlandePiments()`, `potHarissa()`. Problèmes à la première planche : bras trop longs et paumes minuscules, piments trop petits, vapeur grise, voile final qui coupait le plat → mains redessinées (doigts en ellipses), piments agrandis, vapeur or pâle, fondu sur tout l'écran. Vidéo : `out/v3-06-table.mp4`.
- **Clip v3-06 validé**.
- **Scène v3-07-accueil construite** : `src/scenes/v3-07-accueil.js` (12 s) : verre de thé, brik qui se casse, assiette, louche, mains de l'hôte et de l'invité, jasmin. Problèmes à la première planche : objets trop petits, filet de thé invisible (ligne de deux points, même défaut que le fil d'or du clip 5) → caméra rapprochée (×1,25 et ×1,3), filet en 13 points. Vidéo : `out/v3-07-accueil.mp4`.
- **Clip v3-07 validé**.
- **Scène v3-08-conclusion construite** : `src/scenes/v3-08-conclusion.js` (12 s), même construction que la conclusion de la vidéo 1. Problèmes à la première planche : petites arches trop petites, traces grises après leur effacement, intérieur ivoire de la porte qui disparaissait, puis une tache bleue dans la porte (l'ellipse « zone calme » du logo, peinte au pinceau, passait par-dessus) → arches agrandies et retirées après le fondu, porte en aplat uni, zone calme peinte seulement après la fermeture. Vidéo : `out/v3-08-conclusion.mp4`.
- **Clip v3-08 validé. Les 8 clips de la vidéo 3 sont construits et validés** (voix provisoire ; manquent les vraies voix v3-01 à v3-08, puis le montage).
- **Vraies voix v3-01 à v3-08 intégrées** : copiées dans `assets/voix/`. `scripts/extraire_voix.py` accepte maintenant `v1` ou `v3` et écrit `src/voix-v3.js` (chargé dans `studio.html`). Bouche de la narratrice synchronisée dans les clips 1 et 8 (voix du clip 8 avancée à 0,5 s), clips rendus de nouveau.
- **Montage de la vidéo 3** : `scripts/composer_v3.py`, copie adaptée de `composer_v1.py` (8 clips, 13 titres aux zones des storyboards, mêmes sous-titres calés sur les pauses, même musique Unminus avec baisse sous la voix). `npx hyperframes check` réussi ; rendu dans `renders/video3-finale.mp4`.

## 2026-12-05 · Claude Code · Script de la vidéo 2 (v1)
- **Demande** : écrire le script de la vidéo 2, le processus de création.
- **Contexte fourni** : `CLAUDE.md` (sujet, durée 2 min 45, Clawd dans le rôle de Claude), `JOURNAL.md`, le script validé de la vidéo 3 (même format).
- **Résultat** : `scripts/v2-script.md`, 9 clips, environ 275 mots : contexte, Design System, narratrice, animation, itérations, voix et montage, leçons. Les erreurs réelles du journal (flamants, dunes, sous-titres) servent d'exemples.
- **Validation** : script validé par Khaoula le 5 décembre 2026.
- **Storyboard v2-01-ouverture** : `storyboards/v2-01-ouverture.md` (14 s) : même ouverture que les vidéos 1 et 3, puis Clawd entre, fonce avec son pinceau, s'arrête sur « je décide » et attend son feu vert ; une feuille tombe (lien vers le clip 2). Validé par Khaoula le 5 décembre 2026.
- **Scène v2-01-ouverture construite** : `src/scenes/v2-01-ouverture.js` (14 s), chargée dans `studio.html`. Problèmes à la première planche : pinceau invisible (dessiné en aplat p5, recouvert par la couche du pinceau p5.brush), feuille posée sur le visage de Clawd, Clawd un peu petit → pinceau peint avec `paint()`, feuille tenue plus haut, Clawd agrandi (u = 30), visage « déterminé » quand il fonce. Le rendu `--clip` plantait (erreur de shader WebGL) → rendu par images (`--frames`, reprise automatique) puis `--encode`. Voix factice en attendant `assets/voix/v2-01.m4a`. Vidéo : `out/v2-01-ouverture.mp4`.
- **Correction demandée (clip v2-01)** : « depuis la seconde 9 la vidéo est noire ». Cause : pendant le plantage WebGL, le rendu par images avait enregistré 85 images toutes noires (191 à 275), que la reprise considérait comme déjà faites. Images noires détectées par leur luminosité, supprimées et refaites. Une seule image (7,96 s) fait toujours perdre le contexte WebGL : remplacée par l'image précédente (invisible à 24 i/s). Contrôle : plus aucune image noire, sauf le fondu depuis le bleu nuit voulu au début.
- **Clip v2-01 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-02-contexte** : `storyboards/v2-02-contexte.md` (20 s) : pluie de feuilles en désordre, la grande feuille CLAUDE.md met de l'ordre (classeur), puis le journal se remplit, avec une tache (erreur) corrigée. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-02-contexte construite** : `src/scenes/v2-02-contexte.js` (20 s). Problèmes à la première planche : carnet devant Clawd, feuilles figées sur son visage → carnet décalé à droite, pluie de feuilles qui évite Clawd, pile posée plus haut. Écart avec le storyboard : `feuille()`, `classeur()` et `carnet()` restent dans la scène (pas encore dans `src/objets.js`). Rendu par images avec contrôle automatique des images noires. Vidéo : `out/v2-02-contexte.mp4`.
- **Clip v2-02 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-03-design-system** : `storyboards/v2-03-design-system.md` (18 s) : les points du carnet deviennent des pots de peinture ; Clawd peint la palette en bandes proportionnées (le rouge, une goutte), puis un zellige, une arche, deux pavés de traits pour les polices ; trois cadres de vidéos s'allument. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-03-design-system construite** : `src/scenes/v2-03-design-system.js` (18 s). Problèmes à la première planche : le zellige débordait de son carreau (la fonction remplit toute une grille), pots cachés derrière Clawd, Clawd sur le troisième cadre → étoile de zellige dessinée seule, pots déplacés sous la planche, Clawd recule à la fin. Vidéo : `out/v2-03-design-system.mp4` (432 images contrôlées, aucune noire).
- **Clip v2-03 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-04-narratrice** : `storyboards/v2-04-narratrice.md` (18 s) : Clawd peint la narratrice par le code (la vraie version abandonnée), elle ne convainc pas ; l'image de ChatGPT arrive dans un cadre doré ; elle se divise en ses 4 images, puis parle et cligne. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-04-narratrice construite** : `src/scenes/v2-04-narratrice.js` (18 s) : la vraie narratrice peinte par le code (`narratrice()`), puis les 4 images de ChatGPT affichées telles quelles (`_texNarr()`, lecture seule). Problèmes à la première planche : Clawd coupé en bas pendant le recul du début, narratrice peinte trop petite puis trop large pour la toile → Clawd entre par la gauche après le recul, taille ajustée. Le dévoilement de la peinture se fait avec un cache peint au pinceau (un aplat p5 passerait dessous). Vidéo : `out/v2-04-narratrice.mp4`.
- **Clip v2-04 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-05-animation** : `storyboards/v2-05-animation.md` (22 s) : Clawd attend le tampon de validation du storyboard, puis le code (lignes or) fait naître une image qui s'anime image par image, puis une planche-contact sur table lumineuse, avec un défaut repéré et corrigé. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-05-animation construite** : `src/scenes/v2-05-animation.js` (22 s) : storyboard et tampon, code et image qui s'anime, planche-contact avec le flamant à reculons repéré (cercle rouge) et corrigé. Problèmes à la première planche : flamant minuscule dans sa vignette, tête de Clawd dans le zoom final → flamant agrandi, Clawd sort avant le zoom. Vidéo : `out/v2-05-animation.mp4` (528 images contrôlées).
- **Clip v2-05 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-06-iterations** : `storyboards/v2-06-iterations.md` (22 s) : trois vraies erreurs (flamants à reculons, dunes en vagues, sous-titres en avance) ; à chaque fois drapeau rouge, Clawd gêné, correction, coche or ; puis une boucle or qui devient une onde de voix. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-06-iterations construite** : `src/scenes/v2-06-iterations.js` (22 s) : les trois erreurs (flamants retournés d'un coup de pinceau, dunes rondes qui deviennent pointues, sous-titre décalé sur le début de la voix), drapeau rouge et coche or, boucle qui devient une onde. Problème à la première planche : l'« écume » des dunes débordait du cadre → limitée au cadre. Vidéo : `out/v2-06-iterations.mp4` (528 images contrôlées).
- **Clip v2-06 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-07-voix-montage** : `storyboards/v2-07-voix-montage.md` (20 s) : l'onde passe dans un appareil de mesure relié à la bouche de la narratrice ; puis Clawd assemble la frise de montage (clips, titres, sous-titres, musique) ; la musique se creuse sous la voix. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-07-voix-montage construite** : `src/scenes/v2-07-voix-montage.js` (20 s) : une voix fabriquée sert à la fois aux barres, à l'aiguille et à la bouche (lien exact à l'image) ; frise de montage à 4 pistes ; musique qui se creuse sous la voix. Problèmes à la première planche : fil or arrivant sur le foulard, Clawd sur la narratrice, frise trop grise → fil jusqu'à la bouche, Clawd et appareil décalés, frise ivoire dorée. Vidéo : `out/v2-07-voix-montage.mp4`.
- **Clip v2-07 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-08-lecons** : `storyboards/v2-08-lecons.md` (17 s) : trois arches sur bleu nuit (rime avec v3-05) ; dans chacune Clawd rejoue une leçon (pinceau au centre de la cible, petites marches, loupe et coche) ; le jour se lève. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-08-lecons construite** : `src/scenes/v2-08-lecons.js` (17 s), même construction que v3-05. Le jour se lève avec un voile ivoire peint au pinceau (`paint()`), qui couvre aussi Clawd et les traits du pinceau. Problème à la première planche : Clawd collé au bord de la première arche → décalé. Vidéo : `out/v2-08-lecons.mp4` (408 images contrôlées).
- **Clip v2-08 validé** par Khaoula le 5 décembre 2026.
- **Storyboard v2-09-conclusion** : `storyboards/v2-09-conclusion.md` (14 s) : Clawd rejoint la narratrice, lui tend son pinceau puis le garde (chacun son rôle) ; trois cadres des trois vidéos ; merci ; la porte se referme comme dans les vidéos 1 et 3. Validé par Khaoula le 5 décembre 2026.
- **Scène v2-09-conclusion construite** : `src/scenes/v2-09-conclusion.js` (14 s), fermeture reprise de v3-08 (porte, nuit, zellige, zone calme, point rouge) ; Clawd entre dans la porte avec la narratrice. Pas de correction nécessaire à la première planche. Vidéo : `out/v2-09-conclusion.mp4` (336 images contrôlées). **Les 9 clips de la vidéo 2 sont construits** (voix provisoire ; manquent les vraies voix v2-01 à v2-09, puis le montage).
- **Clip v2-09 validé** par Khaoula le 5 décembre 2026. Les 9 clips de la vidéo 2 sont validés.

## 2026-12-05 · Claude Code · Vraies voix et montage de la vidéo 2
- **Demande** : intégrer mes 9 voix (générées dans Clipchamp) et monter la vidéo 2.
- **Résultat** : voix trouvées sous les noms `v02-01` à `v02-09` dans le dossier principal, copiées en `assets/voix/v2-0X.m4a` ; `src/voix-v2.js` généré (`extraire_voix.py v2`) et chargé dans `studio.html`. Toutes les voix tiennent dans leur clip.
- **Problème** : dans le clip 1, la vraie voix est plus lente que prévu : « je décide » tombe à 12,8 s, alors que Clawd s'arrêtait à 9,8 s.
- **Correction** : clip 1 allongé de 14 à 16 s ; le gag de Clawd suit un temps recalé sur les pauses de la voix (« Voici Claude » à 9,6 s, « je décide » à 12,8 s). Vidéo 2 : 2 min 47 au lieu de 2 min 45.
- **Montage** : `scripts/composer_v2.py`, copie adaptée de `composer_v3.py` (9 clips, 13 titres, sous-titres calés sur les pauses, même musique). `npx hyperframes check` réussi. Rendu : `renders/video2-finale.mp4`.
- **Correction après le premier rendu** : les noms des leçons (clip 8) tombaient sur Clawd, dans les arches → placés sous les arches (zone « note »). Vidéo finale : `renders/video2-finale.mp4` (2 min 47).
- **Correction demandée** : « le son est un peu haut que ma voix ». Mesure : la musique n'était qu'à environ 8 dB sous la voix, et la baisse automatique était trop douce (seuil 0,05, rapport 3). Correction dans `composer_v2.py` : musique à 0,45 au lieu de 0,9, baisse plus forte (seuil 0,02, rapport 8). Mesuré après : musique environ 22 dB sous la voix pendant qu'elle parle, environ 10 dB sous dans les silences. Rendu refait.

## 2026-12-10 · Claude Code · README du projet et Design System
- **Demande** : compléter `Design-System.html` avec la production, puis écrire le `README.md` du projet (intentions, contexte, outils, étapes, itérations, difficultés, apprentissages, liens).
- **Résultat** : `Design-System.html` version 2 (blocs « à compléter » remplis, 10 captures intégrées, vérifié dans le navigateur) copié à la racine du dépôt ; `README.md` du projet écrit ; le README d'origine du kit déplacé dans `docs/README-ClaudeAnimationBase.md`.
