"""composer_v1.py : construit la composition HyperFrames de la vidéo 1 (montage final par le code).

But    : réunir les 7 clips, les 7 voix, les titres du script et les sous-titres dans une seule page HTML
         que HyperFrames transforme en vidéo (méthode recommandée au cours 16 : HyperFrames + Whisper local).
Usage  : python scripts/composer_v1.py          (depuis la racine du dépôt, après le rendu des clips dans out/)
         puis, dans Documents\\editing-os\\video-projects\\khaoula-v1 :  npx hyperframes render --fps 24
Entrées: out/v1-0X-<nom>.mp4 (image seule), assets/voix/v1-0X.m4a,
         transcriptions Whisper : <projet>/voix/v1-0X.json (scripts/transcribe-whisper.mjs du kit Editing OS),
         texte exact de la voix : scripts/v1-script.md (section « Le texte de la voix »)
Sortie : Documents\\editing-os\\video-projects\\khaoula-v1\\index.html (+ copies des clips, voix, polices, GSAP)
"""
import html
import json
import re
import shutil
import subprocess
import unicodedata
from pathlib import Path

DEPOT = Path(__file__).resolve().parent.parent
PROJET = Path.home() / 'Documents' / 'editing-os' / 'video-projects' / 'khaoula-v1'
KIT = PROJET.parent.parent
FPS = 24
KH = {'bleuNuit': '#0B2D5B', 'ivoire': '#F8F4E9', 'or': '#C9A46D', 'rouge': '#D62828', 'encre': '#071D3B'}

# (clip, début de la voix dans le clip) : mêmes valeurs que parleVoix() dans chaque scène
CLIPS = [('v1-01-ouverture', 6.5), ('v1-02-projet-phare', .6), ('v1-03-contexte', 0), ('v1-04-donnees', 1.35),
         ('v1-05-parcours', .6), ('v1-06-atouts', .8), ('v1-07-conclusion', 1.8)]

# Titres : (n° du clip, début, fin dans le clip, texte, zone, style). Source : tableau de scripts/v1-script.md
# et zones réservées des storyboards (v1-04 et v1-06).
TITRES = [
    (1, 2.0, 3.5, 'KHAOULA', 'centre', 'logo'),
    (1, 9.0, 12.6, 'Khaoula Dhkar|Auditrice TI · CISA · IA', 'tiers-gauche', 'nom'),
    (2, 1.5, 4.0, 'Projet phare|Fiches de constat d\'audit', 'tiers-droit', 'titre'),
    (2, 11.0, 13.5, 'Une fiche par constat, au même format', 'haut', 'texte'),
    (2, 16.0, 17.6, '3 constats sur 3 retrouvés', 'tiers-gauche', 'chiffre'),
    (3, 1.5, 17.6, 'Sans contexte', 'haut-gauche', 'etiquette'),
    (3, 1.5, 17.6, 'Avec contexte', 'haut-droit', 'etiquette'),
    (3, 13.6, 15.0, '4 constats · corrigé manuel : 2 · 2 constats', 'sous-arches', 'texte'),
    (3, 15.0, 17.6, 'Un seul essai par niveau : des tendances, pas une preuve', 'note', 'note'),
    (3, 16.0, 17.6, 'Le contexte fait la différence', 'centre', 'titre'),
    (4, 1.5, 4.5, '886 795 accidents · 2016-2022', 'haut', 'chiffre'),
    (4, 8.0, 10.5, '9 scripts Python reproductibles', 'bas-titre', 'texte'),
    (4, 14.5, 17.0, 'Quand et où les accidents|sont-ils les plus graves ?', 'tiers-gauche', 'titre'),
    (5, 4.5, 8.0, '9 ans d\'audit interne · secteur public · Tunisie', 'haut', 'texte'),
    (5, 9.6, 11.4, 'Certifiée CISA', 'centre-bas', 'chiffre'),
    (5, 13.6, 15.4, 'Québec · AEC en intelligence artificielle', 'haut', 'texte'),
    (5, 17.0, 18.6, 'Objectif : audit + IA', 'centre', 'titre'),
    (6, 2.5, 5.0, 'Le langage de l\'audit et celui des données', 'haut', 'texte'),
    (6, 12.8, 14.6, 'Encadrer · Vérifier · Documenter', 'centre', 'titre'),
    (7, 3.5, 8.5, 'Khaoula Dhkar|Audit TI + IA|linkedin.com/in/khaoula-dhkar-6aa847391', 'tiers-gauche', 'nom'),
    (7, 11.0, 12.4, 'KHAOULA', 'centre', 'logo'),
    (7, 12.4, 14.0, 'Merci', 'centre', 'logo-merci'),
]


