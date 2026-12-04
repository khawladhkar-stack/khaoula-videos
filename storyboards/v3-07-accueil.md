# Storyboard — v3-07-accueil (vidéo 3, l'accueil)

> Statut : **validé le 4 décembre 2026**.
> Fichiers prévus : scène `src/scenes/v3-07-accueil.js`, vidéo `out/v3-07-accueil.mp4`.

## En bref

| | |
| --- | --- |
| **Durée** | 12 s (288 images à 24 i/s) |
| **Rôle dans la vidéo 3** | Le geste qui résume la Tunisie : on vous accueille, on vous sert d'abord. |
| **Logline** | La vapeur du couscous devient celle d'un verre de thé aux pignons, à côté d'une brik dorée. Une main pose une assiette devant l'invité, puis revient la remplir encore, malgré une main qui fait « non merci ». Des fleurs de jasmin tombent sur la table. |
| **Rythme** | `bpm: 72`. Léger, avec un petit sourire (le « non merci » qui ne sert à rien). |
| **Son (au montage)** | Musique ; voix de 0,6 à environ 10,5 s. |

## Palette et lumière

- Fond ivoire, nappe à fin motif de zellige or (`zellige()` en très léger, peu d'étoiles : rendu rapide).
- Verre de thé : thé or, pignons ivoire ; brik or bien dorée ; assiette bleu nuit à filet or.
- Jasmin ivoire à cœur or (`jasmin()`).
- **Rouge** : aucun (on vient d'en mettre beaucoup avec les piments).

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | verre de thé | brik |
| B | mains et assiette | nappe en zellige |
| C | jasmin | — |

## Plans minutés

### A · 0,0 – 4,0 s · Le thé et la brik · [entrée : la vapeur du clip 6 devient celle du thé]

- **Ce qu'on voit** : la vapeur se resserre et descend dans un petit verre de thé ; le thé se verse de haut (un filet or), les pignons remontent à la surface. À côté, une brik dorée croustille (quelques éclats de feuille qui sautent quand une main la casse).
- **L'événement** : on vous sert.
- **Caméra** : légère poussée vers le verre.
- **Lectures** :
  - 0,0 – 1,5 s : « Une brik croustillante » : la brik se casse (l'œil la trouve au son de la voix).
  - 1,5 – 4,0 s : « un thé aux pignons » : le thé se verse, les pignons flottent.

### B · 4,0 – 10,0 s · L'invité passe avant tout · [transition : la caméra recule sur la table]

- **Ce qu'on voit** : la table entière, vue de trois quarts du dessus. Une main (l'hôte) pose une assiette pleine devant une place vide (l'invité, dont on voit seulement les mains). L'invité mange ; l'assiette se vide. La main de l'hôte revient avec la louche ; l'invité lève la main pour dire « non merci »… et l'hôte ressert quand même. L'assiette est de nouveau pleine.
- **L'événement** : on insiste pour vous resservir (le petit sourire de la vidéo).
- **Lectures** :
  - 4,0 – 6,5 s : « l'invité passe avant tout : on le sert en premier » : l'assiette est posée.
  - 6,5 – 10,0 s : « et on insiste pour le resservir » : la main qui refuse, puis l'assiette resservie (pause de 0,5 s sur la main levée : le spectateur comprend avant la suite).

### C · 10,0 – 12,0 s · Le jasmin · [sortie : les fleurs remplissent l'écran]

- **Ce qu'on voit** : des fleurs de jasmin tombent doucement sur la table, puis de plus en plus près de la caméra, jusqu'à couvrir l'écran d'ivoire.
- **L'événement** : la douceur de l'accueil.
- **Lectures** :
  - 10,0 – 11,0 s : les premières fleurs se posent.
  - 11,0 – 12,0 s : les fleurs couvrent l'écran ; la conclusion (clip 8) commence derrière elles.

## Voix (validée, 24 mots)

« Une brik croustillante, un thé aux pignons… Partout, l'invité passe avant tout : on le sert en premier, et on insiste pour le resservir. »

## Vérification des règles

- [x] Un événement dans chaque plan (on vous sert, on vous ressert, le jasmin tombe).
- [x] Pas de texte dans l'animation ; pas de titre nécessaire ici (l'image se comprend seule).
- [x] Transitions : vapeur vers thé, recul sur la table, jasmin qui couvre l'écran.
- [x] Aucun effet de moins de 0,3 s.
- [x] Deux motifs par plan au plus ; pas de rouge.
- [x] Pas de visages : seulement des mains, comme au clip 6.

## À construire pour ce clip

1. `verreThe()` : petit verre, thé or, pignons, filet versé de haut.
2. `brik()` : triangle doré qui se casse.
3. Réutilisés : `main()` et l'assiette du clip 6, `zellige()`, `jasmin()`.
