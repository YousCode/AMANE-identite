#!/usr/bin/env bash
# Encode le film du prologue, mené par le défilement (src/components/Defile.tsx), à partir d'un master
# (idéalement 4K) : trois MP4 H.264 sans son et deux affiches.
#   public/video/<nom>.mp4       1920×1080
#   public/video/<nom>-2k.mp4    2560×1440 (si la source fait au moins 2560 px de large)
#   public/video/m-<nom>.mp4     1080×1920, recadré au centre (ou SOURCE_HAUTEUR=<fichier> pour un master vertical)
#   public/img/<nom>-poster.jpg, public/img/m-<nom>-poster.jpg : la première image.
# Usage : scripts/encoder-defile.sh <master> [nom=prologue] [début en s] [fin en s]
#
# Le navigateur saute d'image en image au gré du défilement : une image clé toutes les 12 images (à 30 i/s,
# soit 0,4 s) garde chaque saut rapide, même sur téléphone. Un léger débruitage (hqdn3d) retire le grain
# que le suréchantillonnage 4K ajoute et qui, sinon, double le poids (offre OVH 100 Mo). 30 i/s suffisent :
# le défilement d'un écran parcourt déjà des dizaines d'images.
set -euo pipefail
IN="${1:?master}"
NOM="${2:-prologue}"
DEB="${3:-0}"
FIN="${4:-}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public"
HAUT="${SOURCE_HAUTEUR:-$IN}"
coupe=(-ss "$DEB"); [ -n "$FIN" ] && coupe+=(-to "$FIN")
x264=(-c:v libx264 -preset slower -pix_fmt yuv420p -g 12 -keyint_min 12 -sc_threshold 0 -bf 0 -movflags +faststart -an)

film() { # source  largeur  hauteur  crf  sortie
  ffmpeg -v error -y "${coupe[@]}" -i "$1" -vf "scale=$2:$3:force_original_aspect_ratio=increase:flags=lanczos,crop=$2:$3,fps=30,hqdn3d=3:3:4:4" "${x264[@]}" -crf "$4" "$5"
}
affiche() { # source  largeur  hauteur  sortie
  ffmpeg -v error -y -ss "$DEB" -i "$1" -frames:v 1 -vf "scale=$2:$3:force_original_aspect_ratio=increase:flags=lanczos,crop=$2:$3" -q:v 3 "$4"
}

film "$IN" 1920 1080 27 "$OUT/video/$NOM.mp4"
affiche "$IN" 1920 1080 "$OUT/img/$NOM-poster.jpg"
rm -f "$OUT/video/$NOM-2k.mp4"
if [ "$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$IN")" -ge 2560 ]; then
  film "$IN" 2560 1440 28 "$OUT/video/$NOM-2k.mp4"
fi
film "$HAUT" 1080 1920 27 "$OUT/video/m-$NOM.mp4"
affiche "$HAUT" 1080 1920 "$OUT/img/m-$NOM-poster.jpg"
for f in "$OUT/video/$NOM.mp4" "$OUT/video/$NOM-2k.mp4" "$OUT/video/m-$NOM.mp4"; do
  [ -f "$f" ] && printf '%-22s %6s Ko\n' "$(basename "$f")" "$(($(stat -c%s "$f") / 1024))"
done
