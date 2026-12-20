#!/usr/bin/env bash
# Quality check a rendered file: format, loudness, and stills at the given seconds for a look by eye.
# Usage: bash qa.sh out/vertical-90s.mp4 12.5 18 33 77
set -euo pipefail
f=$1; shift; d="${f%.*}_qa"; mkdir -p "$d"
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact "$f"
echo "Loudness (aim for about -14 LUFS integrated for Reels/Shorts, true peak below -1 dBTP):"
ffmpeg -hide_banner -nostats -i "$f" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
for t in "$@"; do ffmpeg -hide_banner -loglevel error -y -ss "$t" -i "$f" -frames:v 1 "$d/still_${t}s.png"; done
echo "Stills in $d: open each one, zoom to 100% and check that UI text is crisp and nothing private is readable."
