# Storyboard — v1-01-ouverture (vidéo 1, ouverture)

> Statut : **validé le 1er décembre 2026** (phrase validée, fond ivoire au plan C, clip suivant : le projet phare).
> Fichiers prévus : scène `src/scenes/v1-01-ouverture.js`, vidéo `out/v1-01-ouverture.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 16 s (384 images à 24 i/s) |
| **Rôle dans la vidéo 1** | Ouvrir la vidéo, poser l'identité KHAOULA, puis la narratrice qui présente Khaoula. |
| **Logline** | Un zellige or se dessine dans la nuit et laisse la place au logo ; une arche s'ouvre comme une porte de Sidi Bou Saïd, et la narratrice accueille le spectateur pour lui présenter Khaoula. |
| **Rythme** | `bpm: 72` (un temps = 0,83 s). Calme, académique. |
| **Son (au montage)** | Signature sonore oud et tintement de 0 à 3 s ; voix synthétique à partir de 6,5 s. |

## Palette et lumière

- **Plans A et B** : bleu nuit dominant, zellige or, lumière or douce au centre (`glow()`).
- **Plans C et D** : l'arche s'ouvre sur un fond **ivoire** chaud : on passe de la nuit à la lumière, comme une porte qui s'ouvre sur le jour.
- **Rouge** : seulement la broche de la narratrice et un cœur d'étoile du zellige. Jamais plus.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | zellige or sur bleu nuit | — |
| B | zellige (en fond) | arche (contour or) |
| C | arche (cadre) | jasmin (quelques fleurs qui tombent) |
| D | arche | — |

## Plans minutés

### A · 0,0 – 3,5 s · Le zellige se dessine · [entrée : fondu depuis le bleu nuit, 0,0 – 0,8 s]

- **Ce qu'on voit** : écran bleu nuit. Au centre, le zellige or se dessine étoile par étoile, du centre vers les bords (`zellige({ apparition })`). Une seule étoile garde un cœur rouge. La lumière or respire doucement au centre.
- **L'événement** : le motif naît et remplit l'écran.
- **Caméra** : très lente poussée vers l'avant (zoom 1,00 → 1,04).
- **Lectures** :
  - 0,3 – 1,8 s : le motif apparaît au centre et s'étend (l'œil est au centre, là où est la lumière).
  - 1,8 – 3,5 s : le zellige est complet et se calme. **Zone réservée au titre : le centre** (logo KHAOULA posé au montage, de 2,0 à 3,5 s). Le centre du zellige reste plus pâle et sans cœur rouge, pour que le logo se lise.

### B · 3,5 – 6,0 s · L'arche s'ouvre · [transition : iris en forme d'arche, `irisShape()`]

- **Ce qu'on voit** : le logo disparaît (au montage, fondu de 3,3 à 3,7 s). Un contour d'arche or se trace au centre (`arche()`, à créer dans `src/khaoula.js`), en 0,8 s. Puis l'intérieur de l'arche s'ouvre comme un iris : derrière, le fond ivoire.
- **L'événement** : une porte s'ouvre.
- **Caméra** : la poussée continue, l'arche grandit jusqu'à occuper presque toute la hauteur.
- **Lectures** :
  - 3,5 – 4,4 s : le contour de l'arche se dessine (l'œil est déjà au centre).
  - 4,4 – 6,0 s : l'arche s'ouvre sur l'ivoire, jusqu'aux bords de l'image (iris lent, avec ralentissement à la fin).

### C · 6,0 – 13,5 s · La narratrice accueille · [transition : suite de l'iris, sans coupe]

- **Ce qu'on voit** : fond ivoire, un fin cadre d'arche or encadre l'image. La narratrice (`narratriceImage()`) entre doucement à droite : elle monte de 40 px en se dévoilant (fondu de 0,6 s), puis reste en buste, à droite, environ 900 px de haut. Elle respire, cligne des yeux et parle. Trois ou quatre fleurs de jasmin tombent lentement à gauche, sur des arcs.
- **L'événement** : elle parle au spectateur et lui présente Khaoula.
- **Caméra** : légère dérive vers la droite (20 px), jamais immobile.
- **Voix (validée, environ 16 mots)** : « Bonjour ! Je vous présente Khaoula : auditrice TI certifiée CISA, qui allie audit et intelligence artificielle. »
- **Lectures** :
  - 6,0 – 7,0 s : la narratrice apparaît (l'œil va vers elle : elle est la seule chose qui bouge).
  - 7,0 – 7,6 s : elle cligne des yeux et sourit : elle est vivante (petite respiration avant la parole).
  - 7,6 – 12,6 s : elle parle (bouche selon le volume de la voix).
  - 9,0 – 12,6 s : **zone réservée au titre : le tiers gauche** (nom « Khaoula Dhkar » en Playfair Display et la ligne « Auditrice TI · CISA · IA » en Montserrat, posés au montage). Le jasmin tombe **sous** cette zone, jamais devant.
  - 12,6 – 13,5 s : elle finit sa phrase et sourit (pause, pour que la phrase se pose).

### D · 13,5 – 16,0 s · Vers la suite · [sortie : `brushWipe()` lent, ivoire et or]

- **Ce qu'on voit** : la narratrice tourne légèrement le regard vers la gauche (image « bouche fermée », la tête reste fixe). De grands coups de pinceau ivoire et or balaient l'écran de gauche à droite, lentement (1,6 s pour couvrir).
- **L'événement** : on change de chapitre.
- **Lectures** :
  - 13,5 – 14,3 s : pause, elle sourit (le spectateur finit de lire le titre).
  - 14,3 – 16,0 s : le balayage couvre l'écran ; le clip suivant (son parcours) commence sous le pinceau.

## Vérification des règles

- [x] Un événement dans chaque plan (le zellige naît, l'arche s'ouvre, la narratrice parle, le pinceau tourne la page).
- [x] Pas de texte dans l'animation : logo et titres au montage, zones calmes prévues (centre en A, tiers gauche en C).
- [x] Une transition à chaque raccord : fondu depuis le bleu nuit, iris en arche, `brushWipe()` lent.
- [x] Aucun effet de moins de 0,3 s, pas de flash ni de secousse.
- [x] Deux motifs par plan au plus ; le rouge reste une petite touche.
- [x] Marges : la narratrice reste à au moins 96 px du bord droit ; le haut du voile à au moins 54 px du haut.
- [x] Rime avec la fin de la vidéo 1 (à prévoir) : la conclusion pourra refermer la même arche sur le zellige.

## À construire pour ce clip

1. `arche()` dans `src/khaoula.js` : contour d'arche tunisienne (arc outrepassé, petits clous dorés), réutilisable dans les trois vidéos.
2. La forme d'arche pour `irisShape()`.
3. Un paramètre `regard` ou un léger décalage pour le plan D : **à discuter**, car on ne modifie pas les images de la narratrice. Sinon, plan D sans changement de regard.
4. La voix réelle : en attendant, `voixFactice()`.

## Décisions

1. Phrase de la narratrice : validée.
2. Fond du plan C : ivoire.
3. Clip suivant : `v1-02` sur le projet phare (fiches de constat d'audit).
4. Plan D : pas de changement de regard (on ne modifie pas les images de la narratrice).
5. Jasmin : il tombe entre 6,0 et 9,2 s seulement, avant l'arrivée du titre, pour ne jamais passer devant.
