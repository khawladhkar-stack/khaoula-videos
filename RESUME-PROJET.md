# Projet vidéos KHAOULA — Résumé de démarrage

Synthèse des échanges du 23 au 30 novembre 2026 avec Claude (chat), pour démarrer la production dans Claude Code. À lire avec `CLAUDE.md` (règles de travail) et `JOURNAL.md` (historique des séances).

---

## 1. Objectif du projet

**Projet de fin de session du cours LLM** (AEC en intelligence artificielle, Collège O'Sullivan) : « Création vidéo assistée par l'intelligence artificielle ».

- Produire **trois vidéos** avec des LLM et des outils d'IA générative, pour **6 à 8 minutes au total**.
- Démontrer un **processus créatif piloté et itératif** : le processus compte autant que le résultat.
- Créer une **identité visuelle commune**, travaillée en amont et utilisée comme référence pendant toute la production.
- **Remise** : fin décembre 2026, sur Moodle.

### Livrables exigés

| Livrable | Contenu attendu |
| --- | --- |
| Vidéo 1 | Présentation personnelle et valorisation professionnelle, y compris l'expertise en IA |
| Vidéo 2 | Processus de création : contexte fourni aux IA, usage des LLM à chaque étape, identité visuelle, outils et méthodes, **comment** j'ai travaillé |
| Vidéo 3 | Sujet libre |
| `Design-System.html` | Univers visuel, palette, typographies, éléments graphiques, composition, styles de texte, transitions, exemples d'application, **et** expérimentations, choix justifiés, difficultés et solutions, apprentissages |
| `README.md` | Intentions, contexte et sa gestion, outils et rôles, étapes, itérations, difficultés, apprentissages, liens (conversations, fichiers de contexte, GitHub, sources) |

### Présentation et évaluation

- Visionnement des trois vidéos, puis questions de l'enseignant et des étudiants. **Les vidéos doivent se suffire à elles-mêmes.**
- Note : 80 % enseignant, 20 % pairs.
- Critères : qualité des vidéos, cohérence visuelle, qualité et application du Design System, **maîtrise du contexte fourni aux LLM**, pertinence des outils, **qualité des itérations**, créativité, documentation, justification des choix.

---

## 2. Décisions prises

### Les trois vidéos

| Vidéo | Sujet | Durée cible | Angle |
| --- | --- | --- | --- |
| 1 | Présentation | 2 min 15 | Recherche d'emploi alliant **audit et IA** ; image professionnelle |
| 2 | Processus de création | 2 min 45 | La plus longue, car le processus pèse autant que le résultat ; produite **en dernier** |
| 3 | La Tunisie : culture, tradition culinaire et artisanat | 2 min | Patrimoine vivant, plus de motifs tunisiens |
| | **Total** | **7 min** | |

- **Projet phare de la vidéo 1** : fiches de constat produites à partir de rapports d'audit publics (Vérificateur général du Québec). Chaîne : rapport PDF → conversion en Markdown avec une bibliothèque GitHub → scripts Python écrits avec l'IA → fiches de constat. Données publiques seulement.
- **Voix** : synthétique (pas ma vraie voix), féminine, ton professionnel et naturel, légère touche tunisienne, environ 140 mots par minute.

### Identité visuelle : KHAOULA

- Positionnement : professionnel, académique, moderne et culturel ; patrimoine tunisien et élégance méditerranéenne.
- Logo : le mot **KHAOULA** seul (Playfair Display 500, interlettrage 0,14 em), sans slogan.
- Palette : **bleu nuit `#0B2D5B` (55 %)**, **ivoire `#F8F4E9` (30 %)**, **or champagne `#C9A46D` (12 %)**, **rouge tunisien `#D62828` (3 %, touches seulement)**.
- Typographies : **Playfair Display** (titres) et **Montserrat** (textes).
- Motifs : zellige étoile-et-croix, arches et portes cloutées, jasmin, arabesques dorées, frise textile (mergoum), céramique de Nabeul. Toujours fins et discrets.
- Format : 1920 × 1080, **24 images par seconde** (au lieu de 30 dans la v1 du Design System, pour accélérer le rendu).

### Outils

| Outil | Rôle |
| --- | --- |
| Claude (chat) | Design System, analyse de l'énoncé, scripts, storyboards, documentation |
| Claude Code (application de bureau, onglet Code) | Animation par code dans le dépôt, journal, commits |
| ChatGPT | Images et éléments graphiques |
| GitHub | Fork de ClaudeAnimationBase, historique des versions |
| **ClaudeAnimationBase** (JohnHeibel, licence MIT) | Kit d'animation p5.js + p5.brush, style peint à la main, rendu MP4 |
| Voix synthétique | À choisir après un test comparatif |
| Logiciel de montage | À choisir (projet réglé sur 24 i/s) |

Équipement : PC **Windows**, abonnement **Claude payant**.

### Règles d'animation retenues

- **Clawd** (la mascotte de Claude) apparaît **seulement dans la vidéo 2**, dans le rôle de mon assistant IA.
- **Vidéos 1 et 3** : un personnage original à choisir parmi 2 ou 3 propositions, ou pas de personnage.
- **Pas de texte dans l'animation** : titres, chiffres et sous-titres sont ajoutés au montage en Playfair Display et Montserrat. Le storyboard réserve une zone calme pour chaque titre.
- Palette et motifs KHAOULA peints au pinceau, avec `src/khaoula.js` pour les couleurs et les motifs réutilisables.
- Rythme calme (72 bpm), transitions douces (fondu, iris en arche, `brushWipe` lent), aucun effet brusque.
- **Clips courts** de 10 à 20 secondes, un fichier par clip. On anime seulement les moments forts : 7 minutes à 24 i/s font environ 10 000 images, soit plusieurs heures de rendu sans carte graphique dédiée.

### Méthode

- **Contexte** : `CLAUDE.md` à la racine du dépôt, lu à chaque séance. Le même contexte sera donné à ChatGPT (le contexte partagé entre outils est évalué).
- **Itérations** : storyboard validé avant le code → planches-contacts → corrections → rendu → commit Git.
- **Traçabilité** : `JOURNAL.md` mis à jour à chaque séance, avec les liens de partage des conversations.

---

## 3. Ce qui existe déjà

- **Design System KHAOULA v1** (page privée) : https://claude.ai/artifact/MRrwH1P72VTBYgu5wZNbyW
  - Brand book : identité, ton, couleurs avec tableau des contrastes, typographie, grille 16:9 et zones sûres, motifs, icônes, photos, animation, son, export.
  - 13 composants 16:9 : logo sur bleu nuit, logo sur ivoire, bandeau de titre, encadré de texte, carte de présentation, frise chronologique, chiffres clés, séparateur décoratif, cadre photo, écran d'ouverture, écran de conclusion, transition zellige, schéma de processus.
  - Sections : storyboards des 3 vidéos, prompts de génération, liste de contrôle qualité.
  - Fichiers : logos SVG et PNG, motifs SVG, fonds PNG 1920 × 1080, écrans d'ouverture des 3 vidéos et deux écrans de conclusion (« Merci », « Saha ! »).
- **`CLAUDE.md`** : contexte et règles pour Claude Code.
- **`JOURNAL.md`** : 3 premières entrées (Design System et ses 4 itérations, analyse de l'énoncé, choix de l'outil d'animation).

### À mettre à jour dans le Design System

- Storyboards : ils totalisent environ 8 min 10 → les ramener à **7 min** (2 min 15 / 2 min 45 / 2 min).
- Vidéo 1 : ajouter l'**angle IA** et le projet de fiches de constat.
- Export : 30 i/s → **24 i/s**.
- Ajouter le **style d'animation peint** (kit p5.brush) comme itération documentée.
- Produire le fichier **`Design-System.html`** exigé, avec les parties itérations, choix justifiés, difficultés et apprentissages.

---

## 4. Idées à exploiter

- **Vidéo 1** : animer la chaîne « rapport PDF → Markdown → script → fiche de constat » sans aucun texte, avec des pages qui se transforment en fiches structurées.
- **Vidéo 2** : Clawd en assistant qui m'aide à chaque étape ; montrer le fichier `CLAUDE.md`, les planches-contacts, les versions refusées et les corrections.
- **Vidéo 3** : faits vérifiés pour l'écran — couscous inscrit à l'UNESCO en 2020 (candidature commune Algérie, Mauritanie, Maroc, Tunisie) ; harissa inscrite par la Tunisie en 2022. Mots tunisiens dans la voix : *Aslema* (bonjour), *bnin* (délicieux), *Saha !* (santé, bon appétit).
- **Voix** : tester 2 ou 3 voix synthétiques françaises et garder la comparaison, qui servira d'itération à montrer.
- **Images** : aucun texte dans les images générées ; photos réelles pour les plats et les lieux précis, IA pour les ambiances et les fonds ; mention « Image générée par IA » si nécessaire.
- **Signature sonore** de 2 à 3 secondes (phrase d'oud et tintement) à l'ouverture et à la conclusion des 3 vidéos.

---

## 5. Points encore ouverts

- [x] Vidéo 3 : la Tunisie — culture, tradition culinaire **et artisanat** (décidé le 1er déc.).
- [x] Vidéo 1 : un **avatar de moi** (décidé le 1er déc.).
- [x] Personnage des vidéos 1 et 3 : **narratrice tunisienne voilée, fictive, dessinée par ChatGPT et utilisée telle quelle**, animée par remplacement de bouches (décidé le 1er déc.). Chemin : avatar réaliste de moi (abandonné) → narratrice peinte par code v1 à v4 → image ChatGPT gardée telle quelle.
- [ ] Demander à ChatGPT les images de la narratrice en haute résolution, sur fond transparent, même position : bouche fermée, mi-ouverte, ouverte, et yeux fermés (pour le clignement).
- [x] Design System de référence : **celui de Claude (v1)** (décidé le 1er déc.). La proposition de ChatGPT peut être citée comme itération comparée.
- [x] Conversion PDF → Markdown : **pymupdf4llm** (bibliothèque Python de PyMuPDF), à citer dans le README.
- [ ] Choix de l'outil de voix synthétique.
- [ ] Choix du logiciel de montage.
- [ ] Musique : source et licence.

---

### Réponses du 1er décembre 2026

- **Outils** : j'ai accès à **GitHub Copilot** (offre étudiante), en plus de Claude et ChatGPT. Comparer deux outils sur une même tâche pourra servir d'itération.
- **Design System** : ChatGPT m'a déjà proposé un fichier de Design System, à comparer avec la v1 faite avec Claude.
- **Livrables** : `Design-System.html`, `README.md` et les traces du processus vont dans le dépôt `khaoula-videos`.
- **Projets à montrer dans la vidéo 1** :
  - *Fiches de constats d'audit assistées par LLM* (projet phare) : 3 rapports publics (VGQ, Commission municipale – Rawdon, AMP – CHUM), deux prompts et un fichier de contexte. Sans contexte (niveau A), l'IA attribue une cause que le rapport ne donne pas ; avec contexte (niveau C), elle retrouve le découpage humain. Rawdon : 3 constats sur 3 retrouvés ; relevé manuel de 20 à 35 min. Formule clé : « Les prompts et le contexte produisent, le rapport sert à vérifier, l'auditrice valide. »
  - *Accidents routiers au Québec 2016-2022* (second exemple) : 886 795 accidents SAAQ, 9 scripts Python reproductibles, jusqu'au tableau de bord.
- **Motion design** : le dossier `Motion-Design/` contient `editing-os-v3.zip`, le kit « Editing OS » (licence MIT, basé sur HyperFrames de HeyGen) : transcription, coupe des silences, cartes animées avec texte. Utile pour l'avatar qui parle (vidéo 1) et les écrans de la vidéo 2. À adapter : format vertical 1080 × 1920 à 30 i/s → 1920 × 1080 à 24 i/s ; installation de la transcription pour Windows ; charte KHAOULA dans `donnees/charte.json`. Proposition : le décompresser à côté du dépôt (`Documents\editing-os`) et ne pas committer le zip.

---

## 6. Prochaines étapes

### Installation (Windows, PowerShell)

```
winget install OpenJS.NodeJS.LTS
winget install Git.Git
winget install Gyan.FFmpeg
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```
Puis : fork de `JohnHeibel/ClaudeAnimationBase` (renommé par exemple `khaoula-videos`), et dans PowerShell :
```
cd $HOME\Documents
git clone https://github.com/TON-COMPTE/khaoula-videos.git
cd khaoula-videos
npm install
node render.mjs --stills=2,6 --out=out/stills
```
Copier `CLAUDE.md`, `JOURNAL.md` et ce fichier à la racine, faire un commit, puis ouvrir le dossier dans l'application Claude, onglet Code.

### Calendrier

| Période | Étapes |
| --- | --- |
| 30 nov. – 6 déc. | Installation et test de vitesse ; scripts des 3 vidéos (environ 315, 385 et 280 mots) ; storyboards ajustés à 7 min ; `Design-System.html` v1 |
| 7 – 13 déc. | Test des voix ; images ; choix du personnage ; premier clip (ouverture de la vidéo 1) |
| 14 – 20 déc. | Clips et montage des vidéos 1 et 3, avec les corrections |
| 21 – 28 déc. | Vidéo 2 ; `README.md` ; `Design-System.html` final ; contrôle qualité ; marge avant la remise sur Moodle |

### Premier message à envoyer dans Claude Code

> Lis CLAUDE.md, RESUME-PROJET.md et ANIMATION_GUIDE.md. Commence par mesurer le temps de rendu d'une image sur mon ordinateur et dis-moi si je dois éviter les remplissages aquarelle. Ensuite, crée src/khaoula.js avec la palette et un premier motif zellige, montre-le-moi sur une image fixe, et ajoute l'entrée de la séance dans JOURNAL.md.

---

## 7. Liens et ressources

- Énoncé : `Projet_de_fin_de_session_-_LLM.pdf`
- Design System KHAOULA v1 : https://claude.ai/artifact/MRrwH1P72VTBYgu5wZNbyW
- Kit d'animation : https://github.com/JohnHeibel/ClaudeAnimationBase
- Installer Claude Code : https://code.claude.com/docs/en/overview
- UNESCO, couscous (2020) : https://ich.unesco.org/fr/RL/savoir-faire-et-pratiques-lies-a-la-production-et-a-la-consommation-du-couscous-01602
- UNESCO, harissa (2022) : https://ich.unesco.org/fr/RL/lharissa-savoirs-savoir-faire-et-pratiques-culinaires-et-sociales-01710
- Conversation Claude (chat) : [à ajouter : Partager → copier le lien]
