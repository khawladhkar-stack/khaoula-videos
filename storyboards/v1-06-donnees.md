# Storyboard — v1-06-donnees (vidéo 1, le second projet : les données)

> Statut : **validé le 1er décembre 2026**.
> Fichiers prévus : scène `src/scenes/v1-06-donnees.js`, vidéo `out/v1-06-donnees.mp4`.
> Place au montage : **après `v1-03-contexte`, avant `v1-04-parcours`** (voir `scripts/v1-script.md`).
> Source : ma présentation « Accidents routiers au Québec, 2016-2022 » (886 795 enregistrements, 7 fichiers annuels, 9 scripts, 5 étapes : profiler, diagnostiquer, nettoyer, analyser, visualiser).

## En bref

| | |
| --- | --- |
| **Durée** | 20 s (480 images à 24 i/s) |
| **Rôle** | Montrer que je sais aussi traiter de **grosses données** : une masse brute devient un tableau de bord qui répond à une question. |
| **Logline** | Une pluie de petits points (les accidents) remplit sept colonnes, une par année ; le flot traverse cinq étapes de traitement, puis se range en graphiques dans un tableau de bord où une case rouge désigne le moment le plus grave. |
| **Voix (validée)** | « Deuxième exemple : 886 795 rapports d'accident de la SAAQ, de 2016 à 2022. Avec neuf scripts Python reproductibles, j'ai profilé, nettoyé et analysé ces données, jusqu'à un tableau de bord qui montre quand et où les accidents sont les plus graves. » |
| **Narratrice** | En petit, en bas à droite (comme dans v1-02 et v1-04). |
| **Raccords** | Entrée : v1-03 se termine sur l'écran ivoire avec le parchemin au centre. Sortie : on revient au même écran (ivoire, parchemin au centre), car v1-04 commence ainsi. Le parchemin devient le fil rouge de la méthode. |

## Palette et motifs

- Fond **ivoire**. Points des données en **bleu nuit**. Étapes et graphiques en bleu nuit et or.
- **Rouge** : une seule case du tableau de bord (le moment le plus grave).
- Motifs : arche (le cadre du tableau de bord) ; pas de zellige dans ce clip, pour laisser la place aux données.

## Plans minutés

### A · 0,0 – 4,0 s · La masse des données · [entrée : le parchemin de v1-03 s'enroule et monte hors de l'image]

- **Ce qu'on voit** : le parchemin s'enroule et s'envole vers le haut. Une pluie de petits points bleu nuit tombe et remplit **sept colonnes** posées côte à côte (une par année), qui montent jusqu'à des hauteurs presque égales.
- **L'événement** : la masse apparaît ; on sent qu'il y en a énormément.
- **Lectures** :
  - 0,0 – 1,0 s : le parchemin s'en va (l'écran se libère).
  - 1,0 – 4,0 s : la pluie remplit les colonnes. **Zone réservée au chiffre : le haut** (« 886 795 accidents · 2016-2022 », au montage, de 1,5 à 4,0 s).

### B · 4,0 – 9,0 s · Cinq étapes, neuf scripts · [transition : les colonnes basculent en un flot qui part vers la droite]

- **Ce qu'on voit** : les points quittent les colonnes et forment un **flot** qui traverse cinq petites stations alignées, reliées par un fil or :
  1. une **loupe** (profiler) ;
  2. un petit **graphique** qui s'allume (diagnostiquer) ;
  3. une **brosse** : quelques points gris pâle (valeurs manquantes ou erronées) sont balayés hors du flot (nettoyer) ;
  4. une **presse à rouleaux** (analyser, la même que dans v1-02 : le spectateur reconnaît un script) ;
  5. un **cadre** qui s'ouvre (visualiser).
- **L'événement** : le brut devient propre et ordonné.
- **Lectures** :
  - 4,0 – 5,0 s : le flot se forme et part vers la droite (l'œil le suit).
  - 5,0 – 8,0 s : il passe les cinq stations, une toutes les 0,6 s ; le balayage des points gris (station 3) est le moment le plus lisible : il dure 0,8 s.
  - 8,0 – 9,0 s : en sortant, les points sont alignés en rangs réguliers. **Zone réservée au titre : sous les stations** (« 9 scripts Python reproductibles », au montage).

### C · 9,0 – 16,0 s · Le tableau de bord · [transition : la caméra suit le flot jusqu'au tableau de bord]

- **Ce qu'on voit** : un grand cadre en arche (le tableau de bord) contient trois graphiques peints, sans aucun chiffre ni mot :
  - des **barres** (par heure de la journée) qui montent une à une ;
  - une **grille de cases** (mois × heure) qui se remplit de bleus plus ou moins foncés ;
  - une petite **courbe** (par année) qui se trace.
  Puis une seule case de la grille devient **rouge** et pulse doucement, et un fil or la relie à la barre correspondante : c'est le moment où les accidents sont les plus graves.
- **L'événement** : les données répondent à la question « quand et où ».
- **Lectures** :
  - 9,0 – 10,5 s : le cadre s'ouvre (l'œil arrive avec le flot).
  - 10,5 – 13,0 s : les trois graphiques se construisent l'un après l'autre (barres, grille, courbe).
  - 13,0 – 14,5 s : la case rouge s'allume, le fil or la relie à sa barre (le message : on trouve la réponse).
  - 14,5 – 16,0 s : pause. **Zone réservée au titre : à gauche du cadre** (« Quand et où les accidents sont-ils les plus graves ? », au montage).

### D · 16,0 – 20,0 s · Retour à la méthode · [sortie : retour à l'écran ivoire avec le parchemin au centre]

- **Ce qu'on voit** : le tableau de bord se replie et rétrécit en une petite carte, qui glisse et se range dans le parchemin qui redescend au centre et se déroule. On termine sur l'écran ivoire, parchemin au centre : exactement l'image d'où part `v1-04-parcours`.
- **L'événement** : ce projet rejoint la même méthode (contexte, vérification, documentation).
- **Lectures** :
  - 16,0 – 17,4 s : le tableau de bord se replie (l'œil le suit).
  - 17,4 – 20,0 s : le parchemin redescend et se déroule au centre ; image calme pour le raccord.

## Vérification des règles

- [x] Un événement par plan ; une lecture à la fois.
- [x] Aucun texte, aucun chiffre dans l'animation ; graphiques muets, chiffres et titres au montage.
- [x] Aucun logo (ni SAAQ, ni Données Québec) : la source sera citée dans le README et, si besoin, en petit au montage.
- [x] Une seule touche rouge ; deux motifs par plan au plus.
- [x] Raccords exacts avec v1-03 (entrée) et v1-04 (sortie).

## À construire

`loupe()`, `rouleaux()`, `parchemin()` existent déjà. Nouveaux : `pluie()` de points, `colonnes()`, `brosse()`, `tableauDeBord()` (barres, grille, courbe).
