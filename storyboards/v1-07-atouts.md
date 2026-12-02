# Storyboard — v1-07-atouts (vidéo 1, ce que j'apporte)

> Statut : **validé le 1er décembre 2026**.
> Fichiers prévus : scène `src/scenes/v1-07-atouts.js`, vidéo `out/v1-07-atouts.mp4`.
> Place au montage : **après `v1-04-parcours`, avant `v1-05-conclusion`** (voir `scripts/v1-script.md`).

## En bref

| | |
| --- | --- |
| **Durée** | 15 s (360 images à 24 i/s) |
| **Rôle** | Dire clairement à un employeur ce que j'apporte : je relie l'audit et les données, et j'utilise l'IA avec la rigueur d'une mission d'audit. |
| **Logline** | Un pont d'or relie le monde de l'audit et celui des données ; puis trois gestes montrent comment j'utilise l'IA : je l'encadre, je vérifie, je documente. |
| **Voix (validée)** | « Mon atout : je parle le langage des auditeurs et celui des données. Je sais encadrer l'IA par des règles, vérifier ses résultats et documenter chaque étape, comme dans une mission d'audit. » |
| **Narratrice** | En petit, en bas à droite. |
| **Raccords** | Entrée : v1-04 se termine sur l'écran or pâle (l'arche de lumière). Sortie : on revient à l'or pâle plein écran, car v1-05 commence ainsi. |

## Palette et motifs

- Fond **ivoire** (l'or pâle de v1-04 se pose), objets bleu nuit et or.
- Motifs : arche ; zellige (en grille fine autour de l'étoile, plan B).
- **Rouge** : le cœur du sceau, à la fin.

## Plans minutés

### A · 0,0 – 4,5 s · Deux langages · [entrée : l'or pâle de v1-04 devient ivoire]

- **Ce qu'on voit** : à gauche, les objets de l'audit déjà vus (la médaille et une fiche de constat) ; à droite, ceux des données (le petit tableau de bord de v1-06 et des points bien rangés). Un **pont d'or** (un fil en arc) se tend de l'un à l'autre, et une petite lumière le parcourt dans les deux sens.
- **L'événement** : les deux mondes sont reliés.
- **Lectures** :
  - 0,0 – 1,2 s : la lumière se pose, les deux groupes d'objets apparaissent (gauche puis droite).
  - 1,2 – 3,0 s : le pont se tend (l'œil va de gauche à droite).
  - 3,0 – 4,5 s : la lumière fait l'aller-retour. **Zone réservée au titre : le haut** (« Le langage de l'audit et celui des données », au montage).

### B · 4,5 – 8,0 s · J'encadre l'IA · [transition : les objets s'écartent, l'étoile de l'IA arrive au centre]

- **Ce qu'on voit** : l'étoile de l'IA (la même que dans tous les clips) arrive au centre. Autour d'elle, une fine **grille de zellige or** se dessine et forme un cadre : l'IA reste dans ses règles. Quand l'étoile essaie de « sortir » (un petit élan), le cadre la retient doucement.
- **L'événement** : l'IA est encadrée.
- **Lectures** :
  - 4,5 – 5,5 s : l'étoile arrive.
  - 5,5 – 6,8 s : le cadre de zellige se dessine autour.
  - 6,8 – 8,0 s : l'étoile pousse, le cadre la retient (petite action, sourire du spectateur).

### C · 8,0 – 11,0 s · Je vérifie · [transition : une fiche sort de l'étoile]

- **Ce qu'on voit** : une fiche sort de l'étoile ; la **loupe** glisse sur elle et un fil or relie une bande à sa source (comme dans v1-02, en plus rapide : le spectateur reconnaît le geste).
- **L'événement** : le résultat est contrôlé.
- **Lectures** :
  - 8,0 – 8,8 s : la fiche sort.
  - 8,8 – 11,0 s : la loupe passe, le fil trouve sa source.

### D · 11,0 – 15,0 s · Je documente · [sortie : arche de lumière or pâle plein écran]

- **Ce qu'on voit** : des pages se posent l'une sur l'autre et se referment en un **dossier** bleu nuit ; le sceau se pose dessus. Puis une arche de lumière or pâle s'ouvre depuis le dossier et remplit l'écran : l'image d'où part la conclusion `v1-05`.
- **L'événement** : chaque étape est tracée, le travail est prêt à être audité.
- **Lectures** :
  - 11,0 – 12,4 s : les pages s'empilent et le dossier se ferme.
  - 12,4 – 13,2 s : le sceau se pose.
  - 13,2 – 15,0 s : l'arche de lumière remplit l'écran. **Zone réservée au titre : le centre**, de 13,0 à 14,5 s (« Encadrer · Vérifier · Documenter », au montage).

## Vérification des règles

- [x] Un événement par plan ; une lecture à la fois.
- [x] Aucun texte dans l'animation ; titres au montage.
- [x] Objets et gestes déjà vus dans la vidéo (médaille, fiche, étoile, loupe, fil, sceau) : la conclusion de mon argument se lit sans effort.
- [x] Raccords exacts avec v1-04 (entrée) et v1-05 (sortie).
- [x] Deux motifs par plan au plus ; une seule touche rouge.

## À construire

Tout existe déjà dans `src/objets.js` et `src/khaoula.js`, sauf `dossier()` (pages qui se referment).
