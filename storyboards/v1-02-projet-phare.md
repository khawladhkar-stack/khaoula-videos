# Storyboard — v1-02-projet-phare (vidéo 1, le projet phare)

> Statut : **validé le 1er décembre 2026** (voix validée, narratrice en petit dans un coin, comparaison sans/avec contexte reportée au clip `v1-03`).
> Fichiers prévus : scène `src/scenes/v1-02-projet-phare.js`, vidéo `out/v1-02-projet-phare.mp4`.
> Source du contenu : ma présentation « Fiches de constats d'audit assistées par LLM » (17 diapos).

## En bref

| | |
| --- | --- |
| **Durée** | 18 s (432 images à 24 i/s) |
| **Rôle dans la vidéo 1** | Montrer la preuve concrète de l'angle « audit + IA » : la chaîne qui transforme un rapport d'audit public en fiches de constat, toujours vérifiées par l'auditrice. |
| **Logline** | Un épais rapport d'audit arrive sur le bureau ; ses pages se rangent en blocs clairs, passent par l'IA guidée par un fichier de contexte, et ressortent en fiches de constat que l'auditrice vérifie et scelle. |
| **Rythme** | `bpm: 72`. Plus actif que l'ouverture (un événement toutes les 2 à 3 s), mais sans précipitation. |
| **Lien avec v1-01** | Le clip commence sous le coup de pinceau or pâle qui a fermé l'ouverture (mêmes couleurs) : les deux clips se suivent sans coupure. |

## Ce que le spectateur doit comprendre

1. Au départ : un rapport long et dense.
2. Un script le met en ordre (PDF → Markdown, avec pymupdf4llm).
3. L'IA, **guidée par un fichier de contexte**, produit une fiche par constat.
4. **L'auditrice vérifie et valide** : chaque information est reliée à son paragraphe.

Tout cela **sans aucun texte** dans l'animation : uniquement des objets peints (pages, blocs, fiches, sceau). Les mots viennent de la voix et des titres ajoutés au montage.

## Palette et lumière

- Fond **ivoire** (bureau clair, lumière de jour), dans la continuité de l'ouverture.
- Objets : pages ivoire bordées d'encre, blocs et fiches **bleu nuit**, filets et liens **or**.
- L'IA est représentée par une **étoile de zellige or** qui s'illumine (`glow()`) : aucun logo, aucune marque.
- **Rouge** : une seule touche, le cœur du sceau de validation à la fin.

## Motifs (deux par plan au plus)

