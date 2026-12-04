# Storyboard — v3-01-ouverture (vidéo 3, ouverture)

> Statut : **validé le 4 décembre 2026** (13 s, point rouge sur Tunis).
> Fichiers prévus : scène `src/scenes/v3-01-ouverture.js`, vidéo `out/v3-01-ouverture.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **13 s** (312 images à 24 i/s) au lieu des 11 s du script : voir la décision 1. |
| **Rôle dans la vidéo 3** | Ouvrir la vidéo, retrouver l'identité KHAOULA et la narratrice de la vidéo 1, puis annoncer le voyage. |
| **Logline** | Le zellige or de la vidéo 1 renaît dans la nuit, une arche s'ouvre sur la lumière ; la narratrice salue en tunisien et, à côté d'elle, la carte de la Tunisie se dessine au fil d'or, avec trois points : le nord, la côte, le sud. |
| **Rythme** | `bpm: 72`, comme la vidéo 1. Calme et chaleureux. |
| **Son (au montage)** | Musique dès 0 s ; voix à partir de 3,0 s. |

## Palette et lumière

- **Plan A** : bleu nuit, zellige or (même motif que la vidéo 1 : le spectateur reconnaît la marque).
- **Plans B et C** : fond ivoire chaud, comme une porte qui s'ouvre sur le jour.
- **Rouge** : la broche de la narratrice et **un seul point rouge sur la carte : Tunis**, la capitale. Jamais plus.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | zellige or sur bleu nuit | arche (contour or) |
| B | arche (cadre) | carte de la Tunisie (fil d'or) |
| C | carte | — |

## Plans minutés

### A · 0,0 – 2,6 s · Le zellige et l'arche · [entrée : fondu depuis le bleu nuit, 0,0 – 0,6 s]

- **Ce qu'on voit** : le zellige or se dessine du centre vers les bords (plus vite que dans la vidéo 1 : 1,2 s). Le contour d'une arche or se trace par-dessus, puis s'ouvre comme un iris sur le fond ivoire.
- **L'événement** : la porte s'ouvre, le voyage commence.
- **Caméra** : lente poussée vers l'avant (zoom 1,00 → 1,05).
- **Lectures** :
  - 0,2 – 1,4 s : le zellige naît au centre. **Zone réservée au titre : le centre** (« La Tunisie », de 0,6 à 1,8 s au montage).
  - 1,4 – 2,6 s : l'arche se trace puis s'ouvre (iris en arche, `irisShape()`).

### B · 2,6 – 11,0 s · La narratrice et la carte · [transition : suite de l'iris, sans coupe]

- **Ce qu'on voit** : fond ivoire, fin cadre d'arche or. La narratrice entre à droite (monte de 40 px en apparaissant, 0,6 s) et parle. À gauche, la **carte de la Tunisie** se dessine au fil d'or, d'un seul trait, du nord vers le sud, pendant qu'elle dit « mon pays ». Puis trois petits signes apparaissent l'un après l'autre sur la carte : une **montagne** au nord-ouest, une **vague** sur la côte est, une **dune** au sud. Enfin, le point rouge de Tunis.
- **L'événement** : la Tunisie apparaît, avec ses trois visages.
- **Caméra** : légère dérive vers la gauche (20 px), vers la carte.
- **Voix (validée, 26 mots)** : « Aslema ! Je vous emmène en Tunisie, mon pays : un petit pays aux paysages immenses, à l'histoire trois fois millénaire et à la table généreuse. »
- **Lectures** :
  - 2,6 – 3,2 s : la narratrice apparaît (seule chose qui bouge : l'œil va vers elle).
  - 3,0 – 4,0 s : « Aslema ! » ; elle sourit.
  - 4,0 – 7,0 s : la carte se trace (l'œil passe de la narratrice à la carte : le trait d'or est la chose la plus vive de l'image).
  - 7,0 – 9,5 s : « paysages immenses » : montagne, vague et dune apparaissent (0,6 s chacune, avec un petit rebond).
  - 9,5 – 11,0 s : « l'histoire… la table » : le point rouge de Tunis s'allume ; elle finit sa phrase et sourit.
  - **Zone réservée au titre : le haut de l'écran**, de 7,5 à 10,5 s (« Paysages · histoire · table » au montage). La carte reste sous cette zone.

### C · 11,0 – 13,0 s · Vers le nord · [sortie : la caméra plonge dans la carte]

- **Ce qu'on voit** : la caméra avance vers la petite montagne du nord-ouest, qui grandit jusqu'à remplir l'écran. La narratrice sort par la droite (fondu).
- **L'événement** : on entre dans le premier paysage.
- **Lectures** :
  - 11,0 – 11,6 s : pause, la montagne s'éclaire d'or (l'œil la trouve).
  - 11,6 – 13,0 s : zoom avant ; le clip suivant (le nord) commence dans cette montagne.

## Vérification des règles

- [x] Un événement dans chaque plan (la porte s'ouvre, la carte se dessine, on plonge dans le nord).
- [x] Pas de texte dans l'animation : titres au montage, zones calmes prévues (centre en A, haut en B).
- [x] Une transition à chaque raccord : fondu depuis le bleu nuit, iris en arche, plongée dans la carte.
- [x] Aucun effet de moins de 0,3 s, pas de flash ni de secousse.
- [x] Deux motifs par plan au plus ; le rouge reste une petite touche (broche, point de Tunis).
- [x] Rime avec la vidéo 1 : même zellige et même arche ; la conclusion de la vidéo 3 pourra refaire le chemin à l'envers.

## À construire pour ce clip

1. `carteTunisie()` dans `src/khaoula.js` : contour simplifié du pays (une trentaine de points), qui se trace avec un paramètre `trace` (0 → 1), comme `arche()`.
2. Trois petits signes au pinceau : `montagne()`, `vague()` (ou `vagues()` qui existe déjà), `dune()`.
3. Réutilisés : `zellige()`, `arche()`, `irisShape()`, `narratriceImage()`, `parleVoix()`.

## Décisions (validées le 4 décembre 2026)

1. **Durée : 13 s au lieu de 11 s.** La phrase fait 26 mots, soit environ 11 s de voix : dans 11 s, elle n'aurait pas la place de commencer après l'ouverture. Je propose de prendre 2 s au clip du nord (13 s → 11 s : sa phrase de 16 mots dure environ 7 s). Le total reste 2 min.
2. Le point rouge de Tunis : d'accord, ou pas de rouge sur la carte ?
