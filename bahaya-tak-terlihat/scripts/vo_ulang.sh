#!/bin/bash
# Rakit ulang VO CapCut (perbaikan: kata pertama kalimat tidak lagi terbuang), lalu render 12, 10, 11.
cd "$(dirname "$0")/.."
PY=/home/user/voicebox/backend/venv/bin/python
declare -A CTA=([10]='Cek kawat jemuran kamu, tulis "jemuran aman" ✅' [11]='Ambil satu kerjaan rumah, tulis di komen 🤍' [12]='Tulis "aku dengerin" di komen 💛' [13]='Udah cek selang gas? Tulis "udah dicek" ✅' [14]='Botol di rumah aman? Tulis "botol aman" ✅' [15]='Gagang panci ke dalam? Tulis "gagang aman" ✅' [16]='Udah cuci sayur? Tulis "salad bersih" 🥗')
declare -A SRC=([12]=data/voice/capcut/ep12_perundungan_capcut_vo.m4a)
for n in 12 10 11 13 14 15 16; do
  src=${SRC[$n]:-data/voice/capcut/ep${n}_capcut_vo.m4a}
  DEBUG_SPAN=1 REUSE_ASR=1 $PY scripts/user_vo.py $src $n "${CTA[$n]}" 2>&1 | grep -E "SPAN 0\.[0-8]|^ep|^  -"
  python3 scripts/post_capcut.py $n && python3 scripts/words_warp.py $n && python3 scripts/prep_words.py $n && python3 scripts/make_audio.py $n | tail -1
  echo "SIAP ep$n"
done
for id in EP12-Perundungan EP10-Tersetrum EP11-BebanIbu; do
  ./scripts/render_all.sh $id 2>&1 | tail -1
  f=$(ls -t video/*_1080p60.mp4 | head -1); raw=out/${id}_raw.mp4
  if [ $(stat -c %s $f) -gt 95000000 ]; then
    ffmpeg -v error -y -i $raw -i $f -map 0:v -map 1:a -vf scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p -c:v libx264 -preset slow -tune animation -crf 17 -maxrate 5800k -bufsize 11600k -r 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a copy -movflags +faststart out/kecil.mp4 && mv out/kecil.mp4 $f
  fi
  echo "RENDER $id $(ls -l $f | awk '{print $5}') $f"
done
echo SELESAI
