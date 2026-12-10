# KHAOULA — Trois vidéos créées avec l'IA

Projet de fin de session du cours LLM (AEC en intelligence artificielle, Collège O'Sullivan), décembre 2026.
Trois vidéos en motion design, 16:9, 1920 × 1080, 24 images par seconde, **6 min 47 au total**.

| Vidéo | Sujet | Durée |
| --- | --- | --- |
| Vidéo 1 · Qui suis-je ? | Présentation professionnelle : audit TI renforcé par l'IA | 2 min 00 |
| Vidéo 2 · Mon processus de création | Comment j'ai travaillé avec Claude, mon assistant IA | 2 min 47 |
| Vidéo 3 · La Tunisie | Paysages, histoire, table, accueil | 2 min 00 |

Les vidéos finales (plus de 100 Mo chacune) ne sont pas dans le dépôt : elles sont remises sur Moodle. Le Design System complet, avec les itérations, les choix, les difficultés et des captures, est dans [`Design-System.html`](Design-System.html) (s'ouvre hors ligne). Le README d'origine du kit d'animation est conservé dans [`docs/README-ClaudeAnimationBase.md`](docs/README-ClaudeAnimationBase.md).

## 1. Intentions et objectifs

- **Me présenter** à un recruteur au Québec : 9 ans d'audit, certifiée CISA, formation en IA ; montrer deux projets réels (fiches de constat d'audit assistées par LLM, analyse des accidents routiers de la SAAQ).
- **Montrer le processus** : comment j'ai travaillé avec l'IA, étape par étape, en gardant les décisions.
- **Partager mon origine** : la Tunisie, ses paysages, son histoire et son hospitalité.
- **Une identité cohérente** pour les trois vidéos : la marque KHAOULA (bleu nuit, ivoire, or champagne, touches de rouge tunisien ; Playfair Display et Montserrat ; zellige, arches, jasmin).
- **Règle de base** : l'IA propose, je décide et je vérifie tout.

## 2. Le contexte utilisé et sa gestion

Le contexte a été écrit dans des fichiers et transmis d'un outil à l'autre, pour que chaque séance reparte des mêmes règles.

| Fichier ou contexte | Donné à | Rôle |
| --- | --- | --- |
| Exemples de l'enseignant, mon CV, mes préférences de voix | ChatGPT | Direction artistique, positionnement, cahier des charges de la voix |
| Design System KHAOULA v1.0 (texte + prompt maître) | Claude (chat) | Tokens, logo vectorisé, composants, storyboards |
| Énoncé du projet (PDF) | Claude (chat), Claude Code | Vérifier les écarts : durées, angle IA, livrables |
| [`CLAUDE.md`](CLAUDE.md) | Claude Code | Profil, objectif, palette, règles d'animation (pas de texte dans l'animation, 72 bpm, Clawd seulement dans la vidéo 2), méthode de travail |
| [`RESUME-PROJET.md`](RESUME-PROJET.md) | Claude Code | Décisions, idées, points ouverts, calendrier |
| [`JOURNAL.md`](JOURNAL.md) | Claude Code | Une entrée par étape : demande, contexte fourni, résultat, problème, correction, validation |
| [`ANIMATION_GUIDE.md`](ANIMATION_GUIDE.md) | Claude Code | Méthode du kit : storyboard, lectures minutées, planches-contacts |
| [`scripts/`](scripts/) et [`storyboards/`](storyboards/) | Claude Code | Texte de la voix, minutage, zones réservées aux titres |

**Gestion** : rien n'est codé avant ma validation du storyboard ; rien n'est commité avant ma validation du clip ; chaque correction est notée dans le journal. Le code et l'historique sont dans ce dépôt Git.

## 3. Outils et modèles

