# Storyboard — v3-04-sud (vidéo 3, le Sahara)

> Statut : **validé le 4 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v3-04-sud.js`, vidéo `out/v3-04-sud.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 14 s (336 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Troisième paysage : le désert, puis la nuit qui ouvre le chapitre de l'histoire. |
| **Logline** | La lumière du couchant devient sable ; les dunes de Douz ondulent, une oasis de palmiers apparaît à Tozeur. La nuit tombe, le ciel se couvre d'étoiles, et l'une d'elles s'allume plus fort : elle nous guide vers le passé. |
| **Rythme** | `bpm: 72`, le plus lent de la vidéo : le silence du désert. |
| **Son (au montage)** | Musique plus douce ; voix de 0,8 à environ 9,0 s. |

## Palette et lumière

- **Plan A (jour)** : dunes en lavis **or**, ombres en or mêlé de bleu nuit, ciel ivoire.
- **Plan B (oasis)** : palmiers bleu nuit, eau de l'oasis ivoire et or.
- **Plan C (nuit)** : ciel bleu nuit, dunes en silhouette sombre, étoiles ivoire et or.
- **Rouge** : aucun. (Pas de vert non plus : l'exception du vert olive reste au clip du nord.)

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | dunes | — |
| B | palmiers de l'oasis | dunes (en fond) |
| C | ciel étoilé | dunes (silhouettes) |

## Plans minutés

### A · 0,0 – 4,5 s · Les dunes de Douz · [entrée : l'or du clip 3 se creuse en dunes]

- **Ce qu'on voit** : l'écran or du clip 3 se creuse : des lignes de crêtes courbes apparaissent, puis les ombres des dunes. Le vent soulève un fin voile de sable sur les crêtes.
- **L'événement** : le désert prend forme.
- **Caméra** : travelling lent vers la droite, très doux, en parallaxe (3 rangées de dunes).
- **Lectures** :
  - 0,0 – 1,5 s : les crêtes se tracent (l'œil suit les courbes).
  - 1,5 – 4,5 s : le sable glisse sur les crêtes. **Zone réservée au titre : le tiers gauche**, de 1,0 à 3,8 s (« Le sud · Sahara »), sur le ciel.

### B · 4,5 – 8,5 s · L'oasis de Tozeur · [transition : la caméra passe derrière une dune]

- **Ce qu'on voit** : derrière une dune apparaît une oasis : un groupe de palmiers au pinceau autour d'une eau calme qui reflète le ciel. Les palmes bougent doucement.
- **L'événement** : la vie au milieu du désert.
- **Lectures** :
  - 4,5 – 5,5 s : les palmiers poussent de bas en haut (`palmier()` du clip 3).
  - 5,5 – 8,5 s : le reflet tremble dans l'eau ; les palmes respirent.

### C · 8,5 – 14,0 s · La nuit et le grand silence · [transition : le ciel s'assombrit, 1,5 s]

- **Ce qu'on voit** : le ciel passe de l'ivoire au bleu nuit ; les dunes deviennent des silhouettes. Les étoiles apparaissent une à une, puis le ciel en est couvert. Rien ne bouge, sauf les étoiles qui scintillent doucement. À la fin, une étoile or s'allume plus fort et grandit.
- **L'événement** : le silence ; puis une étoile nous appelle.
- **Lectures** :
  - 8,5 – 10,0 s : la nuit tombe (« le grand silence du désert »).
  - 10,0 – 12,5 s : le ciel étoilé, immobile (pause voulue : le spectateur respire).
  - 12,5 – 14,0 s : une étoile or grandit et remplit le centre ; le clip 5 (l'histoire) commence dans sa lumière.

## Voix (validée, 19 mots)

« Au sud, le Sahara : les dunes de Douz, les oasis de palmiers de Tozeur, et le grand silence du désert. »

## Vérification des règles

- [x] Un événement dans chaque plan (le désert naît, l'oasis apparaît, la nuit et l'étoile).
- [x] Pas de texte dans l'animation ; zone du titre prévue (tiers gauche en A).
- [x] Transitions : l'or devient dunes, passage derrière une dune, tombée de la nuit.
- [x] Aucun effet de moins de 0,3 s ; scintillement lent, pas de clignotement.
- [x] Deux motifs par plan au plus.
- [x] Rime : l'étoile qui guide rappelle l'étoile de l'IA de la vidéo 1.

## À construire pour ce clip

1. `dunes()` : rangées de crêtes courbes en lavis, avec parallaxe.
2. `cielEtoile()` : étoiles qui apparaissent une à une et scintillent lentement.
3. Réutilisés : `palmier()` (clip 3), `etoileIA()` ou `glow()` pour l'étoile finale.
