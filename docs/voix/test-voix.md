# Test des voix synthétiques — Vidéo 1

> But : choisir la voix de la narratrice pour les trois vidéos, et **garder la comparaison** comme itération à montrer dans la vidéo 2 et dans le README.
> Rappel du choix (`RESUME-PROJET.md`) : voix synthétique, **féminine**, ton professionnel et naturel, **légère touche tunisienne**, environ **140 mots par minute**.

## 1. Le texte de test (environ 30 secondes)

Il réunit les pièges du script : un mot tunisien, des sigles, de grands chiffres, des dates, des mots techniques et une phrase d'émotion. Fais lire **exactement ce texte** à chaque voix.

> Aslema ! Je vous présente Khaoula : auditrice TI certifiée CISA, qui allie audit et intelligence artificielle.
> Deuxième exemple : 886 795 rapports d'accident de la SAAQ, de 2016 à 2022.
> Sans contexte, l'IA a attribué au rapport une cause qu'il ne donne pas.
> Merci de votre attention… et au plaisir d'échanger !

**Prononciations à surveiller**

| Mot | Prononciation voulue | Si la voix se trompe, essaie d'écrire… |
| --- | --- | --- |
| Aslema | *as-lé-ma* | « Asléma » |
| Khaoula | *kha-ou-la* (le « kh » doux, comme une jota espagnole légère) | « Khaoula », sinon « Raoula » |
| CISA | à toi de choisir : *ci-sa* ou *cé-i-èsse-a* | « Cissa » ou « C. I. S. A. » |
| TI | *té-i* | « T. I. » |
| SAAQ | *èsse-a-a-ku* | « S. A. A. Q. » |
| 886 795 | *huit cent quatre-vingt-six mille sept cent quatre-vingt-quinze* | écrire le nombre en lettres |
| IA | *i-a* | « I. A. » |

## 2. Les outils à comparer (2 ou 3)

| Outil | Pourquoi le tester | Points à vérifier |
| --- | --- | --- |
| **ElevenLabs** | Voix très naturelles ; beaucoup de voix françaises ; outil de **création de voix à partir d'une description** (tu peux décrire « femme, 30 ans, française avec une légère touche nord-africaine, ton professionnel et chaleureux »). | Forfait gratuit limité ; conditions d'utilisation de la voix selon le forfait ; offre étudiante éventuelle. |
| **Microsoft (voix neuronales)** — par exemple dans **Clipchamp** (inclus dans Windows 11) ou Azure | Gratuit ou presque avec Clipchamp ; voix françaises de France **et du Québec** ; pratique si tu montes aussi dans Clipchamp. | Choix d'accents limité ; pas de touche tunisienne ; conditions d'utilisation. |
| **Un troisième outil au choix** (par exemple la voix intégrée à ton logiciel de montage, ou un outil proposé par ChatGPT) | Pour avoir une comparaison à trois. | Mêmes points. |

Vérifie toi-même les prix, les offres étudiantes et les conditions d'utilisation sur le site de chaque outil au moment du test : ils changent souvent.

**Une question de positionnement à trancher pendant le test** : ton public est à Québec. Une voix avec un accent **français de France** fait professionnel et neutre ; une voix **québécoise** est proche du public ; une **touche tunisienne** rappelle ton identité. Écoute les trois et note ce que chacune dit de toi.

## 3. La grille de comparaison

Note chaque critère de 1 (faible) à 5 (excellent). Garde les fichiers audio du test dans `docs/voix/essais/` (par exemple `elevenlabs-voix1.mp3`).

| Critère | Voix A : ___ | Voix B : ___ | Voix C : ___ |
| --- | --- | --- | --- |
| Naturel (on oublie que c'est une machine) | | | |
| Ton professionnel et chaleureux | | | |
| Accent (correspond à l'image voulue) | | | |
| Prononciation des pièges (Aslema, Khaoula, CISA, SAAQ, chiffres) | | | |
| Rythme (environ 140 mots/min, pauses naturelles) | | | |
| Facilité d'utilisation | | | |
| Coût et conditions d'utilisation | | | |
| **Total /35** | | | |
| Mon impression en une phrase | | | |

## 4. Une fois la voix choisie : comment exporter

Pour que je puisse synchroniser la bouche de la narratrice, exporte **un fichier par clip**, avec le texte de `scripts/v1-script.md` :

| Fichier | Texte | Durée visée |
| --- | --- | --- |
| `assets/voix/v1-01.wav` | Ouverture | environ 7 s |
| `assets/voix/v1-02.wav` | Projet phare | environ 17 s |
| `assets/voix/v1-03.wav` | Sans / avec contexte | environ 17 s |
| `assets/voix/v1-06.wav` | Les données | environ 18 s |
| `assets/voix/v1-04.wav` | Parcours | environ 17 s |
| `assets/voix/v1-07.wav` | Ce que j'apporte | environ 13 s |
| `assets/voix/v1-05.wav` | Conclusion | environ 8 s |

- Format : **WAV** (ou MP3 si l'outil ne propose rien d'autre), 44,1 ou 48 kHz.
- Pas de musique ni de blanc au début : la phrase commence tout de suite.
- Si un fichier est plus long que la durée visée, dis-le-moi : j'ajusterai le moment où la narratrice parle dans le clip, ou on raccourcira la phrase.

Ensuite, je calcule le volume de la voix image par image (24 fois par seconde) et la bouche de la narratrice suivra ta vraie voix.

## 5. Pour la vidéo 2 et le README

Note pendant le test :
- les voix écoutées et celle que tu as écartée, avec la raison ;
- les mots mal prononcés et la façon dont tu les as corrigés ;
- une capture d'écran de l'outil retenu.