def duree(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)],
                                capture_output=True, text=True, check=True).stdout)


def norm(m):
    m = unicodedata.normalize('NFD', m.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in m if unicodedata.category(c) != 'Mn'))


def textes_voix():
    """Le texte exact de chaque voix, pris dans le script (sections 1 à 7, dans l'ordre du montage)."""
    s = (DEPOT / 'scripts' / 'v1-script.md').read_text(encoding='utf-8')
    partie = s.split('## Le texte de la voix')[1].split('\n## ')[0]
    return [l[2:].strip() for l in partie.splitlines() if l.startswith('> ')]


def phrases(mots):
    """Découpe une liste de mots en lignes de sous-titres : coupe à la ponctuation, 9 mots au plus."""
    lignes, cur = [], []
    for i, m in enumerate(mots):
        cur.append(i)
        petit = len(m) <= 3 and len(cur) < 12           # ne pas finir une ligne sur « le », « par », « de »…
        fin = re.search(r'[.!?;:…]$', m) or (re.search(r',$', m) and len(cur) >= 4) or (len(cur) >= 9 and not petit)
        if fin:
            lignes.append(cur); cur = []
    if cur:
        lignes.append(cur)
    return lignes


def paroles(voix):
    """Intervalles où la voix parle (entre les pauses d'au moins 0,25 s sous -35 dB), mesurés par ffmpeg."""
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(voix), '-af', 'silencedetect=n=-35dB:d=0.25', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    debuts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]
    fins = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
    d = duree(voix)
    bords = sorted([0.0] + fins + debuts + [d])
    morceaux = [(bords[k], bords[k + 1]) for k in range(0, len(bords) - 1, 2)]
    return [(a, b) for a, b in morceaux if b - a > .08]


def sous_titres(n, texte, debut_voix):
    """Donne l'heure de chaque ligne de sous-titre.

    Première version : horaires des mots donnés par Whisper (modèle small). Abandonnée : sur cette voix, Whisper
    étale certains mots sur plusieurs secondes (« projet » de 1,7 à 4,6 s). Méthode retenue : le texte du script
    est réparti sur le temps de parole réel (pauses mesurées dans le son), au prorata du nombre de lettres ;
    Whisper sert de contrôle (le contenu de chaque voix correspond au script).
    """
    voix = DEPOT / 'assets' / 'voix' / f'v1-0{n}.m4a'
    P = paroles(voix)
    S = sum(b - a for a, b in P)

    def heure(f):                                # fraction du temps de parole → heure dans le fichier
        reste = f * S
        for a, b in P:
            if reste <= b - a:
                return a + reste
            reste -= b - a
        return P[-1][1]

    mots = texte.split()
    # un chiffre se dit en plusieurs syllabes (« 886 » = « huit cent quatre-vingt-six ») : environ 3 lettres par chiffre
    poids = [len(m) + 1 + 2 * sum(ch.isdigit() for ch in m) for m in mots]
    C, acc, temps = sum(poids), 0, []
    for p in poids:
        temps.append((heure(acc / C), heure((acc + p) / C))); acc += p
    # chaque fin de ligne qui tombe près d'une pause s'y cale
    pauses = [b for (_, b) in P[:-1]]
    reprises = [a for (a, _) in P[1:]]          # moments où la voix reprend après une pause
    # Une ligne qui finit sur une ponctuation finit à une vraie pause (cherchée jusqu'à 1,5 s autour de l'estimation),
    # et la ligne suivante commence quand la voix reprend : les sous-titres ne prennent jamais d'avance sur la voix.
    out, derniere, suite = [], -1, None
    for ligne in phrases(mots):
        deb = suite if suite is not None else temps[ligne[0]][0]
        suite = None
        fin = temps[ligne[-1]][1]
        libres = [k for k in range(derniere + 1, len(pauses)) if pauses[k] > deb]
        rayon = 1.5 if re.search(r'[.!?;:…,]$', mots[ligne[-1]]) else .5
        k = min(libres, key=lambda k: abs(pauses[k] - fin), default=None)
        if k is not None and abs(pauses[k] - fin) < rayon:
            fin, derniere, suite = pauses[k], k, reprises[k]
        out.append({'debut': round(debut_voix + deb, 3), 'fin': round(debut_voix + fin + .2, 3),
                    'texte': ' '.join(mots[i] for i in ligne)})
    for x in out:                               # au moins 0,8 s par ligne, le temps de la lire
        x['fin'] = max(x['fin'], x['debut'] + .8)
    for x, y in zip(out, out[1:]):              # jamais deux lignes à l'écran en même temps
        if y['debut'] < x['fin'] + .04:
            y['debut'] = round(x['fin'] + .04, 3); y['fin'] = max(y['fin'], y['debut'] + .5)
    return out


