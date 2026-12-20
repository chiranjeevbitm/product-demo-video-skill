#!/usr/bin/env bash
# Pull every embedded screenshot out of a folder of PDF user guides (one PDF per role).
# Usage: bash extract_pdf_shots.sh <guides_dir> <raw_dir>
# Output: <raw_dir>/<PDF name>/img-000.png ... at the original resolution (no re-render, no blur).
set -euo pipefail
in=$1; out=$2
for p in "$in"/*.pdf; do n=$(basename "$p" .pdf); mkdir -p "$out/$n"; pdfimages -png "$p" "$out/$n/img"; echo "$n: $(ls "$out/$n" | wc -l) images"; done
