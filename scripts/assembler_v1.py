"""assembler_v1.py : assemble les 7 clips de la vidéo 1 et place chaque voix au bon moment.

But    : produire une version complète de contrôle (image + voix), avant le montage final (musique, titres, sous-titres).
Usage  : python scripts/assembler_v1.py      (depuis la racine du dépôt, après le rendu des clips dans out/)
Entrées: out/v1-0X-<nom>.mp4 (image seule), assets/voix/v1-0X.m4a
Sortie : out/video1-complete.mp4
"""
import subprocess

# (clip, début de la voix dans le clip en secondes) : mêmes valeurs que parleVoix() dans chaque scène
CLIPS = [("v1-01-ouverture", 6.5), ("v1-02-projet-phare", .6), ("v1-03-contexte", 0), ("v1-04-donnees", 1.35),
         ("v1-05-parcours", .6), ("v1-06-atouts", .8), ("v1-07-conclusion", 1.8)]

with open("out/liste_v1.txt", "w") as f:
    f.write("".join(f"file '{c}.mp4'\n" for c, _ in CLIPS))
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", "out/liste_v1.txt", "-c", "copy",
                "out/v1-image.mp4"], check=True)
debut, args, filtres = 0.0, ["ffmpeg", "-y", "-v", "error", "-i", "out/v1-image.mp4"], []
for i, (clip, decalage) in enumerate(CLIPS, 1):
    duree = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                  f"out/{clip}.mp4"], capture_output=True, text=True).stdout)
    ms = int((debut + decalage) * 1000)
    args += ["-i", f"assets/voix/v1-0{i}.m4a"]
    filtres.append(f"[{i}:a]adelay={ms}|{ms}[a{i}]")
    print(f"{clip} : commence à {debut:.2f} s, voix à {debut + decalage:.2f} s")
    debut += duree
filtres.append("".join(f"[a{i}]" for i in range(1, 8)) + "amix=inputs=7:normalize=0[a]")
args += ["-filter_complex", ";".join(filtres), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac",
         "-b:a", "192k", "-t", str(debut), "out/video1-complete.mp4"]
subprocess.run(args, check=True)
print(f"écrit out/video1-complete.mp4 ({debut:.0f} s)")
