# Storyboard — v2-01-ouverture (vidéo 2, ouverture)

> Statut : **validé le 5 décembre 2026** (avec le gag de Clawd).
> Fichiers prévus : scène `src/scenes/v2-01-ouverture.js`, vidéo `out/v2-01-ouverture.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **14 s** (336 images à 24 i/s), comme prévu au script. |
| **Rôle dans la vidéo 2** | Ouvrir la vidéo avec l'identité KHAOULA, retrouver la narratrice, et **présenter Clawd**, qui joue Claude, mon assistant IA. |
| **Logline** | La porte KHAOULA s'ouvre comme dans les vidéos 1 et 3 ; la narratrice présente son projet, et un petit personnage orange entre en trottinant, salue, puis attend son feu vert avant de se mettre au travail. |
| **Rythme** | `bpm: 72`, comme les vidéos 1 et 3. Calme, avec une pointe d'humour à l'arrivée de Clawd. |
| **Son (au montage)** | Musique dès 0 s ; voix à partir de 2,8 s (environ 10 s pour 27 mots). |

## L'arc de Clawd sur toute la vidéo 2

Curieux et pressé (clip 1) → appliqué (clips 2 à 5) → gêné quand il se trompe, puis content de corriger (clip 6) → fier, à côté de la narratrice (clip 9).
Ici, il entre **trop pressé**, se fait arrêter d'un regard, puis attend le feu vert : c'est la règle « il code, je décide », montrée sans un mot.

## Palette et lumière

- **Plan A** : bleu nuit, zellige or (le même motif que les vidéos 1 et 3 : on reconnaît la marque).
- **Plans B et C** : fond ivoire chaud.
- **Clawd** garde son orange (exception validée dans `CLAUDE.md`). C'est la couleur la plus vive de l'image : on le remarque tout de suite.
- **Rouge** : seulement la broche de la narratrice.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | zellige or sur bleu nuit | arche (contour or) |
| B | arche (cadre de la narratrice) | — |
| C | arche | une feuille de papier ivoire (lien vers le clip 2) |

## Plans minutés

### A · 0,0 – 2,6 s · Le zellige et l'arche · [entrée : fondu depuis le bleu nuit, 0,0 – 0,6 s]

- **Ce qu'on voit** : le zellige or se dessine du centre vers les bords (1,2 s), puis le contour d'une arche or se trace et s'ouvre comme un iris sur l'ivoire. C'est exactement l'ouverture de la vidéo 3 : les trois vidéos se répondent.
- **L'événement** : la porte s'ouvre.
- **Caméra** : lente poussée (zoom 1,00 → 1,05).
- **Lectures** :
  - 0,2 – 1,4 s : le zellige naît. **Zone réservée au titre : le centre** (« Le processus de création », de 0,6 à 2,0 s au montage).
  - 1,4 – 2,6 s : l'arche se trace et s'ouvre (`irisShape()`).

### B · 2,6 – 11,5 s · La narratrice, puis Clawd · [transition : suite de l'iris, sans coupe]

- **Ce qu'on voit** : la narratrice dans son arche, à droite (elle monte de 40 px en apparaissant). Elle parle. Sur « Voici Claude », **Clawd entre par la gauche** en trottinant, s'arrête au tiers gauche, sur le sol, et salue du bras. Puis il sort un **pinceau** et s'élance vers le centre… la narratrice dit « je décide » : Clawd s'arrête net, se retourne vers elle (un petit « ! »), range son pinceau derrière son dos et attend, bien droit.
- **L'événement** : Clawd arrive, veut foncer, et comprend qui décide.
- **Caméra** : fixe pendant que la narratrice parle ; léger recul (zoom 1,05 → 1,00) quand Clawd entre, pour faire de la place à deux.
- **Voix (validée, 27 mots)** : « Bonjour ! Dans cette vidéo, je vous montre comment j'ai créé mes trois vidéos, avec l'aide de l'IA. Voici Claude, mon assistant : il code, je décide. »
- **Lectures** :
  - 2,6 – 3,2 s : la narratrice apparaît (seule chose qui bouge).
  - 2,8 – 7,5 s : « Bonjour… avec l'aide de l'IA » ; elle seule à l'écran, un peu de jasmin flotte (calme).
  - 7,5 – 8,7 s : « Voici Claude » : Clawd entre en trottinant par la gauche (taille moyenne, `u` ≈ 24), s'arrête avec un petit tassement (`sq`) et salue (bras levé, yeux rieurs).
  - 8,7 – 9,8 s : « mon assistant : il code » : il sort le pinceau et part vers le centre, ravi (anticipation, puis élan).
  - 9,8 – 11,5 s : « je décide » : arrêt net (tassement), il se tourne vers la narratrice, « ! » au-dessus de la tête, pinceau caché derrière le dos ; il attend, avec un petit sourire gêné.
  - **Zone réservée au titre : le haut de l'écran**, de 8,0 à 10,5 s (« Claude · mon assistant IA » au montage, au-dessus de Clawd).

### C · 11,5 – 14,0 s · Le feu vert · [sortie : une feuille entre dans le champ]

- **Ce qu'on voit** : la narratrice sourit. Une **feuille de papier ivoire**, couverte de petites lignes or (sans lettres), descend en flottant depuis le haut gauche. Clawd la voit, la suit des yeux, l'attrape au vol, très content : il a enfin du travail.
- **L'événement** : Clawd reçoit sa première consigne.
- **Lectures** :
  - 11,5 – 12,3 s : la feuille descend ; Clawd lève les yeux (`lookY`).
  - 12,3 – 13,0 s : il l'attrape d'un petit saut ; cœur ou étoile qui pétille (emote).
  - 13,0 – 14,0 s : d'autres feuilles commencent à tomber derrière lui ; la caméra glisse vers la gauche, vers Clawd. Le clip 2 (le contexte : `CLAUDE.md` et le journal) commence avec ces feuilles.

## Vérification des règles

- [x] Un événement dans chaque plan (la porte s'ouvre, Clawd arrive et s'arrête, il reçoit sa feuille).
- [x] Pas de texte dans l'animation : la feuille porte des lignes or, pas de lettres ; titres au montage (centre en A, haut en B).
- [x] Une transition à chaque raccord : fondu, iris en arche, feuilles qui mènent au clip 2.
- [x] Clawd réagit à une cause (la phrase « je décide », la feuille qui tombe).
- [x] Aucun effet de moins de 0,3 s, pas de flash ni de secousse.
- [x] Deux motifs par plan au plus ; le rouge reste la broche.
- [x] Clawd est assez grand (`u` ≈ 24, plan moyen).

## À construire pour ce clip

1. Aucune nouvelle fonction de dessin importante. Réutilisés : `zellige()`, `arche()`, `irisShape()`, `narratriceImage()`, `parleVoix()`, `jasmin()`, et `clawd()` avec `feel()`, `stroll()`, `jump()`, les emotes (`!`, cœur).
2. Petits accessoires : `pinceau()` (tenu par `armR`) et `feuille()` (rectangle ivoire avec lignes or), dans `src/objets.js`.
3. `src/clawd.js` n'est **pas modifié** (règle de `CLAUDE.md`).

## Question

1. Le petit gag (Clawd fonce, puis s'arrête sur « je décide ») te plaît ? Ou tu préfères une entrée plus sage : il arrive, salue et attend ?
