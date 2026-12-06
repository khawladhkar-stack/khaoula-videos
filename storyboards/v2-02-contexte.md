# Storyboard — v2-02-contexte (vidéo 2, le contexte)

> Statut : **validé le 5 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v2-02-contexte.js`, vidéo `out/v2-02-contexte.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **20 s** (480 images à 24 i/s), comme prévu au script. |
| **Rôle dans la vidéo 2** | Montrer la première étape : avant de produire quoi que ce soit, je donne à l'IA un **contexte** (mes règles) et je tiens un **journal**. |
| **Logline** | Clawd est submergé par une pluie de feuilles en désordre ; une grande feuille d'or (CLAUDE.md) arrive, et grâce à elle il range tout ; à côté, un carnet (le journal) se remplit ligne après ligne. |
| **Rythme** | `bpm: 72`. Petit chaos au début, puis ordre et calme. |
| **Son (au montage)** | Voix à partir de 1,0 s (environ 14 s pour 38 mots). |

## Palette et lumière

- Fond ivoire, comme la fin du clip 1.
- Feuilles ivoire à lignes or ; **CLAUDE.md** est une feuille plus grande, bordée d'or, avec une petite arche dessinée en haut (le signe KHAOULA).
- Le **journal** : un carnet bleu nuit à reliure or.
- Clawd garde son orange. Pas de rouge (la narratrice n'est pas dans ce clip).

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | feuilles qui volent | — |
| B | grande feuille CLAUDE.md (petite arche) | classeur |
| C | carnet du journal | coches or |

## Plans minutés

### A · 0,0 – 5,0 s · Trop de feuilles · [entrée : suite directe du clip 1, les feuilles tombent]

- **Ce qu'on voit** : Clawd (au centre, `u` ≈ 30) tient encore sa première feuille. D'autres tombent tout autour, de plus en plus nombreuses ; il en attrape une, puis deux, il tourne sur lui-même, les feuilles s'empilent de travers sur sa tête.
- **L'événement** : trop d'informations en vrac : Clawd ne sait plus où donner de la tête.
- **Réaction** : `confused` puis `scared` (goutte de sueur), petits pas à gauche et à droite.
- **Voix** : « Tout commence par le contexte. » (1,0 – 2,8 s)
- **Lectures** :
  - 0,0 – 2,5 s : les feuilles tombent ; Clawd lève les yeux, en attrape.
  - 2,5 – 5,0 s : pile de travers sur la tête, il vacille ; « ? » puis sueur.

### B · 5,0 – 12,0 s · CLAUDE.md met de l'ordre · [transition : la grande feuille entre par le haut, lumière or]

- **Ce qu'on voit** : une **grande feuille bordée d'or**, avec une petite arche en haut, descend doucement, entourée d'une lueur or. Les autres feuilles s'arrêtent en l'air. Clawd la prend à deux mains, la lit (yeux qui suivent les lignes, `lookX` de gauche à droite)… puis il a une idée (ampoule). Il range toutes les feuilles, une par une, dans un **classeur** à quatre onglets de couleur (bleu nuit, or, ivoire, orange) : elles volent et se glissent dedans.
- **L'événement** : les règles transforment le désordre en ordre.
- **Réaction** : `thinking` → `idea` → `determined` pendant le rangement.
- **Voix** : « J'ai écrit un fichier, CLAUDE.md, qui donne à l'IA mes règles : le public, le style, les couleurs, la langue. » (3,0 – 10,0 s)
- **Lectures** :
  - 5,0 – 6,5 s : la grande feuille descend ; tout s'arrête (l'œil va vers la lueur).
  - 6,5 – 8,0 s : Clawd la lit.
  - 8,0 – 8,5 s : ampoule.
  - 8,5 – 12,0 s : quatre feuilles rangées sur « le public, le style, les couleurs, la langue » (une par mot, 0,7 s chacune).
  - **Zone réservée au titre : le tiers gauche**, de 1,0 à 4,0 s (« 1 · Le contexte » au montage). Clawd reste au centre-droit pendant ce temps.

### C · 12,0 – 20,0 s · Le journal · [transition : la caméra glisse vers la droite]

- **Ce qu'on voit** : sur une petite table, un **carnet bleu nuit** s'ouvre. Clawd y écrit avec son pinceau : des lignes or apparaissent une à une (sans lettres), chacune suivie d'une petite coche or. À la troisième ligne, une petite **tache** apparaît (une erreur) ; Clawd la regarde, puis ajoute une ligne en dessous et une coche (la correction).
- **L'événement** : tout est noté, même les erreurs.
- **Réaction** : `determined` → `surprised` (la tache) → `relieved` → `proud`.
- **Voix** : « Et un journal, où je note chaque étape, chaque erreur et chaque correction. » (11,0 – 15,5 s)
- **Lectures** :
  - 12,0 – 13,0 s : glissement vers le carnet qui s'ouvre.
  - 13,0 – 14,0 s : « chaque étape » : deux lignes + coches.
  - 14,0 – 14,8 s : « chaque erreur » : la tache.
  - 14,8 – 16,0 s : « chaque correction » : nouvelle ligne + coche.
  - 16,0 – 20,0 s : les pages tournent vite (le journal grossit) ; Clawd, fier, referme le carnet. Sur la couverture, quatre petits points de couleur apparaissent (bleu nuit, or, ivoire, rouge) : c'est la palette, **vers le clip 3** (le Design System).

## Vérification des règles

- [x] Un événement dans chaque plan (désordre, ordre, journal avec erreur corrigée).
- [x] Pas de texte dans l'animation : les feuilles portent des lignes, pas de lettres ; le nom « CLAUDE.md » est dit par la voix (et pourra apparaître dans le titre au montage).
- [x] Une transition à chaque raccord : feuilles du clip 1, grande feuille qui entre, glissement vers le carnet, pastilles de couleur vers le clip 3.
- [x] Clawd réagit à chaque cause (pluie de feuilles, grande feuille, tache).
- [x] Aucun effet de moins de 0,3 s ; pas de flash.
- [x] Deux motifs par plan au plus.

## À construire pour ce clip

1. `feuille()` (déjà dans le clip 1) déplacée dans `src/objets.js` pour être partagée ; variante `grande: true` (bordure or, petite arche).
2. `classeur(x, y, s, onglets)` et `carnet(x, y, s, ouvert, lignes)` dans `src/objets.js`.
3. Clawd : `clawd()` avec `emotions()`, `armR: pinceau` ; `src/clawd.js` n'est pas modifié.

## Question

1. La tache d'encre pour montrer « l'erreur » dans le journal te plaît ?
