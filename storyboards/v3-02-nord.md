# Storyboard — v3-02-nord (vidéo 3, le nord)

> Statut : **validé le 4 décembre 2026** (exception : vert olive dans ce clip).
> Fichiers prévus : scène `src/scenes/v3-02-nord.js`, vidéo `out/v3-02-nord.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 11 s (264 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Premier paysage : les montagnes et les forêts du nord. |
| **Logline** | On sort de la petite montagne de la carte pour entrer dans un vrai paysage : des crêtes qui s'étagent dans la brume, une forêt de chênes-lièges ; un oiseau s'envole et nous emmène vers la mer. |
| **Rythme** | `bpm: 72`. Lent, respirant : c'est le plan le plus calme de la vidéo. |
| **Son (au montage)** | Musique ; voix de 1,0 à environ 8,0 s. |
| **Pas de narratrice** | Les paysages prennent tout l'écran (elle revient à la conclusion). |

## Palette et lumière

- Crêtes en **plans successifs** : de bleu nuit (devant) à bleu pâle presque ivoire (au fond), par `KH.nuance()` : c'est la brume qui donne la profondeur.
- Ciel ivoire, lumière **or** du matin qui se lève derrière les crêtes (`glow()`).
- **Exception validée : un vert olive sourd** (`#5F6B3A`, mêlé au bleu nuit par `mixCol()` pour les crêtes du devant et le feuillage), seulement dans ce clip. Les crêtes du fond restent bleu pâle dans la brume.
- Les chênes-lièges : feuillage vert olive, **troncs or** là où l'écorce a été récoltée (c'est vrai : le tronc écorcé est orangé, il devient ici or).
- **Rouge** : aucun.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | crêtes dans la brume | soleil levant (or) |
| B | chênes-lièges | crêtes (en fond) |
| C | oiseau | — |

## Plans minutés

### A · 0,0 – 4,5 s · Les crêtes dans la brume · [entrée : suite du zoom du clip 1, sans coupe]

- **Ce qu'on voit** : la petite montagne de la carte grandit et se dédouble en cinq crêtes qui s'étagent, de la plus sombre (devant) à la plus pâle (au fond). Des bandes de brume ivoire glissent lentement entre elles. Derrière, le soleil or se lève.
- **L'événement** : le paysage se déplie.
- **Caméra** : travelling lent vers la droite ; chaque crête bouge à sa vitesse (parallaxe : celles de devant plus vite).
- **Lectures** :
  - 0,0 – 1,5 s : les crêtes se séparent (l'œil suit le mouvement de profondeur).
  - 1,5 – 4,5 s : le soleil monte ; **zone réservée au titre : le tiers gauche** (« Le nord · Aïn Draham », de 1,5 à 4,0 s au montage), sur le ciel calme.

### B · 4,5 – 9,0 s · La forêt de chênes-lièges · [transition : la caméra descend dans la vallée]

- **Ce qu'on voit** : la caméra descend ; au premier plan, trois chênes-lièges se dessinent au pinceau (tronc noueux, écorce or, feuillage en masses vert olive). Les crêtes restent en fond. Quelques feuilles bougent au vent.
- **L'événement** : on entre dans la forêt.
- **Lectures** :
  - 4,5 – 6,0 s : les troncs se tracent de bas en haut (l'or des troncs attire l'œil).
  - 6,0 – 9,0 s : le feuillage s'épanouit ; la forêt respire (léger balancement).

### C · 9,0 – 11,0 s · L'envol · [sortie : un oiseau traverse et la caméra le suit vers la mer]

- **Ce qu'on voit** : un oiseau (silhouette simple à l'encre) s'envole d'un arbre et traverse l'écran vers la droite. La caméra le suit ; au bord droit, une bande de mer commence à apparaître.
- **L'événement** : on quitte la montagne pour la côte.
- **Lectures** :
  - 9,0 – 9,6 s : l'oiseau décolle (seule chose qui bouge vite : l'œil le prend).
  - 9,6 – 11,0 s : panoramique vers la droite ; le clip suivant (la côte) commence avec la mer.

## Voix (validée, 16 mots)

« Au nord, autour d'Aïn Draham, les montagnes et leurs forêts de chênes-lièges restent vertes toute l'année. »

## Vérification des règles

- [x] Un événement dans chaque plan (le paysage se déplie, la forêt pousse, l'oiseau s'envole).
- [x] Pas de texte dans l'animation ; zone du titre prévue (tiers gauche en A).
- [x] Transitions : suite du zoom du clip 1, descente dans la vallée, envol vers la mer.
- [x] Aucun effet de moins de 0,3 s, pas de flash.
- [x] Deux motifs par plan au plus.
- [x] Lignes et lavis surtout, peu de remplissages lourds (rendu plus rapide).

## À construire pour ce clip

1. `cretes()` : plusieurs lignes de montagnes en lavis de plus en plus pâles, avec parallaxe.
2. `chenLiege()` : arbre au pinceau (tronc or, feuillage vert olive).
3. `oiseau()` : silhouette simple qui bat des ailes ; resservira pour les flamants (clip 3) et la conclusion.

## Décision (validée le 4 décembre 2026)

1. **Le vert.** La voix dit « vertes toute l'année », mais la palette KHAOULA n'a pas de vert. Deux choix :
   - **A (je le recommande)** : rester dans la palette (forêt bleu nuit, lumière or). L'image reste élégante et cohérente avec les vidéos 1 et 2 ; c'est la voix qui dit « vert ».
   - **B** : une exception, un vert olive sourd, seulement dans ce clip. **← choisi**
