#!/bin/bash
# Render EP13-16 (VO sudah diperbaiki), kompres bila > 95 MB.
cd "$(dirname "$0")/.."
for id in EP13-GasBocor EP14-BotolNyaru EP15-AirPanas EP16-SaladLicik; do
  ./scripts/render_all.sh $id 2>&1 | tail -1
  f=$(ls -t video/*_1080p60.mp4 | head -1); raw=out/${id}_raw.mp4
  if [ $(stat -c %s $f) -gt 95000000 ]; then
    ffmpeg -v error -y -i $raw -i $f -map 0:v -map 1:a -vf scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p -c:v libx264 -preset slow -tune animation -crf 17 -maxrate 5800k -bufsize 11600k -r 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a copy -movflags +faststart out/kecil.mp4 && mv out/kecil.mp4 $f
  fi
  echo "RENDER $id $(stat -c %s $f) $f"
done
echo SELESAI
