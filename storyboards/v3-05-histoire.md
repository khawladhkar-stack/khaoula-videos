# Storyboard — v3-05-histoire (vidéo 3, trois mille ans d'histoire)

> Statut : **validé le 4 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v3-05-histoire.js`, vidéo `out/v3-05-histoire.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 20 s (480 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Après l'espace (les paysages), le temps : trois civilisations, trois monuments. |
| **Logline** | La lumière de l'étoile se pose sur un fil d'or, la ligne du temps. Trois arches s'allument l'une après l'autre sur ce fil : le port rond de Carthage, l'amphithéâtre d'El Jem, le minaret de Kairouan. Puis leurs trois lumières glissent et se rejoignent en un grand cercle : un plat. |
| **Rythme** | `bpm: 72`. Trois temps égaux, un par civilisation, comme trois chapitres. |
| **Son (au montage)** | Musique ; voix de 0,8 à environ 15,5 s. |

## Palette et lumière

- Fond **bleu nuit** (on reste dans la nuit du clip 4) : les monuments se dessinent en **traits or**, comme gravés dans la lumière.
- L'intérieur de chaque arche s'éclaire d'un lavis ivoire quand son monument apparaît (`glow()`).
- **Rouge** : aucun.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | fil d'or (ligne du temps) | trois arches vides |
| B | arches | monuments (un à la fois) |
| C | trois lumières | cercle (le plat) |

## Plans minutés

### A · 0,0 – 2,5 s · La ligne du temps · [entrée : l'étoile du clip 4 se pose]

- **Ce qu'on voit** : l'étoile or descend et s'étire en un **fil d'or horizontal**, au tiers bas de l'écran (le fil d'or de la vidéo 1, clip du parcours). Trois **arches** vides se tracent au-dessus du fil, à gauche, au centre et à droite (`arche()`).
- **L'événement** : le temps se met en place.
- **Lectures** :
  - 0,0 – 1,2 s : l'étoile devient fil (l'œil suit la lumière).
  - 1,2 – 2,5 s : les trois arches se tracent depuis leurs pieds.

### B · 2,5 – 16,0 s · Carthage, El Jem, Kairouan · [chaque arche s'allume à son tour]

- **Ce qu'on voit** : à chaque civilisation, une arche s'allume (lavis ivoire à l'intérieur) et son monument s'y dessine en or. Les autres arches restent sombres.
  1. **Gauche, les Phéniciens** : le **port rond de Carthage** vu du ciel (un cercle d'eau avec une petite île au centre) et un navire à voile qui y entre.
  2. **Centre, les Romains** : l'**amphithéâtre d'El Jem**, ses trois étages d'arcades.
  3. **Droite, les Arabes** : le **minaret carré de la Grande Mosquée de Kairouan**, avec sa cour et ses arcades.
- **L'événement** : trois civilisations se succèdent sur la même terre.
- **Caméra** : glisse de gauche à droite le long du fil, d'une arche à l'autre.
- **Lectures** (calées sur la voix) :
  - 2,5 – 6,5 s : « les Phéniciens, qui ont fondé Carthage » : arche de gauche, le port et le navire.
  - 6,5 – 11,0 s : « les Romains, qui ont bâti l'amphithéâtre d'El Jem » : arche du centre.
  - 11,0 – 16,0 s : « puis les Arabes, qui ont élevé la Grande Mosquée de Kairouan » : arche de droite.
  - **Zone réservée aux titres : sous chaque arche**, sous le fil (« Carthage », « El Jem », « Kairouan », chacun pendant que son arche est allumée).

### C · 16,0 – 20,0 s · Les cultures se rejoignent · [sortie : les trois lumières forment un plat]

- **Ce qu'on voit** : la caméra recule pour montrer les trois arches allumées ensemble. Leurs trois lumières se détachent, glissent vers le centre et tournent en un **grand cercle or** : vu du dessus, c'est le bord d'un plat. Le fond passe du bleu nuit à l'ivoire.
- **L'événement** : toutes ces cultures se retrouvent… à table (la phrase est dite au début du clip 6).
- **Lectures** :
  - 16,0 – 17,0 s : les trois arches ensemble (pause : on voit les trois époques côte à côte).
  - 17,0 – 20,0 s : les lumières tournent et forment le cercle ; le clip 6 commence dans ce plat.

## Voix (validée, 33 mots)

« Cette terre a vu passer les Phéniciens, qui ont fondé Carthage, les Romains, qui ont bâti l'amphithéâtre d'El Jem, puis les Arabes, qui ont élevé la Grande Mosquée de Kairouan. »

## Vérification des règles

- [x] Un événement dans chaque plan (le temps se pose, trois monuments naissent, les cultures se rejoignent).
- [x] Pas de texte dans l'animation ; zones des titres prévues (sous les arches).
- [x] Transitions : l'étoile devient fil, glissement d'arche en arche, les lumières deviennent un plat.
- [x] Aucun effet de moins de 0,3 s, pas de flash.
- [x] Deux motifs par plan au plus.
- [x] Rimes : le fil d'or du parcours (vidéo 1) et les arches de la vidéo 1 ; l'amphithéâtre vu dans le film d'inspiration, redessiné au pinceau.

## À construire pour ce clip

1. `portCarthage()` : cercle d'eau, île centrale, petit navire à voile.
2. `amphitheatre()` : ellipse à trois étages d'arcades (lignes or seulement : rendu rapide).
3. `minaret()` : tour carrée à trois niveaux, cour à arcades.
4. Réutilisés : `arche()`, `glow()`, le fil d'or de `v1-05-parcours`.
