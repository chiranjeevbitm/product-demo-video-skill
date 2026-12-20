#!/usr/bin/env bash
# Render one composition. Usage: bash render.sh <CompositionId> <out.mp4> [extra remotion flags]
# e.g. bash render.sh ITM-HMS-Vertical out/vertical-90s.mp4 --props='{"m1Approved":false}'
set -euo pipefail
[ -f .render.env ] && source .render.env
comp=$1; out=$2; shift 2
npx remotion render "$comp" "$out" ${BROWSER_FLAGS:-} --concurrency="${CONCURRENCY:-4}" --crf=18 "$@"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of compact "$out"