| Plan | Motif 1 | Motif 2 |
| --- | --- | --- |
| A | — (le rapport seul) | — |
| B | — (les pages et les blocs) | — |
| C | étoile de zellige (l'IA) | — |
| D | étoile de zellige (en petit, sur le sceau) | arche (sortie) |

## Plans minutés

### A · 0,0 – 4,0 s · Le rapport arrive · [entrée : fin du `brushWipe()` or pâle de v1-01]

- **Ce qu'on voit** : le pinceau or pâle se retire et découvre un bureau ivoire. Un épais rapport (une pile de pages, une couverture bleu nuit avec un filet or, sans titre ni logo) glisse depuis la gauche sur un arc, ralentit et se pose au centre-gauche avec un petit tassement.
- **L'événement** : le rapport atterrit. Il est lourd : il arrive lentement et se pose avec peu de rebond.
- **Caméra** : légère poussée vers le rapport.
- **Lectures** :
  - 0,0 – 1,0 s : le pinceau se retire (l'œil suit le mouvement vers la droite).
  - 1,0 – 2,4 s : le rapport arrive et se pose (seul objet en mouvement).
  - 2,4 – 4,0 s : la couverture s'ouvre ; on voit des pages serrées, couvertes de lignes d'écriture peintes (illisibles, juste des traits). **Zone réservée au titre : le tiers droit** (« Projet phare : fiches de constat d'audit », au montage, de 1,5 à 4,0 s).

### B · 4,0 – 8,5 s · Les pages se mettent en ordre · [transition : continuité de mouvement, sans coupe]

- **Ce qu'on voit** : trois pages s'envolent du rapport sur des arcs et passent dans un petit mécanisme peint (deux rouleaux bleu nuit et or, comme une presse) : c'est le script Python. En sortant, les lignes en désordre de chaque page se sont rangées en **blocs nets** : un trait épais pour un titre, des paragraphes alignés, de petits repères or dans la marge (les repères de paragraphe).
- **L'événement** : le désordre devient de l'ordre.
- **Caméra** : glisse de gauche à droite pour suivre les pages (le regard va dans le sens de la chaîne).
- **Lectures** :
  - 4,0 – 5,2 s : la première page s'envole et entre dans les rouleaux (l'œil suit la page).
  - 5,2 – 6,4 s : elle ressort rangée en blocs. **Moment clé : on tient la page rangée 1 s, immobile.**
  - 6,4 – 8,5 s : les deux autres pages suivent, plus vite (le spectateur a compris le principe).

### C · 8,5 – 13,5 s · L'IA, guidée par le contexte · [transition : continuité, la caméra continue vers la droite]

- **Ce qu'on voit** : les pages rangées glissent vers une grande étoile de zellige or (l'IA). Juste avant, un petit rouleau de parchemin ivoire noué d'un ruban or (le **fichier de contexte**) se déroule et se pose sur l'étoile : l'étoile s'illumine plus fort. Puis trois **fiches de constat** sortent de l'étoile l'une après l'autre et se rangent en pile à droite. Chaque fiche bleu nuit porte quatre bandes de couleur identiques (critère, cause, conséquence, recommandation), comme un formulaire, avec un petit repère or dans chaque bande.
- **L'événement** : un rapport devient des fiches, toutes au même format.
- **Lectures** :
  - 8,5 – 9,8 s : le parchemin du contexte se déroule et se pose sur l'étoile (l'œil va vers lui : c'est le seul objet clair qui bouge).
  - 9,8 – 10,6 s : l'étoile s'illumine (la cause).
  - 10,6 – 13,5 s : les trois fiches sortent et se rangent, une toutes les 0,9 s (l'effet). **Zone réservée au titre : le haut de l'image**, de 11,0 à 13,5 s (une ligne en Montserrat : « Une fiche par constat, au même format »).

### D · 13,5 – 18,0 s · L'auditrice vérifie et valide · [sortie : iris en forme d'arche sur la fiche scellée]

- **Ce qu'on voit** : la fiche du dessus s'avance. Un fil or part d'une de ses bandes et rejoint un paragraphe précis du rapport, resté à gauche (chaque information reliée à sa source). Une loupe glisse le long du fil. Puis un **sceau** rond or, avec une petite étoile de zellige et un cœur rouge, descend et se pose sur la fiche avec un léger tassement : validé.
- **L'événement** : l'humain contrôle et valide, la machine ne décide pas seule.
- **Lectures** :
  - 13,5 – 14,5 s : la fiche s'avance (l'œil revient vers elle).
  - 14,5 – 15,7 s : le fil or se tend jusqu'au paragraphe, la loupe le suit (lecture lente : c'est le message clé).
  - 15,7 – 16,7 s : le sceau se pose (anticipation : il monte un peu avant de descendre). **Zone réservée au chiffre : le tiers gauche**, de 16,0 à 18,0 s (« 3 constats sur 3 retrouvés », au montage).
  - 16,7 – 18,0 s : pause, puis l'arche se referme en iris autour de la fiche scellée (rime avec l'arche de l'ouverture).

## Voix (validée, environ 40 mots)

« Mon projet phare : transformer les rapports d'audit publics en fiches de constat. Un script convertit le rapport ; guidée par mon fichier de contexte, l'IA rédige en quelques minutes une fiche par constat. Mon temps va à vérifier chaque fiche contre le rapport, avant de la valider. »

## Vérification des règles

- [x] Un événement dans chaque plan (le rapport arrive, les pages se rangent, les fiches naissent, le sceau valide).
- [x] Pas de texte dans l'animation : pages, blocs et fiches sont faits de traits et de bandes ; titres et chiffre au montage, dans des zones calmes (tiers droit en A, haut en C, tiers gauche en D).
- [x] Une transition à chaque raccord : sortie du pinceau de v1-01, mouvements continus de la caméra, iris en arche.
- [x] Aucun logo ni marque : l'IA est une étoile de zellige, le rapport n'a pas de titre.
- [x] Deux motifs par plan au plus ; une seule touche rouge (le sceau).
- [x] Cause avant effet : le contexte se pose, l'étoile s'illumine, puis les fiches sortent.
- [x] Chiffre honnête : « 3 constats sur 3 retrouvés » vient de l'essai sur le rapport de Rawdon ; aucun gain de temps affirmé (ma présentation le dit « supposé »).

## À construire pour ce clip

1. Objets peints réutilisables (dans `src/khaoula.js` ou `src/objets.js`) : `rapport()` (pile de pages et couverture), `page()` (lignes en désordre ou en blocs), `rouleaux()`, `parchemin()`, `fiche()`, `sceau()`, `loupe()`.
2. L'iris en arche : `irisShape(archePts(...))`, déjà possible avec `archePts()`.
3. La narratrice n'apparaît pas dans ce clip (voix seule) : à confirmer.

## Décisions

1. Voix : validée.
2. Comparaison sans contexte / avec contexte : clip à part, `v1-03`.
3. Narratrice : présente en petit, dans le coin en bas à droite, pendant tout le clip (elle porte la voix). Les zones de titre restent libres.
