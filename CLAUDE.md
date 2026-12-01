# CLAUDE.md — Projet vidéos KHAOULA

Lis ce fichier au début de chaque séance, puis `ANIMATION_GUIDE.md`. Le guide explique **comment** animer ; ce fichier dit **quoi** animer et **dans quel style**. Si les deux se contredisent, ce fichier l'emporte.

Réponds-moi toujours en français, avec des mots simples : je débute en programmation. Quand je dois taper une commande, donne-la complète, pour PowerShell sous Windows.

## Le projet

- Projet de fin de session du cours LLM (AEC en intelligence artificielle, Collège O'Sullivan), à remettre sur Moodle fin décembre 2026.
- Trois vidéos de 7 minutes au total, qui partagent la même identité visuelle, KHAOULA. Répartition proposée : vidéo 1 en 2 min 15, vidéo 2 en 2 min 45, vidéo 3 en 2 min.
- L'évaluation porte autant sur **le processus** (contexte fourni aux IA, itérations, difficultés, justification des choix) que sur le résultat.
- Ce dépôt sert à produire des **clips animés courts** (10 à 20 secondes). Je les assemble ensuite au montage avec une voix synthétique, la musique, les titres et les sous-titres.

## Qui je suis

- Khaoula, auditrice TI certifiée CISA, 9 ans d'expérience en audit interne (audit TI et contrôle interne), principalement dans le secteur public en Tunisie.
- Je vis à Québec et je suis une AEC en intelligence artificielle (2026–2027).
- **Objectif** : décrocher un emploi qui réunit audit et IA.
- **Public** : recruteurs et gestionnaires en audit, risques TI et IA à Québec ; l'enseignant et les étudiants du cours.

## Les trois vidéos

1. **Présentation et valorisation professionnelle.** Angle : l'audit TI renforcé par l'IA. Projet phare à montrer : produire des fiches de constat à partir de rapports d'audit publics (Vérificateur général du Québec). Chaîne : rapport PDF → conversion en Markdown avec une bibliothèque GitHub → scripts Python écrits avec l'IA → fiches de constat structurées. Données publiques seulement.
2. **Processus de création.** Comment j'ai conçu les trois vidéos : contexte donné aux IA, Design System, génération, animation par code, voix, montage, itérations.
3. **Sujet libre : la Tunisie, culture et tradition culinaire.** Couscous, harissa, cuisine de rue, fêtes et douceurs, hospitalité.

## Identité visuelle KHAOULA

Professionnelle, académique, moderne et culturelle ; patrimoine tunisien et élégance méditerranéenne. Élégante, structurée, authentique, jamais chargée.

### Palette (n'en sors pas)

| Nom | Hex | Part | Usage |
| --- | --- | --- | --- |
| Bleu nuit | `#0B2D5B` | 55 % | fonds principaux, nuit, masses sombres |
| Ivoire | `#F8F4E9` | 30 % | papier, fonds clairs, lumière |
| Or champagne | `#C9A46D` | 12 % | accents, filets, ornements, lumière (`glow()`) |
| Rouge tunisien | `#D62828` | 3 % | petites touches seulement : un point, un piment, le cœur d'une étoile |

- Crée `src/khaoula.js` (chargé juste après `src/core.js` dans `studio.html`) avec une constante `KH` qui contient ces quatre couleurs, plus `encre: '#071D3B'` (bleu nuit foncé pour les contours, jamais de noir pur).
- Dans ce fichier, mets `PAL.paper = KH.ivoire` et `PAL.ink = KH.encre`.
- Les nuances (ombres, reflets) s'obtiennent seulement avec `mixCol()` entre ces couleurs.
- Le rouge ne domine jamais une image.

### Motifs à peindre au pinceau

- **Zellige** : étoile à 8 branches et croix, en lignes fines or sur bleu nuit, ou bleu nuit sur ivoire.
- **Arches et portes tunisiennes** cloutées, à la manière de Sidi Bou Saïd.
- **Jasmin** : petite fleur blanche à cinq pétales.
- **Arabesques et ornements dorés**, frise textile en losanges (mergoum), céramique de Nabeul.
- Les motifs restent fins, discrets, et ne passent jamais derrière une action importante. Deux types de motif par plan au plus.
- Mets les dessinateurs de motifs dans `src/khaoula.js` (`zellige()`, `arche()`, `jasmin()`…) pour les réutiliser dans les trois vidéos.

### Personnages

- **Vidéo 2 seulement** : Clawd joue Claude, mon assistant IA. Il garde ses couleurs : c'est une exception assumée.
- **Vidéos 1 et 3** : pas de Clawd. Le personnage est une **narratrice tunisienne voilée, fictive, dessinée par ChatGPT et utilisée telle quelle** (choix du 1er déc.) : ne la redessine pas et ne modifie pas ses images. Images dans `assets/narratrice/` et `src/assets-narratrice.js` ; référence `docs/references/narratrice-chatgpt-v1.webp`. Elle parle par animation de remplacement : `narratriceImage()` dans `src/personnage.js` affiche la bouche (fermée, mi-ouverte, ouverte) selon le volume de la voix. C'est une exception assumée à la règle « tout peindre au pinceau » du guide. La version peinte (`narratrice()`) reste dans le fichier comme itération abandonnée.
- Aucune représentation réaliste d'une personne réelle (ni avatar, ni photo d'une vraie personne), aucun logo ni mascotte d'une autre marque.

