# Storyboard — v3-06-table (vidéo 3, à table : couscous et harissa)

> Statut : **validé le 4 décembre 2026** (exception : plus de rouge dans le plan des piments).
> Fichiers prévus : scène `src/scenes/v3-06-table.js`, vidéo `out/v3-06-table.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 20 s (480 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Le cœur chaleureux de la vidéo : la table réunit toutes les cultures qu'on vient de voir. |
| **Logline** | Le cercle de lumière devient un grand plat de couscous vu du dessus ; des mains de toute la famille s'en approchent, c'est dimanche. Un sceau de l'UNESCO s'y pose. Puis, sur un mur blanc au soleil, des guirlandes de piments rouges sèchent, et deviennent un petit pot de harissa posé à côté du plat. |
| **Rythme** | `bpm: 72`, un peu plus vivant : des gestes, du partage. |
| **Son (au montage)** | Musique ; voix de 0,5 à environ 18,0 s (la phrase est longue : 41 mots). |

## Palette et lumière

- **Plan A** : fond ivoire ; plat en terre or et bleu nuit (motifs de poterie de Nabeul au bord) ; couscous en petits points or ; légumes en lavis or et bleu nuit.
- **Plan B** : mur blanc ivoire, ombres bleu nuit, soleil or ; **les piments en rouge** (`KH.rouge`).
- **Le rouge** : c'est **le seul moment de la vidéo où le rouge prend plus de place** (les piments, ta demande). Partout ailleurs, il reste une petite touche. Je le garde concentré dans les piments et la harissa, sur fond calme, pour que l'image reste élégante.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | plat de couscous | mains |
| A' | plat | sceau UNESCO |
| B | guirlandes de piments | mur blanc au soleil |
| C | pot de harissa | plat (en fond) |

## Plans minutés

### A · 0,0 – 9,0 s · Le couscous du dimanche · [entrée : le cercle d'or du clip 5 devient le bord du plat]

- **Ce qu'on voit** : vu du dessus, le cercle or devient le bord d'un grand plat en terre décoré. Le couscous s'y dépose en petits points or, en dôme ; les légumes se posent dessus (carotte, courgette, pois chiches : formes simples). Une vapeur douce monte. Puis **quatre ou cinq mains** entrent par les bords de l'image et s'approchent du plat (des mains seulement, pas de visages) : la famille partage.
- **L'événement** : la famille se réunit autour du plat.
- **Caméra** : vue du dessus, légère rotation lente du plat (5°).
- **Lectures** :
  - 0,0 – 2,5 s : « Toutes ces cultures se retrouvent à table » : le plat se remplit.
  - 2,5 – 6,0 s : « Le couscous se partage en famille, souvent le dimanche » : les mains arrivent, une à une.
  - 6,0 – 9,0 s : « … patrimoine de l'UNESCO en 2020 » : un **sceau** or se pose doucement au bord du plat (`sceau()`, déjà prêt). **Zone réservée au titre : le tiers droit**, de 6,0 à 9,0 s (« Couscous · UNESCO 2020 »).

### B · 9,0 – 14,5 s · Les piments au soleil · [transition : balayage au pinceau or, `brushWipe()`, 0,8 s]

- **Ce qu'on voit** : un mur blanc éclairé par le soleil ; trois guirlandes de **piments rouges** pendent et se balancent un peu au vent. Leur ombre bleu nuit se dessine sur le mur. La lumière or passe lentement sur eux.
- **L'événement** : les piments sèchent au soleil.
- **Caméra** : légère montée le long des guirlandes.
- **Lectures** :
  - 9,0 – 10,0 s : les guirlandes apparaissent de haut en bas (l'œil va droit au rouge : c'est la seule couleur vive).
  - 10,0 – 14,5 s : « la harissa, faite de piments rouges séchés au soleil » : balancement, ombres qui glissent.

### C · 14,5 – 20,0 s · La harissa à côté du plat · [transition : un piment tombe et devient le pot]

- **Ce qu'on voit** : un piment se détache, tombe, et en touchant le sol se transforme en un **petit pot de harissa** en terre, rouge à l'intérieur, avec un filet d'huile d'olive or. La caméra recule : le pot est posé à côté du plat de couscous, qui fume encore. Un second sceau or se pose près du pot.
- **L'événement** : le couple couscous et harissa est réuni.
- **Lectures** :
  - 14,5 – 16,0 s : le piment tombe et devient le pot.
  - 16,0 – 18,0 s : « inscrite par la Tunisie en 2022 » : le sceau se pose. **Zone réservée au titre : le tiers gauche**, de 16,0 à 19,0 s (« Harissa · UNESCO 2022 »).
  - 18,0 – 20,0 s : la vapeur du plat monte et remplit le haut de l'écran ; le clip 7 (l'accueil) commence dans cette vapeur, qui devient celle d'un verre de thé.

## Voix (validée, 41 mots)

« Toutes ces cultures se retrouvent à table. Le couscous se partage en famille, souvent le dimanche ; il est entré au patrimoine de l'UNESCO en 2020. À ses côtés, la harissa, faite de piments rouges séchés au soleil, inscrite par la Tunisie en 2022. »

## Vérification des règles

- [x] Un événement dans chaque plan (la famille se réunit, les piments sèchent, la harissa rejoint le plat).
- [x] Pas de texte dans l'animation : les sceaux UNESCO sont des formes sans lettres ; titres au montage (tiers droit, puis tiers gauche).
- [x] Transitions : cercle qui devient plat, balayage au pinceau, piment qui devient pot, vapeur vers le clip 7.
- [x] Aucun effet de moins de 0,3 s.
- [x] Deux motifs par plan au plus.
- [x] Le rouge dépasse sa petite touche habituelle dans le plan B : **exception validée** (décision 1).

## À construire pour ce clip

1. `platCouscous()` : plat en terre décoré, dôme de grains (points), légumes, vapeur.
2. `main()` : main simple au pinceau, qui avance vers le plat.
3. `piments()` : guirlande de piments rouges qui se balance.
4. `potHarissa()` : petit pot en terre, filet d'huile.
5. Réutilisés : `sceau()`, `brushWipe()`, `glow()`.

## Décision (validée le 4 décembre 2026)

1. **Le rouge des piments** : dans le plan B (5 s), le rouge occupe plus que ses 3 % habituels. C'est voulu (tes images de piments) et limité à ce plan. D'accord ?
