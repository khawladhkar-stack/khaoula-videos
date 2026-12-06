# Storyboard — v2-07-voix-montage (vidéo 2, la voix et le montage)

> Statut : **validé le 5 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v2-07-voix-montage.js`, vidéo `out/v2-07-voix-montage.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **20 s** (480 images à 24 i/s), comme prévu au script. |
| **Rôle dans la vidéo 2** | Montrer les deux dernières étapes de fabrication : la voix (et la bouche qui la suit), puis le montage, lui aussi fait par le code. |
| **Logline** | L'onde de voix du clip 6 traverse un petit appareil qui la mesure, et un fil la relie à la bouche de la narratrice, qui s'ouvre au rythme ; puis Clawd assemble toutes les pièces sur une grande frise de montage, et pousse le curseur de la musique vers le bas quand la voix parle. |
| **Rythme** | `bpm: 72`. Une démonstration claire, puis un assemblage satisfaisant (chaque pièce s'emboîte avec un petit « clic »). |
| **Son (au montage)** | Voix à partir de 0,6 s (environ 14 s pour 33 mots). |

## Palette et lumière

- Fond ivoire.
- L'onde de voix : barres **or**. La musique : une ligne ondulée **bleu nuit**.
- La frise de montage : quatre pistes horizontales (comme dans un logiciel de montage) : clips (vignettes), titres (barres or), sous-titres (barres ivoire), musique (ligne bleu nuit).
- Rouge : seulement la broche de la narratrice.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | onde de voix | narratrice (bouche) |
| B | frise de montage (4 pistes) | — |
| C | frise | ligne de musique qui baisse |

## Plans minutés

### A · 0,0 – 7,5 s · La voix fait parler la bouche · [entrée : l'onde du clip 6 arrive par la gauche]

- **Ce qu'on voit** : l'onde or (la fin du clip 6) glisse de gauche à droite et passe dans un petit **appareil de mesure** (un boîtier bleu nuit avec une aiguille or qui bouge selon le volume). De l'appareil part un **fil or** jusqu'à la narratrice, à droite, dans son arche : sa bouche s'ouvre et se ferme exactement au rythme des barres (fermée quand l'onde est plate). Clawd, entre les deux, regarde l'aiguille, puis la bouche, ravi.
- **L'événement** : le son devient mouvement.
- **Réaction** : `thinking` → `excited` (quand la bouche se met à bouger).
- **Voix** : « J'ai généré la voix avec Clipchamp. Un script mesure son volume pour faire bouger la bouche. » (0,6 – 7,0 s)
- **Lectures** :
  - 0,0 – 2,0 s : l'onde arrive et entre dans l'appareil.
  - 2,0 – 3,5 s : l'aiguille s'agite ; le fil or se tend jusqu'à la narratrice.
  - 3,5 – 7,5 s : la bouche suit l'onde (on voit l'onde et la bouche en même temps, pour que le lien soit évident).
  - **Zone réservée au titre : le tiers gauche**, de 0,6 à 3,5 s (« 6 · Voix et montage » au montage). L'appareil et la narratrice sont au centre et à droite pendant ce temps.

### B · 7,5 – 14,0 s · Le montage, lui aussi par le code · [transition : la caméra recule, la scène se range en une vignette]

- **Ce qu'on voit** : toute la scène A se réduit en une **vignette** qui se pose sur une **frise de montage** vide (4 pistes). Puis les autres pièces arrivent et s'emboîtent une à une, avec un petit tassement : d'autres vignettes de clips (arche, flamants, dunes, plat de couscous), des **barres or** (les titres) au-dessus, des **barres ivoire** (les sous-titres) en dessous, sous la voix. Clawd les pose avec son pinceau comme une baguette de chef d'orchestre.
- **L'événement** : toutes les pièces se rassemblent en une vidéo.
- **Réaction** : `determined` → `happy` à chaque pièce bien emboîtée.
- **Voix** : « Le montage aussi est du code : clips, titres, sous-titres et musique, » (7,6 – 12,0 s)
- **Lectures** (une piste par mot de la voix) :
  - 7,5 – 8,8 s : la vignette se pose ; « le montage aussi est du code ».
  - 8,8 – 9,8 s : « clips » : quatre vignettes s'emboîtent.
  - 9,8 – 10,6 s : « titres » : barres or.
  - 10,6 – 11,4 s : « sous-titres » : barres ivoire.
  - 11,4 – 12,4 s : « et musique » : la ligne bleu nuit se dessine sur toute la longueur.

### C · 14,0 – 20,0 s · La musique baisse quand je parle · [transition : zoom sur la piste musique]

- **Ce qu'on voit** : zoom sur les pistes « voix » et « musique ». Un curseur (une ligne verticale or) avance de gauche à droite. Partout où il y a de la voix, la ligne de musique **baisse** toute seule (elle se creuse sous chaque bloc de voix) ; dans les silences, elle remonte. Clawd, assis sur le bord de la frise, balance la tête en rythme. À la fin, le curseur atteint le bout : un petit **éclat or** — la vidéo est prête.
- **L'événement** : la voix reste toujours au-dessus de la musique.
- **Réaction** : `happy` (balancement, `move('sway')`) → `proud`.
- **Voix** : « qui baisse quand je parle. » (12,0 – 14,0 s)
- **Lectures** :
  - 14,0 – 15,0 s : zoom.
  - 15,0 – 18,5 s : le curseur avance ; la musique se creuse sous la voix et remonte dans les silences.
  - 18,5 – 20,0 s : éclat or au bout ; tout s'éteint doucement vers l'ivoire, sauf **trois petites lumières or** (les trois vidéos) : **vers le clip 8** (les trois leçons, sous trois arches).

## Vérification des règles

- [x] Un événement dans chaque plan (le son fait parler, les pièces s'emboîtent, la musique s'efface sous la voix).
- [x] Pas de texte : on dit « Clipchamp », on ne l'écrit pas ; pistes sans noms.
- [x] Une transition à chaque raccord (onde du clip 6, réduction en vignette, zoom, trois lumières).
- [x] Deux motifs par plan au plus ; le rouge reste la broche.

## À construire pour ce clip

1. `appareil(x, y, aiguille)` et la frise (aplats unis, traits p5).
2. La bouche suit une **onde fabriquée** dans la scène (même volume pour les barres et pour `narratriceImage()`), pour que le lien soit exact à l'image.
3. Réutilisés : `narratriceImage()`, `arche()`, `flamant()`, les vignettes du clip 5, le pinceau.

## Question

1. Clawd en « chef d'orchestre » qui pose les pièces du montage avec son pinceau : ça te plaît ?