### Texte

Garde la règle « pas de texte » du guide. Les titres, chiffres et sous-titres sont ajoutés au montage en Playfair Display et Montserrat. Le storyboard indique où un titre sera posé : garde cette zone calme (pas d'action importante, pas de motif dense).

### Mouvement

- Rythme calme et académique : `bpm: 72` dans `src/config.js`, sauf si une musique impose un autre tempo.
- Transitions douces : fondu depuis le bleu nuit ou l'ivoire, iris en forme d'arche (`irisShape()`), `brushWipe()` lent.
- Interdits : flashs, secousses, zooms brusques, rebonds exagérés, effets de moins de 0,3 seconde.
- Laisse les éléments importants à au moins 96 px des bords gauche et droit et à 54 px du haut et du bas.

## Format technique

- 1920 × 1080 (valeur du kit), 24 images par seconde (valeur du kit). Mon projet de montage est réglé sur 24 i/s.
- Un clip par fichier de scène : `src/scenes/v1-01-ouverture.js`. Dans `studio.html`, ne charge que la scène en cours.
- Storyboard de chaque clip dans `storyboards/v1-01-ouverture.md`, vidéo finale dans `out/v1-01-ouverture.mp4`.
- Mon ordinateur est un portable Windows probablement sans carte graphique dédiée. À la première séance, mesure le temps de rendu d'une image. Au-delà de 2 secondes par image, évite les remplissages aquarelle (`fill`) dans les fonds et préfère `wash` et `hatch`. Pour les longs rendus, utilise `--frames --workers=2`, qui peut reprendre après une interruption.
- Ne modifie pas `ANIMATION_GUIDE.md`, `render.mjs` ni `src/clawd.js` sans me le demander.

## Méthode de travail

1. **Lis** ce fichier, `ANIMATION_GUIDE.md` et le brief ou le storyboard que je te donne.
2. **Storyboard d'abord.** Écris `storyboards/<clip>.md` (logline, palette, motifs, plans minutés, transitions, zone réservée au titre), puis attends ma validation.
3. **Construis** plan par plan, vérifie avec des planches-contacts, et donne-moi le chemin des images à regarder.
4. **Explique tes choix** en 2 ou 3 phrases à chaque étape : je dois pouvoir les justifier devant la classe.
5. **Rends** le clip dans `out/`.
6. **Note la séance** dans `JOURNAL.md` : date, demande, contexte fourni, résultat, problème rencontré, correction apportée.
7. **Après ma validation**, fais un commit Git avec un message clair en français. Ne fais `git push` que si je le demande.