| Outil / modèle | Rôle |
| --- | --- |
| **ChatGPT** | Direction artistique, planches d'identité, maquettes, Design System texte ; image de la narratrice (4 poses : bouche fermée, mi-ouverte, ouverte, yeux fermés) |
| **Claude (chat)** | Guide graphique (tokens, composants, storyboards), analyse de l'énoncé, fichiers de contexte, première version de `Design-System.html` |
| **Claude Code (Claude Opus)** | Scripts, storyboards, animation par code, synchronisation des voix, montage, journal, versions Git |
| **ClaudeAnimationBase** (p5.js + p5.brush) | Animation peinte au pinceau, image par image ; Clawd, le personnage du kit, joue Claude dans la vidéo 2 |
| **Clipchamp** (Windows 11) | Voix de synthèse, un fichier par clip |
| **HyperFrames** (kit Editing OS) | Montage par le code : clips, voix, titres, sous-titres, musique ; contrôle des contrastes WCAG |
| **Whisper** (whisper.cpp, modèle small, en local) | Vérifier le texte dit par la voix |
| **FFmpeg, Python** | Mesure du volume de la voix (bouche), contrôle des images, mesure du son |
| **GitHub** | Dépôt du projet et historique des versions |

## 4. Principales étapes

1. **23 novembre — Identité** (ChatGPT, puis Claude) : style, palette, logo, motifs, Design System v1.0, guide graphique.
2. **30 novembre — Cadrage** (Claude) : relecture de l'énoncé, 7 minutes au lieu de 8 min 10, angle IA pour la vidéo 1, choix de l'animation par code, 24 i/s, fichiers de contexte.
3. **30 novembre – 1er décembre — Mise en place** (Claude Code) : test de vitesse, palette dans le code ([`src/khaoula.js`](src/khaoula.js)), zellige, narratrice.
4. **Pour chaque vidéo** : script complet → storyboard de chaque clip → construction du clip → planche-contact → corrections → validation → commit.
   - Vidéo 1 : 7 clips (1er décembre). Vidéo 3 : 8 clips (4 décembre). Vidéo 2 : 9 clips (5 décembre).
5. **Voix** : génération dans Clipchamp, puis bouche de la narratrice synchronisée sur le volume réel (24 mesures par seconde, [`scripts/extraire_voix.py`](scripts/extraire_voix.py)).
6. **Montage** : une composition HyperFrames générée par un script Python par vidéo (`scripts/composer_v1.py`, `composer_v2.py`, `composer_v3.py`), vérifiée (`hyperframes check`), puis rendue.
7. **Écoute et corrections finales** : sous-titres recalés, niveau de la musique, images noires.
8. **10 décembre — Documentation** : `Design-System.html` (version 2) et ce README.

## 5. Expérimentations et itérations significatives

- **Le personnage** : avatar réaliste de moi (abandonné, risque de confusion avec une vraie personne) → narratrice peinte par le code (4 versions) → image ChatGPT utilisée telle quelle, animée seulement par la bouche et le clignement. Rendu 10 fois plus rapide.
- **Le style** : écrans vectoriels nets → scènes peintes au pinceau, titres posés au montage.
- **La vitesse** : fonds en aquarelle du kit à environ 5 s par image (14 h pour 7 min) → aplats et lignes fines à 1,6 s par image.
- **La vidéo 3** : un premier script trop culinaire → paysages du nord au sud, histoire, puis la table.
- **Les clips corrigés après la planche-contact** : flamants qui volaient à reculons, dunes rondes comme des vagues, fil d'or invisible, objets trop petits. Trois de ces vraies erreurs sont devenues le clip « itérations » de la vidéo 2.
- **Le rythme** : la vraie voix de l'ouverture de la vidéo 2 était plus lente → clip allongé de 14 à 16 s, gestes de Clawd recalés sur les pauses.
- **Le son** : musique d'abord inaudible (−49 dB), puis trop forte dans la vidéo 2 → réglée et mesurée (environ 22 dB sous la voix).

Le détail de chaque itération est dans `Design-System.html` (section 9) et dans `JOURNAL.md`.

## 6. Difficultés et solutions