# Musique : « Open Minded », Kit Wheston (Unminus, licence Unminus). Fichier gardé dans le projet HyperFrames, pas dans ce dépôt.
MUSIQUE = PROJET / 'musique' / 'open-minded-kit-wheston.mp3'


def construire_musique(voix_debuts, total):
    """Fond musical : coupé à la durée de la vidéo, fondus (2,5 s au début, 4 s à la fin), et baisse automatique
    quand la narratrice parle (compression déclenchée par la voix, « ducking »)."""
    args = ['ffmpeg', '-y', '-v', 'error', '-i', str(MUSIQUE)]
    filtres = []
    for k, (v, t) in enumerate(voix_debuts, 1):
        args += ['-i', str(v)]
        ms = int(t * 1000)
        filtres.append(f'[{k}:a]adelay={ms}|{ms}[v{k}]')
    n = len(voix_debuts)
    filtres.append(''.join(f'[v{k}]' for k in range(1, n + 1)) + f'amix=inputs={n}:normalize=0,apad[cle]')
    filtres.append(f'[0:a]atrim=0:{total:.3f},asetpts=PTS-STARTPTS,volume=0.9,'
                   f'afade=t=in:st=0:d=2.5,afade=t=out:st={total - 4:.3f}:d=4[m]')
    filtres.append('[m][cle]sidechaincompress=threshold=0.05:ratio=3:attack=80:release=700:makeup=1[out]')
    args += ['-filter_complex', ';'.join(filtres), '-map', '[out]', '-t', f'{total:.3f}', '-c:a', 'aac', '-b:a', '192k',
             str(PROJET / 'musique' / 'fond.m4a')]
    subprocess.run(args, check=True)


