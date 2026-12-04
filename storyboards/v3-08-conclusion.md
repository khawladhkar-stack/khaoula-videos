# Storyboard — v3-08-conclusion (vidéo 3, conclusion)

> Statut : **validé le 4 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v3-08-conclusion.js`, vidéo `out/v3-08-conclusion.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 12 s (288 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Résumer le voyage en une image, retrouver la narratrice, refermer la marque KHAOULA. |
| **Logline** | Le jasmin s'écarte : la narratrice revient. Pendant qu'elle énumère « montagnes, plages, désert, histoire », quatre petites arches s'allument à côté d'elle, chacune avec un paysage du voyage. Puis l'arche se referme sur le zellige de l'ouverture, et le logo KHAOULA apparaît. |
| **Rythme** | `bpm: 72`. Quatre temps pour l'énumération, puis une fin calme. |
| **Son (au montage)** | Musique qui monte un peu ; voix de 0,8 à environ 8,5 s ; musique seule à la fin. |

## Palette et lumière

- **Plans A et B** : fond ivoire, fin cadre d'arche or (comme à l'ouverture).
- Les quatre petites arches : montagne **vert olive** (rappel du nord), mer bleu nuit, dune or, arcades or sur bleu nuit.
- **Plan C** : retour au bleu nuit et au zellige or.
- **Rouge** : la broche de la narratrice et un cœur d'étoile du zellige, comme dans la vidéo 1.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | narratrice | quatre petites arches (paysages) |
| B | narratrice | — |
| C | arche qui se referme | zellige |

## Plans minutés

### A · 0,0 – 6,0 s · Voilà ma Tunisie · [entrée : le jasmin du clip 7 s'écarte]

- **Ce qu'on voit** : les fleurs de jasmin glissent vers les bords et dégagent le fond ivoire. La narratrice entre à droite (monte de 40 px en apparaissant, 0,6 s) et parle. À gauche, **quatre petites arches** s'allument une à une, en ligne, au rythme des mots : une montagne, une vague, une dune, l'amphithéâtre d'El Jem.
- **L'événement** : tout le voyage tient dans quatre fenêtres.
- **Lectures** :
  - 0,0 – 1,0 s : le jasmin s'écarte, la narratrice apparaît.
  - 1,0 – 4,5 s : « Montagnes, plages, désert et trois mille ans d'histoire » : une arche par mot (0,8 s chacune).
  - 4,5 – 6,0 s : « voilà ma Tunisie » : elle sourit ; les quatre arches brillent ensemble.

### B · 6,0 – 9,0 s · Merci… et Beslema ! · [sans coupe]

- **Ce qu'on voit** : les quatre petites arches s'effacent doucement. La narratrice dit merci, puis « Beslema ! » avec un grand sourire.
- **L'événement** : elle remercie et dit au revoir au spectateur.
- **Lectures** :
  - 6,0 – 7,5 s : « Merci de votre attention… » (pause naturelle de la voix).
  - 7,5 – 9,0 s : « et Beslema ! ». **Zone réservée au titre : le tiers gauche**, de 7,5 à 9,5 s (« Beslema ! » en Playfair Display).

### C · 9,0 – 12,0 s · L'arche se referme · [sortie : iris en arche inversé, puis zellige]

- **Ce qu'on voit** : l'arche or se referme comme une porte, du bord de l'image vers le centre (l'inverse de l'ouverture). Derrière, le bleu nuit et le zellige or, qui se dessine des bords vers le centre (`depuisBords`). Le logo KHAOULA apparaît au centre.
- **L'événement** : la porte se referme, la boucle est bouclée.
- **Lectures** :
  - 9,0 – 10,3 s : l'arche se referme.
  - 10,3 – 12,0 s : zellige et **logo KHAOULA au centre** (au montage, de 10,5 à 12,0 s), sans sortie : la vidéo finit sur le logo.

## Voix (validée, 19 mots)

« Montagnes, plages, désert et trois mille ans d'histoire : voilà ma Tunisie. Merci de votre attention… et Beslema ! »

## Vérification des règles

- [x] Un événement dans chaque plan (le voyage en quatre fenêtres, le « Beslema ! », la porte qui se referme).
- [x] Pas de texte dans l'animation ; titres au montage (tiers gauche en B, centre en C).
- [x] Transitions : jasmin qui s'écarte, effacement doux, iris en arche inversé.
- [x] Aucun effet de moins de 0,3 s.
- [x] Deux motifs par plan au plus ; le rouge reste une petite touche.
- [x] Rime avec l'ouverture : même arche et même zellige, à l'envers ; rime avec la conclusion de la vidéo 1.

## À construire pour ce clip

1. Rien de nouveau : réutilise `narratriceImage()`, `parleVoix()`, `arche()`, `irisShape()`, `zellige({ depuisBords })`, `jasmin()`, et les petits paysages des clips 2 à 5 en miniature.