| Difficulté | Solution |
| --- | --- |
| Portable sans carte graphique : rendu lent | Pas d'aquarelle, rendu image par image avec deux processus |
| Le rendu en une fois plantait (erreur WebGL) ; 85 images noires gardées par une reprise | Détection automatique des images noires par leur luminosité, puis rendu refait |
| p5.brush peint par-dessus les aplats : objets cachés, taches, ellipses parasites | Objets importants peints avec `paint()`, voiles peints au pinceau |
| Installation sous Windows : scripts npm bloqués, navigateur de rendu manquant, Whisper cherché avec `which` | Scripts autorisés, Chrome Headless Shell installé, version Windows de whisper.cpp, script adapté (`where`) |
| Fichiers de voix numérotés dans l'ordre du montage, cherchés par nom de clip | Fichiers renommés, clips renumérotés dans l'ordre du montage |
| Horaires de Whisper faux par endroits ; sous-titres en avance sur les nombres | Sous-titres calés sur les pauses réelles de la voix |
| 8 erreurs au premier contrôle du montage | Une piste par titre qui en chevauche un autre ; sorties forcées après chaque fondu |
| Titres posés sur Clawd dans le clip des leçons | Titres déplacés sous les arches |

## 7. Principaux apprentissages

- **Le contexte d'abord** : un fichier `CLAUDE.md` clair rend chaque séance cohérente, d'un outil à l'autre.
- **Le storyboard avant le code** : les corrections restent petites.
- **Regarder le rendu** : la planche-contact trouve des erreurs que le code ne montre pas.
- **Un outil par force** : ChatGPT pour l'image, Claude pour la structure et le code, Clipchamp pour la voix, Whisper pour vérifier.
- **L'image suit la voix** : les vraies voix changent le rythme ; il faut recaler l'animation et les sous-titres.
- **Mesurer** : contrastes, durées, décibels ; puis vérifier à l'œil et à l'oreille.
- **Tracer** : le journal rend le processus démontrable, y compris les erreurs.

**Pour une prochaine version** : appliquer aux vidéos 1 et 3 le réglage de musique de la vidéo 2 ; tester une voix plus expressive ; rendre sur une machine avec carte graphique.

## 8. Liens et ressources

- **Dépôt GitHub du projet** : <https://github.com/khawladhkar-stack/khaoula-videos>
- **Fichiers de contexte** : [`CLAUDE.md`](CLAUDE.md), [`RESUME-PROJET.md`](RESUME-PROJET.md), [`JOURNAL.md`](JOURNAL.md), [`ANIMATION_GUIDE.md`](ANIMATION_GUIDE.md), [`scripts/`](scripts/), [`storyboards/`](storyboards/)
- **Design System** : [`Design-System.html`](Design-System.html)
- **Conversations ChatGPT** :
  - Direction artistique (23 nov.) : <https://chatgpt.com/share/6b1aefe3-f2c0-83e9-941d-c8348afe6527>
  - Kit graphique, maquettes et Design System v1.0 (23 nov.) : <https://chatgpt.com/share/6b1af060-e2b4-83e8-a082-cb8145a0a5d5>
- **Conversations Claude** :
  - Claude (chat), guide graphique, énoncé et fichiers de contexte : <https://claude.ai/chat/3af9bae6-cd77-45a8-8a2c-1993f647acde>
  - Claude Code, production des trois vidéos : <https://claude.ai/code/cshk_01DFuPmeuBsqxiSAhYEu3jedQoTbUYbuHDqxh3FoswB7vf>
- **Kit d'animation** : ClaudeAnimationBase, <https://github.com/JohnHeibel/ClaudeAnimationBase> (licence MIT, voir [`LICENSE`](LICENSE))
- **Montage** : HyperFrames, via le kit Editing OS (cours 16)
- **Transcription** : whisper.cpp, <https://github.com/ggml-org/whisper.cpp>
- **Polices** : Playfair Display et Montserrat (Google Fonts, licence SIL OFL)
- **Musique** : « Open Minded » de Kit Wheston, Unminus (téléchargement gratuit ; capture de la licence dans [`docs/licences/`](docs/licences/))
- **Données de la vidéo 1** : rapports d'accident de la SAAQ (Données Québec), rapports publics du Vérificateur général du Québec
