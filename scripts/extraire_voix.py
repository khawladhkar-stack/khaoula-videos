"""extraire_voix.py : calcule le volume de chaque fichier de voix, 24 fois par seconde.

But    : faire suivre la bouche de la narratrice à la vraie voix (boucheVoix() dans src/personnage.js).
Usage  : python scripts/extraire_voix.py [v1|v3]   (défaut v1 ; depuis la racine du dépôt ; ffmpeg doit être installé)
Entrée : assets/voix/v1-*.m4a ou assets/voix/v3-*.m4a (ou .wav, .mp3)
Sortie : src/voix-v1.js ou src/voix-v3.js. Chaque fichier ajoute ses voix au même objet VOIX :
         VOIX['v3-01'] = { duree, volumes: [0..1, ...] }
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np

FPS, TAUX = 24, 48000
VIDEO = sys.argv[1] if len(sys.argv) > 1 else 'v1'
blocs = {}
for chemin in sorted(glob.glob(f'assets/voix/{VIDEO}-*.*')):
    nom = os.path.splitext(os.path.basename(chemin))[0]
    brut = subprocess.run(['ffmpeg', '-v', 'error', '-i', chemin, '-ac', '1', '-ar', str(TAUX), '-f', 'f32le', '-'],
                          capture_output=True, check=True).stdout
    son = np.frombuffer(brut, dtype=np.float32)
    pas = TAUX // FPS
    n = int(np.ceil(len(son) / pas))
    son = np.pad(son, (0, n * pas - len(son)))
    rms = np.sqrt((son.reshape(n, pas) ** 2).mean(axis=1))
    db = 20 * np.log10(rms + 1e-9)
    # -45 dB ou moins = bouche fermée ; le 95e centile = bouche grande ouverte
    haut = np.percentile(db, 95)
    vol = np.clip((db + 45) / (haut + 45), 0, 1)
    blocs[nom] = {'duree': round(len(son) / TAUX, 3), 'volumes': [round(float(v), 2) for v in vol]}
    print(f'{nom} : {blocs[nom]["duree"]:.2f} s, {n} images')

sortie = f'src/voix-{VIDEO}.js'
with open(sortie, 'w', encoding='utf-8') as f:
    f.write(f'// voix-{VIDEO}.js : FICHIER GÉNÉRÉ par scripts/extraire_voix.py, ne pas modifier à la main.\n')
    f.write('// Volume de la voix de chaque clip, 24 valeurs par seconde (0 = silence, 1 = fort).\n')
    f.write('var VOIX = Object.assign(typeof VOIX !== "undefined" ? VOIX : {}, '
            + json.dumps(blocs, separators=(',', ':')) + ');\n')
print(f'écrit {sortie}')
