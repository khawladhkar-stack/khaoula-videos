# Storyboard — v2-09-conclusion (vidéo 2, conclusion)

> Statut : **validé le 5 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v2-09-conclusion.js`, vidéo `out/v2-09-conclusion.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | **14 s** (336 images à 24 i/s), comme prévu au script. |
| **Rôle dans la vidéo 2** | Fermer la vidéo : Clawd et la narratrice ensemble, le partenaire et la réalisatrice ; puis la même fermeture que les vidéos 1 et 3 (porte, nuit, zellige, logo). |
| **Logline** | La petite lumière devient l'arche de la narratrice ; Clawd vient se placer à côté d'elle, lui tend son pinceau… elle lui fait signe de le garder ; ils regardent ensemble les trois vidéos qui défilent ; la porte se referme dans la nuit et le logo KHAOULA apparaît. |
| **Rythme** | `bpm: 72`. Chaleureux, puis calme. |
| **Son (au montage)** | Voix à partir de 0,6 s (environ 7 s pour 17 mots). |

## Palette et lumière

- **Plans A et B** : fond ivoire, arche or, la narratrice ; Clawd orange à côté d'elle.
- **Plan C** : la nuit bleu nuit, le zellige or qui revient des bords, comme v1-07 et v3-08.
- **Rouge** : la broche, et le petit point rouge en bas à gauche du logo (comme les autres conclusions).

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | arche (cadre de la narratrice) | — |
| B | arche | trois petits cadres (les trois vidéos) |
| C | zellige or | arche qui se referme |

## Plans minutés

### A · 0,0 – 5,5 s · Le partenaire et la réalisatrice · [entrée : la petite lumière du clip 8 s'ouvre en arche]

- **Ce qu'on voit** : la lumière or s'étire et dessine l'**arche** de la narratrice (à droite, comme dans les conclusions des vidéos 1 et 3) ; la narratrice apparaît et parle. **Clawd** arrive par la gauche et se place à côté d'elle, au pied de l'arche (`u` ≈ 30, à peu près à hauteur de son épaule dans l'image). Sur « partenaire de création », il **tend son pinceau** vers elle ; sur « et moi, la réalisatrice », elle reste souriante… et Clawd comprend : il **garde le pinceau**, et fait un petit salut de la tête. Chacun son rôle.
- **L'événement** : les rôles sont clairs, et ils sont contents de travailler ensemble.
- **Réaction** : `happy` → `hopeful` (il tend le pinceau) → `shy` puis `proud`.
- **Voix** : « L'IA a été un vrai partenaire de création, et moi, la réalisatrice. » (0,6 – 5,0 s)
- **Lectures** :
  - 0,0 – 1,0 s : la lumière s'ouvre en arche ; la narratrice apparaît.
  - 1,0 – 2,2 s : Clawd entre et se place.
  - 2,2 – 3,6 s : « partenaire de création » : il tend le pinceau.
  - 3,6 – 5,5 s : « la réalisatrice » : il le reprend, petit salut ; une coche or discrète entre eux.
  - **Zone réservée au titre : le tiers gauche**, de 3,6 à 5,5 s (« Claude · partenaire » / « Khaoula · réalisatrice » au montage, si on le souhaite ; sinon rien).

### B · 5,5 – 9,0 s · Merci · [transition : trois petits cadres s'allument au-dessus]

- **Ce qu'on voit** : au-dessus d'eux, à gauche, **trois petits cadres** s'allument l'un après l'autre : la vidéo 1 (arche et zellige), la vidéo 2 (Clawd et son pinceau), la vidéo 3 (la carte de la Tunisie). Clawd les regarde, puis se tourne vers la caméra et **salue** de la main. La narratrice dit merci.
- **L'événement** : les trois vidéos sont faites ; on dit merci.
- **Réaction** : `proud` → `happy` (salut).
- **Voix** : « Merci de votre attention ! » (5,8 – 7,6 s)
- **Lectures** :
  - 5,5 – 7,0 s : les trois cadres (0,5 s chacun).
  - 7,0 – 9,0 s : salut de Clawd ; les cadres pâlissent (vers l'ivoire).
  - **Zone réservée au titre : le tiers gauche**, de 7,4 à 9,0 s (« Merci ! » au montage).

### C · 9,0 – 14,0 s · La porte se referme · [comme v1-07 et v3-08]

- **Ce qu'on voit** : la porte se referme dans la nuit : l'arche, la narratrice **et Clawd** rapetissent ensemble vers le centre ; le zellige or revient des bords ; une zone calme au centre pour le **logo KHAOULA** (au montage) ; le petit point rouge en bas à gauche.
- **L'événement** : la vidéo se ferme comme les autres : les trois vidéos forment une série.
- **Lectures** :
  - 9,0 – 10,4 s : la nuit tombe, la porte se referme.
  - 10,4 – 14,0 s : zellige, zone calme ; **logo KHAOULA au centre** de 10,5 s à la fin (au montage).

## Vérification des règles

- [x] Un événement dans chaque plan (le pinceau proposé et repris, le merci, la porte qui se referme).
- [x] Pas de texte dans l'animation ; titres et logo au montage.
- [x] Une transition à chaque raccord (lumière du clip 8, cadres, porte qui se referme).
- [x] Fermeture identique aux vidéos 1 et 3 (série cohérente).
- [x] Deux motifs par plan au plus ; rouge : broche et point du logo.

## À construire pour ce clip

1. Rien de nouveau : la fermeture est reprise de `v3-08-conclusion.js` (porte, nuit, zellige, zone calme peinte seulement après la fermeture, point rouge).
2. Réutilisés : `arche()`, `narratriceImage()`, `parleVoix()` (voix `v2-09`), `clawd()`, le pinceau, les miniatures des cadres (clip 3).

## Question

1. Le geste du pinceau (Clawd le tend, puis le garde : « chacun son rôle ») te plaît ?
