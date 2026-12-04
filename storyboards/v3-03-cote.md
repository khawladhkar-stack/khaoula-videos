# Storyboard — v3-03-cote (vidéo 3, la côte et Tunis)

> Statut : **validé le 4 décembre 2026** (flamants roses : nuance rouge et ivoire).
> Fichiers prévus : scène `src/scenes/v3-03-cote.js`, vidéo `out/v3-03-cote.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 18 s (432 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Deuxième paysage : la mer tout le long du pays, puis la capitale. |
| **Logline** | L'oiseau du nord nous mène au-dessus de la Méditerranée ; la côte défile de Tabarka à Djerba. Le jour baisse : sur le lac de Tunis, les flamants roses s'envolent devant la porte de la médina. |
| **Rythme** | `bpm: 72`. Travelling continu, comme un long vol au-dessus de la côte. |
| **Son (au montage)** | Musique ; voix de 0,8 à environ 15,5 s. |

## Palette et lumière

- **Plan A (jour)** : mer bleu nuit et bleu moyen (`KH.nuance('bleuNuit', 'ivoire', .3)`), écume et sable ivoire, reflets or.
- **Plan B (crépuscule)** : le ciel passe de l'ivoire à l'or ; l'eau du lac reflète l'or.
- **Les flamants** : un **rose obtenu en mêlant le rouge et l'ivoire** (`KH.nuance('rouge', 'ivoire', .6)`) : c'est une nuance de la palette, pas une nouvelle couleur.
- **Rouge pur** : aucun.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | vagues et plages | porte bleue de Sidi Bou Saïd |
| B | flamants roses | arche de la Porte de France |
| C | soleil couchant | — |

## Plans minutés

### A · 0,0 – 8,5 s · La côte, de Tabarka à Djerba · [entrée : suite du panoramique du clip 2]

- **Ce qu'on voit** : vue du ciel, la côte défile de gauche à droite, la mer en bas, la terre en haut. Trois repères passent l'un après l'autre :
  1. un **fort sur un rocher** au-dessus de la mer (Tabarka) ;
  2. un **village blanc à flanc de colline, avec une porte bleue cloutée** en gros plan furtif (Sidi Bou Saïd, `porteBleue()` déjà prête) ;
  3. une **plage de sable et un palmier** (Djerba).
  Les vagues roulent sur le sable (`vagues()`), écume ivoire.
- **L'événement** : le pays se déroule le long de la mer.
- **Caméra** : travelling continu vers la droite ; légère montée à la fin.
- **Lectures** :
  - 0,0 – 2,5 s : le fort de Tabarka (l'oiseau du clip 2 passe devant et sort par la droite).
  - 2,5 – 5,5 s : le village blanc et la porte bleue (seule grande tache bleue vive : l'œil s'y pose).
  - 5,5 – 8,5 s : la plage et le palmier ; **zone réservée au titre : le tiers droit**, de 1,0 à 4,0 s (« La côte · de Tabarka à Djerba », au montage), sur la mer calme.

### B · 8,5 – 16,0 s · Tunis, les flamants et la médina · [transition : fondu enchaîné du jour au crépuscule, 1,0 s]

- **Ce qu'on voit** : le ciel se dore. Au premier plan, le lac de Tunis, très calme, reflète le ciel. Une dizaine de flamants roses se tiennent dans l'eau, puis s'envolent en ligne vers la droite. Derrière eux, sur la rive, se dessine **l'arche de la Porte de France** (Bab el Bhar), entrée de la médina, avec quelques toits et un minaret en silhouette.
- **L'événement** : les flamants s'envolent devant la ville.
- **Caméra** : arrêt du travelling ; légère poussée vers la porte.
- **Lectures** :
  - 8,5 – 10,5 s : le ciel s'allume ; les flamants sont immobiles dans l'eau (l'œil découvre le rose).
  - 10,5 – 13,5 s : envol des flamants, en ligne (le mouvement emmène l'œil vers la porte).
  - 13,5 – 16,0 s : la porte se trace en or ; « la vieille médina ». **Zone réservée au titre : le tiers gauche**, de 11,0 à 14,0 s (« Tunis · la capitale »).

### C · 16,0 – 18,0 s · Vers le sud · [sortie : le soleil couchant devient le sable du désert]

- **Ce qu'on voit** : le soleil or descend derrière la porte ; sa lumière envahit l'écran, qui devient entièrement or sable.
- **L'événement** : la lumière de la ville devient celle du désert.
- **Lectures** :
  - 16,0 – 16,8 s : pause sur la porte au soleil couchant.
  - 16,8 – 18,0 s : l'or remplit l'écran ; le clip 4 (le sud) commence sur ce sable.

## Voix (validée, 33 mots)

« Tout le long de la côte, la Méditerranée dessine de belles plages, de Tabarka jusqu'à Djerba. À Tunis, la capitale, les flamants roses du lac saluent la vieille médina. »

## Vérification des règles

- [x] Un événement dans chaque plan (la côte défile, les flamants s'envolent, la lumière devient désert).
- [x] Pas de texte dans l'animation ; zones des titres prévues (tiers droit en A, tiers gauche en B).
- [x] Transitions : suite du panoramique, fondu du jour au crépuscule, soleil qui devient sable.
- [x] Aucun effet de moins de 0,3 s, pas de flash.
- [x] Deux motifs par plan au plus ; le rose est une nuance de la palette.
- [x] Lieux inspirés des films regardés (fort au-dessus de la mer, flamants du lac, Porte de France), redessinés au pinceau.

## À construire pour ce clip

1. `fort()` : petite forteresse sur un rocher.
2. `villageBlanc()` : maisons cubiques blanches à flanc de colline (lignes et lavis légers).
3. `palmier()` : resservira pour les oasis du clip 4.
4. `flamant()` : à partir de `oiseau()` du clip 2 (pattes longues, cou en S, rose).
5. Réutilisés : `porteBleue()`, `arche()`, `vagues()`, `glow()`.

## Décision (validée le 4 décembre 2026)

1. Les flamants en rose (nuance rouge et ivoire) : d'accord ?
