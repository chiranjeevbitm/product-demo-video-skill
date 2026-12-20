#!/usr/bin/env bash
# Check and install what the pipeline needs. Run from the project folder (the copy of template/).
# Prints PASS / FAIL per item. Safe to re-run.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
ok(){ echo "PASS  $*"; }; bad(){ echo "FAIL  $*"; FAILED=1; }; FAILED=0
command -v node >/dev/null && node -e 'process.exit(+process.versions.node.split(".")[0] >= 20 ? 0 : 1)' && ok "node $(node -v)" || bad "Node.js 20.19+ or 22.13+ (https://nodejs.org)"
command -v ffmpeg >/dev/null && ok "ffmpeg" || bad "ffmpeg (brew install ffmpeg / apt install ffmpeg)"
command -v python3 >/dev/null && python3 -c 'import numpy, PIL' 2>/dev/null && ok "python3 + numpy + pillow" || bad "python3 with numpy and pillow (pip install numpy pillow)"
command -v pdfimages >/dev/null && ok "pdfimages (optional, for screens from PDF guides)" || echo "SKIP  pdfimages not found (only needed to pull screens out of PDFs: poppler-utils)"
[ -f package.json ] || { echo "Run this inside the project folder (copy of template/)"; exit 1; }
npm ci --loglevel=error --no-audit --no-fund && ok "npm deps (Remotion 4.0.550)" || bad "npm ci"
# Browser: Remotion downloads Chrome Headless Shell itself. If that host is blocked (sandboxes, CI),
# fall back to @sparticuz/chromium, which unpacks a Linux Chromium to /tmp/chromium.
if npx remotion browser ensure >/dev/null 2>&1; then ok "Chrome Headless Shell (remotion browser ensure)"; echo "BROWSER_FLAGS=" > .render.env
elif [ "$(uname)" = "Linux" ]; then
  T=$(mktemp -d); (cd "$T" && npm init -y >/dev/null && npm i --loglevel=error --no-audit --no-fund @sparticuz/chromium >/dev/null && node -e "require('@sparticuz/chromium').default.executablePath().then(p=>console.log(p))") \
    && ok "fallback Chromium at /tmp/chromium" \
    && echo 'BROWSER_FLAGS="--browser-executable=/tmp/chromium --chrome-mode=chrome-for-testing"; export LD_LIBRARY_PATH=/tmp' > .render.env \
    || bad "no browser for rendering"
else bad "no browser for rendering (remotion browser ensure failed)"; fi
mkdir -p public/shots public/shots2x public/audio out
# Original music and sound effects, made from code (no licence needed).
[ -f public/audio/music_short.wav ] || python3 "$HERE/synth_landscape.py" public/audio
[ -f public/audio/music_vertical.wav ] || python3 "$HERE/synth_beat.py" public/audio/music_vertical.wav
# Stand-in screens so a first render works; replace with your own (see SKILL.md step 2).
[ -n "$(ls public/shots 2>/dev/null)" ] || python3 "$HERE/make_placeholder_shots.py" public/shots
[ -n "$(ls public/shots2x 2>/dev/null)" ] || python3 "$HERE/upscale2x.py" public/shots public/shots2x >/dev/null
exit $FAILED
