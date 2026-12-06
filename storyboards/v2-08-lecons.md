# Storyboard — v2-08-lecons (vidéo 2, les trois leçons)

> Statut : **validé le 5 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v2-08-lecons.js`, vidéo `out/v2-08-lecons.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **17 s** (408 images à 24 i/s), comme prévu au script. |
| **Rôle dans la vidéo 2** | Résumer ce que j'ai appris, en trois leçons, une par arche. |
| **Logline** | Les trois lumières du clip 7 montent et deviennent trois arches sur le bleu nuit ; dans chacune, Clawd rejoue une leçon en une petite image ; puis les arches s'effacent dans la lumière du jour. |
| **Rythme** | `bpm: 72`. Calme, presque solennel : c'est le moment de recul. Rime avec le clip v3-05 (les trois arches de l'histoire). |
| **Son (au montage)** | Voix à partir de 0,8 s (environ 11 s pour 26 mots). |

## Palette et lumière

- **Fond bleu nuit**, arches or (comme v3-05) : les trois vidéos partagent les mêmes formes.
- Dans chaque arche allumée : fond ivoire chaud, une petite scène.
- Clawd garde son orange (il est petit, `u` ≈ 14, dans chaque arche : plan large, autorisé par le guide pour une vue d'ensemble).
- Pas de rouge.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | trois arches or | fil d'or (le sol) |
| B | arche allumée + sa petite scène | — |
| C | arches qui pâlissent | lumière du jour |

## Plans minutés

### A · 0,0 – 2,5 s · Trois arches · [entrée : les trois lumières du clip 7 montent]

- **Ce qu'on voit** : le fond passe de l'ivoire au bleu nuit. Les trois petites lumières or montent un peu, un **fil d'or** se tend dessous (le sol), et trois **arches** se tracent autour des lumières.
- **L'événement** : le cadre des leçons se met en place.
- **Voix** : « Trois leçons. » (0,8 – 1,8 s)
- **Zone réservée au titre : aucune ici** ; les trois noms des leçons sont **sous chaque arche**, au montage (comme « Carthage · El Jem · Kairouan » dans la vidéo 3).

### B · 2,5 – 13,5 s · Une leçon par arche · [la caméra suit l'arche allumée]

Chaque arche s'allume à son tour (fond ivoire chaud, halo or), la caméra s'approche un peu ; dedans, une petite scène de 3 à 4 s :

1. **Contexte clair** (2,5 – 6,0 s) : Clawd tient la grande feuille CLAUDE.md (du clip 2) ; devant lui, une cible ; il lance son pinceau… en plein centre. Petite étoile or.
   - Voix : « Un contexte clair donne de meilleurs résultats. » (2,0 – 5,5 s)
2. **Petites étapes** (6,0 – 10,0 s) : un **escalier** de petites marches ; Clawd les monte une à une, en petits sauts, jusqu'en haut. À côté, un seul grand bloc (la « grande demande ») trop haut pour lui ; il l'ignore et continue par les marches.
   - Voix : « De petites étapes valent mieux qu'une grande demande. » (5,8 – 9,5 s)
3. **Je vérifie tout** (10,0 – 13,5 s) : Clawd tend une feuille vers le haut (vers moi) ; une **loupe or** passe sur la feuille, s'arrête… puis une coche or apparaît. Clawd soupire de soulagement.
   - Voix : « Et l'IA propose, mais c'est moi qui vérifie tout. » (9,8 – 12,8 s)

- **Réactions** : `determined` → `happy` (1) ; `determined` → `proud` (2) ; `hopeful` → `relieved` (3).
- **Zones réservées aux titres** : sous chaque arche, pendant qu'elle est allumée (« Contexte », « Étapes », « Vérification » au montage).

### C · 13,5 – 17,0 s · Le jour se lève · [sortie : fondu vers l'ivoire]

- **Ce qu'on voit** : recul ; les trois arches allumées côte à côte, les trois petites scènes figées dans leur dernière pose. Puis le fond bleu nuit s'éclaircit vers l'ivoire, les traits des arches pâlissent (vers l'ivoire, la méthode qui marche avec p5.brush), et il ne reste au centre qu'une **petite lumière or** : **vers le clip 9** (la conclusion, où Clawd et la narratrice se retrouvent).
- **L'événement** : les leçons sont posées ; place à la conclusion.

## Vérification des règles

- [x] Un événement dans chaque plan (les arches naissent, chaque leçon a son action, le jour se lève).
- [x] Pas de texte dans l'animation ; noms des leçons sous les arches, au montage.
- [x] Une transition à chaque raccord (lumières du clip 7, fondu final vers la lumière du clip 9).
- [x] Clawd est petit seulement dans ce plan d'ensemble (trois arches) ; la caméra s'approche de chaque arche.
- [x] Deux motifs par plan au plus ; pas de rouge.

## À construire pour ce clip

1. Cible, escalier, loupe : aplats unis.
2. Réutilisés : `arche()`, `archePts()`, `glow()`, la feuille (clip 2), le pinceau, la coche.

## Question

1. Pour « je vérifie tout », la loupe qui passe sur la feuille te plaît ?
