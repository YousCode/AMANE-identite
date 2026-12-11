#!/usr/bin/env bash
# Monte le reel « L'arrivée » à partir des plans Higgsfield du 5 décembre 2026.
# Usage : bash monter-reel-arrivee.sh <dossier des clips> <sortie.mp4>
set -euo pipefail
C="$1"; OUT="$2"; CARD="$(dirname "$0")/../../video-lancement/carton-fin.png"
X=0.25   # fondu entre deux plans (s)
# plan : fichier debut fin
PLANS=(
 "e5065c6c 0.4 3.0"   # descente du jet, vue subjective, le chauffeur attend
 "eade979b 0.8 2.9"   # dans la voiture, rue de Rivoli, la main sur le cuir
 "efa37996 0.4 3.0"   # le pied qui descend de la voiture, sans visage
 "901c2261 1.0 3.6"   # il entre, les portiers s'inclinent
 "4588dc94 1.6 4.8"   # l'enveloppe scellée, il prend la clé
 "fc3468e5 1.4 4.3"   # le couloir, le groom ouvre la suite
 "04a819f0 2.0 4.6"   # à la fenêtre, Paris la nuit
 "8a93fe67 2.0 5.8"   # il se retourne, sourit, et repart vers la fenêtre
)
in=(); fc=""; n=0
for p in "${PLANS[@]}"; do set -- $p
  in+=(-i "$C/$1.mp4")
  fc+="[$n:v]trim=$2:$3,setpts=PTS-STARTPTS,fps=24,format=yuv420p[v$n];[$n:a]atrim=$2:$3,asetpts=PTS-STARTPTS,aresample=48000[a$n];"
  n=$((n+1)); done
# carton de fin : 3,2 s, très léger zoom avant, silence
in+=(-loop 1 -t 3.2 -framerate 24 -i "$CARD" -f lavfi -t 3.2 -i anullsrc=r=48000:cl=stereo)
fc+="[$n:v]scale=1188:2112,zoompan=z='1+0.0012*on':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=24,format=yuv420p,trim=0:3.2,setpts=PTS-STARTPTS[v$n];[$((n+1)):a]anull[a$n];"
total=$n
# chaîne de fondus
prev_v=v0; prev_a=a0; off=0
for i in $(seq 1 $total); do
  if [ $i -le $((total-1)) ]; then set -- ${PLANS[$((i-1))]}; d=$(echo "$3-$2" | bc -l); else set -- ${PLANS[$((total-1))]}; d=$(echo "$3-$2" | bc -l); fi
  off=$(echo "$off+$d-$X" | bc -l)
  t=fade; [ $i -eq $total ] && t=fadeblack
  fc+="[$prev_v][v$i]xfade=transition=$t:duration=$X:offset=$off[xv$i];[$prev_a][a$i]acrossfade=d=$X[xa$i];"
  prev_v=xv$i; prev_a=xa$i; done
fc+="[$prev_a]loudnorm=I=-14:TP=-1.5:LRA=11,afade=t=out:st=$(echo "$off+3.2-1.2" | bc -l):d=1.2[aout]"
ffmpeg -v error -y "${in[@]}" -filter_complex "$fc" -map "[$prev_v]" -map "[aout]" \
  -c:v libx264 -preset slow -crf 16 -profile:v high -pix_fmt yuv420p -r 24 \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