def main():
    for d in ['clips', 'voix', 'polices', 'vendor']:
        (PROJET / d).mkdir(parents=True, exist_ok=True)
    nm = KIT / 'node_modules'
    shutil.copy(nm / 'gsap' / 'dist' / 'gsap.min.js', PROJET / 'vendor' / 'gsap.min.js')
    for fam, poids in [('playfair-display', [400, 500, 600]), ('montserrat', [400, 500, 600])]:
        for p in poids:
            shutil.copy(nm / '@fontsource' / fam / 'files' / f'{fam}-latin-{p}-normal.woff2', PROJET / 'polices')

    debut, videos, audios, debuts, voix_debuts = 0.0, [], [], {}, []
    textes = textes_voix()
    subs = []
    for i, (clip, dec) in enumerate(CLIPS, 1):
        src, voix = DEPOT / 'out' / f'{clip}.mp4', DEPOT / 'assets' / 'voix' / f'v1-0{i}.m4a'
        shutil.copy(src, PROJET / 'clips' / src.name)
        shutil.copy(voix, PROJET / 'voix' / voix.name)
        d, dv = duree(src), duree(voix)
        debuts[i] = debut
        videos.append(f'<video id="clip{i}" class="clip" src="clips/{src.name}" data-start="{debut:.3f}" data-duration="{d:.3f}" '
                      f'data-track-index="0" muted playsinline></video>')
        audios.append(f'<audio id="voix{i}" src="voix/{voix.name}" data-start="{debut + dec:.3f}" data-duration="{dv:.3f}" '
                      f'data-track-index="10" data-volume="1"></audio>')
        subs += sous_titres(i, textes[i - 1], debut + dec)
        voix_debuts.append((voix, debut + dec))
        debut += d
    total = debut
    if MUSIQUE.exists():
        construire_musique(voix_debuts, total)
        audios.append(f'<audio id="musique" src="musique/fond.m4a" data-start="0" data-duration="{total:.3f}" data-track-index="11"></audio>')

    # une piste par titre qui se chevauche avec un autre (HyperFrames refuse deux éléments en même temps sur une piste)
    pistes, fin_piste = [], []
    for (n, t0, t1, *_r) in TITRES:
        a, b = debuts[n] + t0, debuts[n] + t1
        p = next((p for p, f in enumerate(fin_piste) if f <= a), None)
        if p is None:
            p = len(fin_piste); fin_piste.append(0)
        fin_piste[p] = b; pistes.append(20 + p)
    titres = []
    for k, (n, t0, t1, txt, zone, style) in enumerate(TITRES):
        lignes = ''.join(f'<span class="l{j}">{html.escape(l)}</span>' for j, l in enumerate(txt.split('|')))
        titres.append(f'<div id="titre{k}" class="clip titre z-{zone}" data-start="{debuts[n] + t0:.3f}" data-duration="{t1 - t0:.3f}" '
                      f'data-track-index="{pistes[k]}"><div class="boite s-{style}">{lignes}</div></div>')
    stitres = [f'<div id="st{k}" class="clip st" data-start="{s["debut"]:.3f}" data-duration="{max(.3, s["fin"] - s["debut"]):.3f}" '
               f'data-track-index="30"><span>{html.escape(s["texte"])}</span></div>' for k, s in enumerate(subs)]

    # animations : chaque titre monte doucement (0,6 s) et s'efface (0,5 s) ; aucun effet de moins de 0,3 s
    anims = []
    for k, (n, t0, t1, *_r) in enumerate(TITRES):
        a, b = debuts[n] + t0, debuts[n] + t1
        anims.append(f'tl.fromTo("#titre{k} .boite", {{opacity: 0, y: 18}}, {{opacity: 1, y: 0, duration: .6, ease: "power2.out"}}, {a:.3f});')
        if k == len(TITRES) - 1:                 # « Merci » reste à l'écran jusqu'à la dernière image
            continue
        sortie = max(a + .7, b - .6)
        anims.append(f'tl.to("#titre{k} .boite", {{opacity: 0, duration: .5, ease: "power1.in"}}, {sortie:.3f});')
        anims.append(f'tl.set("#titre{k} .boite", {{opacity: 0}}, {sortie + .5:.3f});')

    page = f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1920, height=1080" />
