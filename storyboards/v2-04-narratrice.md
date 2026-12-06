# Storyboard — v2-04-narratrice (vidéo 2, la narratrice)

> Statut : **validé le 5 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v2-04-narratrice.js`, vidéo `out/v2-04-narratrice.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **18 s** (432 images à 24 i/s), comme prévu au script. |
| **Rôle dans la vidéo 2** | Raconter un vrai choix de méthode : la narratrice peinte par le code ne me plaisait pas ; j'ai gardé l'image de ChatGPT, et le code l'anime seulement. |
| **Logline** | Clawd peint la narratrice avec application, mais son portrait reste maladroit ; une image arrive d'ailleurs, bien plus belle ; Clawd l'accepte, et se contente de la faire parler et cligner des yeux. |
| **Rythme** | `bpm: 72`. Un petit échec, puis une solution simple. |
| **Son (au montage)** | Voix à partir de 0,8 s (environ 13 s pour 35 mots). |

## Palette et lumière

- Fond ivoire. Un **chevalet** au centre, avec une toile ivoire bordée d'or.
- On utilise les **vraies images** du projet : la narratrice peinte par le code (`narratrice()`, version abandonnée, toujours dans `src/personnage.js`) et l'image de ChatGPT (`narratriceImage()`). C'est l'histoire vraie, montrée avec les vrais fichiers.
- Clawd garde son orange ; le rouge reste la broche de la narratrice.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | chevalet et toile | — |
| B | cadre doré (l'image de ChatGPT) | — |
| C | quatre petits cadres (les 4 images) | — |

## Plans minutés

### A · 0,0 – 6,5 s · Le portrait peint par le code · [entrée : suite du clip 3, on sort du cadre de la vidéo 1 par un recul]

- **Ce qu'on voit** : la caméra recule depuis le cadre du clip 3 : c'est en fait une toile sur un **chevalet**. Elle est vide. Clawd, pinceau en main, peint : la narratrice **version code** (`narratrice()`) apparaît par couches, de bas en haut. Il recule d'un pas pour regarder… penche la tête… quelque chose ne va pas.
- **L'événement** : le premier essai est terminé, mais il ne convainc pas.
- **Réaction** : `determined` pendant qu'il peint → `thinking` → `confused` (« ? »), petit haussement d'épaules.
- **Voix** : « Pour la narratrice, j'ai d'abord essayé de la peindre par le code. Le résultat ne me plaisait pas. » (0,8 – 6,0 s)
- **Lectures** :
  - 0,0 – 1,0 s : recul, le chevalet apparaît.
  - 1,0 – 4,0 s : la narratrice peinte apparaît par bandes, au rythme du pinceau.
  - 4,0 – 6,5 s : Clawd recule, penche la tête ; « ? ».
  - **Zone réservée au titre : le tiers gauche**, de 0,8 à 3,5 s (« 3 · La narratrice » au montage). Le chevalet est au centre-droit.

### B · 6,5 – 11,0 s · L'image de ChatGPT · [transition : un cadre doré glisse par la droite et remplace la toile]

- **Ce qu'on voit** : un **cadre doré** arrive en glissant par la droite et se pose devant la toile : dedans, la narratrice **de ChatGPT**, bien plus fine. Clawd regarde l'une, puis l'autre (`lookX` gauche-droite), puis s'écarte avec un grand sourire et range son pinceau. La toile peinte glisse doucement hors du champ, à gauche (elle n'est pas jetée : elle part « aux archives »).
- **L'événement** : on change de méthode : la bonne image vient d'un autre outil.
- **Réaction** : `surprised` → `happy`, il fait un petit signe « d'accord » (bras levé).
- **Voix** : « ChatGPT a produit son image ; » (7,0 – 9,0 s)
- **Lectures** :
  - 6,5 – 7,5 s : le cadre glisse et se pose.
  - 7,5 – 9,0 s : Clawd compare.
  - 9,0 – 11,0 s : sourire, la toile part à gauche.

### C · 11,0 – 18,0 s · Le code l'anime · [transition : le cadre se divise en quatre]

- **Ce qu'on voit** : le cadre doré se divise en **quatre petits cadres** en ligne : bouche fermée, bouche mi-ouverte, bouche ouverte, yeux fermés (les 4 vraies images). Clawd passe de l'un à l'autre en les touchant de son pinceau ; à chaque toucher, le cadre s'allume. Puis les quatre se regroupent en un seul grand cadre : la narratrice **parle** (la bouche suit la voix) et **cligne** des yeux.
- **L'événement** : quatre images fixes deviennent un personnage qui parle.
- **Réaction** : `excited`, puis `proud` quand elle parle.
- **Voix** : « le code ne fait qu'ouvrir la bouche et cligner des yeux. » (11,2 – 14,5 s)
- **Lectures** :
  - 11,0 – 12,0 s : division en quatre cadres.
  - 12,0 – 14,5 s : Clawd touche chaque cadre (0,6 s chacun), au rythme de « ouvrir la bouche… et cligner des yeux ».
  - 14,5 – 16,0 s : regroupement en un grand cadre ; la narratrice parle (voix factice, sans son) et cligne.
  - 16,0 – 18,0 s : la caméra s'approche de la bouche… et passe à travers, vers une **page de code** (lignes or sur bleu nuit) : **vers le clip 5** (l'animation par le code).

## Vérification des règles

- [x] Un événement dans chaque plan (essai raté, bonne image, animation).
- [x] Pas de texte : on dit « ChatGPT », on ne l'écrit pas.
- [x] On ne modifie pas les images de ChatGPT (règle de `CLAUDE.md`) : elles sont seulement affichées, recadrées et animées.
- [x] Une transition à chaque raccord.
- [x] Deux motifs par plan au plus ; le rouge reste la broche.

## À construire pour ce clip

1. `chevalet(x, base, w, h)` (aplats unis).
2. Une façon d'afficher une image précise de la narratrice (fermée, mi-ouverte, ouverte, yeux fermés) : `narratriceImage()` choisit déjà selon `bouche` ; pour « yeux fermés », j'utilise l'image `yeux` directement (lecture seule, sans changer `src/personnage.js`, ou avec une petite option `image:` si nécessaire).
3. Réutilisés : `narratrice()` (version peinte), `narratriceImage()`, `parleVoix()`, le pinceau.

## Question

1. Montrer la vraie narratrice peinte par le code (la version abandonnée), ça te va ? C'est honnête et ça montre bien l'itération.
