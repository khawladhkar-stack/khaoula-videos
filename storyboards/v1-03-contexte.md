# Storyboard — v1-03-contexte (vidéo 1, sans contexte / avec contexte)

> Statut : **validé le 1er décembre 2026** (voix validée, voix seule sans narratrice, mention d'honnêteté au montage, clip suivant : le parcours).
> Fichiers prévus : scène `src/scenes/v1-03-contexte.js`, vidéo `out/v1-03-contexte.mp4`.
> Source du contenu : ma présentation « Fiches de constats d'audit assistées par LLM », diapos 6, 10 et 11 (expérimentations 1 et 2).

## En bref

| | |
| --- | --- |
| **Durée** | 18 s (432 images à 24 i/s) |
| **Rôle dans la vidéo 1** | Montrer mon résultat le plus fort : c'est le **contexte** que je fournis qui rend l'IA rigoureuse. C'est la preuve de ma maîtrise du « context engineering ». |
| **Logline** | Deux IA reçoivent le même rapport ; seule celle de droite reçoit mon fichier de contexte. Celle de gauche invente une cause et découpe mal les constats ; celle de droite appuie chaque cause sur le rapport et retrouve le découpage d'un auditeur. |
| **Format** | Écran partagé en deux : **gauche = sans contexte (essai A)**, **droite = avec contexte (essai C)**. Le spectateur compare d'un coup d'œil. |
| **Lien avec v1-02** | v1-02 se termine sur une arche bleu nuit refermée : v1-03 commence dans ce bleu nuit. |

## Ce que le spectateur doit comprendre

1. Même rapport, même IA, mêmes consignes : la seule différence est le fichier de contexte (à droite).
2. **Résultat 1 (rapport du VGQ)** : sans contexte, l'IA attribue au rapport une cause qu'il ne donne pas ; avec contexte, chaque cause est appuyée par un paragraphe.
3. **Résultat 2 (rapport de l'AMP sur le CHUM)** : sans contexte, l'IA découpe en 4 constats ; avec contexte, elle en trouve 2, comme mon corrigé manuel.

## Palette et lumière

- Fond bleu nuit, deux grandes arches ivoire côte à côte (une par essai), séparées par un filet or vertical.
- Mêmes objets que v1-02 (`src/objets.js`) : rapport, étoile IA, parchemin, fiches, fil or.
- **Rouge** : seulement pour signaler l'erreur à gauche (le contour de la bande « cause » inventée, puis les fiches en trop). Petites touches, jamais d'aplat rouge.
- Le côté droit reçoit un peu plus de lumière or (`glow()`) : le regard est attiré vers la bonne méthode.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | arche (deux arches) | — |
| B | arche | étoile de zellige (l'IA) |
| C | arche | étoile de zellige |
| D | arche | — |

## Plans minutés

### A · 0,0 – 3,0 s · Deux portes, un même rapport · [entrée : depuis le bleu nuit de la fin de v1-02]

- **Ce qu'on voit** : sur le bleu nuit, un filet or vertical se trace de haut en bas au centre. Deux arches ivoire s'ouvrent, une de chaque côté. Dans chaque arche, le même petit rapport bleu nuit se pose, au même endroit, au même moment, et une étoile IA s'allume au-dessus.
- **L'événement** : on prépare une expérience à deux côtés identiques.
- **Lectures** :
  - 0,0 – 1,0 s : le filet or partage l'écran (l'œil va au centre).
  - 1,0 – 2,0 s : les deux arches s'ouvrent ensemble (symétrie : « c'est la même chose des deux côtés »).
  - 2,0 – 3,0 s : les deux rapports se posent, les deux étoiles s'allument. **Zone réservée aux titres : le haut de chaque arche** (« Sans contexte » à gauche, « Avec contexte » à droite, au montage, de 1,5 à 18 s).

### B · 3,0 – 9,0 s · Résultat 1 : la cause · [transition : continuité, sans coupe]

- **Ce qu'on voit** : à droite seulement, le parchemin du contexte se déroule et entre dans l'étoile, qui s'illumine plus fort. À gauche, rien : l'étoile reste plus pâle. Chaque côté produit une fiche. Puis on vérifie la bande « cause » de chaque fiche : un fil or part vers le rapport.
  - **À droite**, le fil atteint un paragraphe, qui s'entoure d'or : la cause est appuyée.
  - **À gauche**, le fil cherche, hésite (il ondule au-dessus du rapport), puis retombe sans rien trouver ; la bande « cause » se borde d'un fin contour rouge.
- **L'événement** : à gauche l'IA a inventé, à droite elle s'appuie sur le rapport.
- **Lectures** :
  - 3,0 – 4,2 s : le parchemin entre dans l'étoile de droite (l'œil va à droite : seul mouvement à l'écran).
  - 4,2 – 5,2 s : les deux étoiles produisent chacune une fiche, en même temps.
  - 5,2 – 6,6 s : à droite, le fil trouve son paragraphe (on montre d'abord ce qui marche, pour donner la règle).
  - 6,6 – 8,2 s : à gauche, le fil cherche, puis retombe ; le contour rouge apparaît (l'œil passe à gauche, une seule chose bouge).
  - 8,2 – 9,0 s : pause pour comparer les deux fiches.

### C · 9,0 – 15,0 s · Résultat 2 : le découpage · [transition : les fiches de B glissent hors des arches, vers le bas]

- **Ce qu'on voit** : un nouveau rapport (couverture d'un autre ton) arrive de chaque côté. En haut de chaque arche apparaissent **deux silhouettes de fiches en pointillés or** : c'est mon corrigé manuel (2 constats). Les étoiles produisent les fiches :
  - **à gauche**, 4 fiches sortent et essaient de se ranger dans les 2 silhouettes : 2 entrent, **2 restent en trop**, bordées de rouge, et glissent sur le côté ;
  - **à droite**, 2 fiches sortent et entrent exactement dans les 2 silhouettes, qui s'illuminent en or.
- **L'événement** : à droite, l'IA retrouve le découpage de l'auditrice.
- **Lectures** :
  - 9,0 – 10,0 s : les nouveaux rapports se posent, les silhouettes en pointillés apparaissent (« voici la bonne réponse »).
  - 10,0 – 12,0 s : à gauche, les 4 fiches sortent une à une et 2 ne trouvent pas de place (l'œil est à gauche).
  - 12,0 – 13,6 s : à droite, les 2 fiches sortent et s'emboîtent ; les silhouettes s'illuminent (l'œil passe à droite).
  - 13,6 – 15,0 s : pause. **Zone réservée aux chiffres : sous chaque arche** (« 4 constats » à gauche, « 2 constats » à droite, et au centre « corrigé manuel : 2 », au montage).

### D · 15,0 – 18,0 s · Le contexte fait la différence · [sortie : l'arche de droite s'élargit jusqu'à remplir l'écran]

- **Ce qu'on voit** : le côté gauche s'assombrit doucement (un voile bleu nuit le recouvre). L'arche de droite s'élargit lentement jusqu'à remplir l'écran d'ivoire ; au centre, il ne reste que le parchemin du contexte, qui brille doucement.
- **L'événement** : on garde la bonne méthode.
- **Lectures** :
  - 15,0 – 16,2 s : le côté gauche s'éteint (l'œil va à droite, là où reste la lumière).
  - 16,2 – 18,0 s : l'arche de droite s'ouvre en grand, le parchemin brille au centre ; l'écran ivoire est prêt pour le clip suivant. **Zone réservée au titre : le centre**, de 16,5 à 18 s (« Le contexte fait la différence », au montage).

## Voix (validée, environ 45 mots)

« J'ai comparé deux essais : avec et sans fichier de contexte. Sans contexte, l'IA a attribué au rapport une cause qu'il ne donne pas, et elle a découpé les constats autrement qu'un auditeur. Avec mon contexte, chaque cause est appuyée par le rapport, l'IA retrouve le découpage humain, et j'ai moins à corriger. »

## Honnêteté des résultats

- Les deux résultats viennent de ma présentation : VGQ (cause attribuée sans appui dans l'essai A ; essai C confirmé sur les 5 points vérifiés) et AMP-CHUM (essai A : 4 constats ; essai C : 2 ; corrigé manuel : 2).
- Ma présentation précise : « trois rapports, un seul essai par niveau : des tendances, pas une preuve ». Je propose d'ajouter cette mention en petit au montage, en bas de l'écran, pendant le plan D.

## Vérification des règles

- [x] Un événement dans chaque plan (l'expérience se prépare, la cause est vérifiée, les fiches se rangent, la bonne méthode reste).
- [x] Pas de texte dans l'animation : titres et chiffres au montage, dans des zones calmes (haut des arches, sous les arches, centre en D).
- [x] Une lecture à la fois : à chaque résultat, on montre d'abord la droite (la règle), puis la gauche (l'erreur), jamais les deux en même temps.
- [x] Une transition à chaque raccord : sortie du bleu nuit de v1-02, continuité, arche qui s'ouvre en grand.
- [x] Rouge seulement en petites touches (contours de l'erreur).
- [x] Deux motifs par plan au plus.

## À construire pour ce clip

1. Réutiliser `src/objets.js` (rapport, étoile IA, parchemin, fiche, fil).
2. Nouveau : `fiche()` avec option `erreur` (contour rouge sur une bande) et une silhouette de fiche en pointillés (`ficheVide()`).
3. Le fil qui cherche et retombe (une courbe qui ondule puis pend).
4. Le voile bleu nuit sur la moitié gauche et l'arche qui s'élargit.

## Décisions

1. Voix : validée.
2. Narratrice : voix seule (l'écran partagé occupe toute la largeur).
3. Clip suivant : `v1-04`, le parcours (Tunisie, 9 ans d'audit, CISA, AEC en IA).
4. Mention « un seul essai par niveau : des tendances, pas une preuve » : ajoutée au montage, en petit, pendant le plan D.