<!-- FICHIER GÉNÉRÉ par khaoula-videos/scripts/composer_v1.py : ne pas modifier à la main. -->
<script src="vendor/gsap.min.js"></script>
<style>
@font-face {{ font-family: "Playfair Display"; font-weight: 400; src: url("polices/playfair-display-latin-400-normal.woff2") format("woff2"); }}
@font-face {{ font-family: "Playfair Display"; font-weight: 500; src: url("polices/playfair-display-latin-500-normal.woff2") format("woff2"); }}
@font-face {{ font-family: "Playfair Display"; font-weight: 600; src: url("polices/playfair-display-latin-600-normal.woff2") format("woff2"); }}
@font-face {{ font-family: "Montserrat"; font-weight: 400; src: url("polices/montserrat-latin-400-normal.woff2") format("woff2"); }}
@font-face {{ font-family: "Montserrat"; font-weight: 500; src: url("polices/montserrat-latin-500-normal.woff2") format("woff2"); }}
@font-face {{ font-family: "Montserrat"; font-weight: 600; src: url("polices/montserrat-latin-600-normal.woff2") format("woff2"); }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1920px; height: 1080px; overflow: hidden; background: {KH['bleuNuit']}; }}
body {{ font-family: "Montserrat", sans-serif; }}
#root {{ position: relative; width: 100%; height: 100%; overflow: hidden; }}
video {{ position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }}
/* zones des titres : au moins 96 px des bords gauche et droit, 54 px du haut et du bas (CLAUDE.md) */
.titre {{ position: absolute; display: flex; pointer-events: none; }}
.z-centre {{ inset: 0; align-items: center; justify-content: center; }}
.z-centre-bas {{ left: 0; right: 0; top: 640px; justify-content: center; }}
.z-haut {{ left: 0; right: 0; top: 70px; justify-content: center; }}
.z-haut-gauche {{ left: 300px; top: 70px; }}
.z-haut-droit {{ right: 300px; top: 70px; }}
.z-tiers-gauche {{ left: 120px; top: 0; bottom: 0; align-items: center; }}
.z-tiers-droit {{ right: 120px; top: 0; bottom: 0; align-items: center; }}
.z-sous-arches {{ left: 0; right: 0; top: 760px; justify-content: center; }}
.z-bas-titre {{ left: 0; right: 0; top: 700px; justify-content: center; }}
.z-note {{ left: 0; right: 0; top: 860px; justify-content: center; }}
.boite {{ display: flex; flex-direction: column; gap: 10px; padding: 18px 30px; border-radius: 6px; max-width: 900px; }}
.boite span {{ display: block; }}
.s-logo, .s-logo-merci {{ font-family: "Playfair Display", serif; font-weight: 500; font-size: 120px; letter-spacing: .14em; color: {KH['ivoire']}; text-shadow: 0 2px 24px rgba(7,29,59,.55); }}
.s-logo-merci {{ letter-spacing: .04em; color: {KH['or']}; }}
.s-nom, .s-titre {{ background: rgba(11,45,91,.88); border-left: 4px solid {KH['or']}; }}
.s-nom .l0, .s-titre .l0 {{ font-family: "Playfair Display", serif; font-weight: 500; font-size: 58px; color: {KH['ivoire']}; line-height: 1.1; }}
.s-nom .l2 {{ font-family: "Montserrat", sans-serif; font-weight: 400; font-size: 24px; color: {KH['ivoire']}; }}
.s-nom .l1, .s-titre .l1 {{ font-family: "Montserrat", sans-serif; font-weight: 500; font-size: 30px; color: {KH['or']}; letter-spacing: .04em; }}
.s-titre .l1 {{ font-family: "Playfair Display", serif; font-size: 58px; color: {KH['ivoire']}; letter-spacing: 0; line-height: 1.1; }}
.s-texte, .s-etiquette, .s-chiffre, .s-note {{ background: rgba(11,45,91,.85); color: {KH['ivoire']}; font-weight: 500; }}
.s-texte {{ font-size: 36px; }}
.s-etiquette {{ font-family: "Playfair Display", serif; font-size: 40px; border-bottom: 3px solid {KH['or']}; }}
.s-chiffre {{ font-family: "Playfair Display", serif; font-size: 56px; color: {KH['ivoire']}; border-bottom: 3px solid {KH['or']}; }}
.s-note {{ font-size: 24px; font-weight: 400; opacity: .95; }}
/* sous-titres : bas de l'image, dans la zone sûre, une ligne à la fois */
.st {{ position: absolute; left: 0; right: 0; bottom: 70px; display: flex; justify-content: center; pointer-events: none; }}
.st span {{ display: block; max-width: 1240px; text-align: center; font-size: 34px; font-weight: 500; line-height: 1.3;
  color: {KH['ivoire']}; background: rgba(7,29,59,.78); padding: 8px 22px; border-radius: 4px; }}
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{total:.3f}" data-width="1920" data-height="1080">
{chr(10).join(videos)}
{chr(10).join(audios)}
{chr(10).join(titres)}
{chr(10).join(stitres)}
</div>
<script>
window.__timelines = window.__timelines || {{}};
const tl = gsap.timeline({{ paused: true }});
{chr(10).join(anims)}
window.__timelines["main"] = tl;
</script>
</body>
</html>
'''
    (PROJET / 'index.html').write_text(page, encoding='utf-8')
    (PROJET / 'sous-titres.json').write_text(json.dumps(subs, ensure_ascii=False, indent=1), encoding='utf-8')
    for f in ['hyperframes.json', 'meta.json', 'package.json']:
        vierge = PROJET.parent / 'essai-vierge' / f
        if vierge.exists() and not (PROJET / f).exists():
            shutil.copy(vierge, PROJET / f)
    print(f'écrit {PROJET / "index.html"} : {total:.1f} s, {len(TITRES)} titres, {len(subs)} lignes de sous-titres')


if __name__ == '__main__':
    main()
