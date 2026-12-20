---
name: product-demo-video
description: Make a motion-designed sales demo video of a software product (SaaS, HMS, ERP, CRM, dashboard app) from its own screenshots, in Remotion - camera moves and deep zooms into real UI, highlight boxes, pop-out cutouts, an animated cursor, kinetic titles, original beat-synced music made from code, and a call to action. Produces a landscape long cut (~2.5 min), a landscape short cut (~50 s) and a new 9:16 vertical cut (~90 s) for Instagram Reels and YouTube Shorts with platform-safe text areas. Use when someone wants a product demo, promo, explainer or sales video of an app they own, has screenshots, a UAT/test site or PDF user guides, and wants it rendered to MP4 without stock footage or licensed music.
---

# Product demo video (Remotion)

You build the video as code. Every scene is a React component; every camera move, highlight and cursor click is a
keyframe in a TypeScript list. The worked example in `template/` is the real project behind the ITM HMS sales demos
(a hospital management system sold by Arogya Pulse AI): three compositions, 30 fps, original music.

Work in a **project folder**, not inside this skill:

```
<project>/                  copy of template/
  src/brand.ts              product, company, phone, closing lines
  src/beats.ts              one entry per screen: camera keys, boxes, cutouts, clicks (landscape)
  src/cuts.ts               the order and length of scenes for the long and short cuts
  src/vertical/VCut.tsx     the 9:16 cut: its own scene list and camera keys
  public/shots/<ID>.png     1440x813 screenshots, already blurred   (never committed)
  public/shots2x/<ID>.png   the same, pre-upscaled 2x for vertical  (never committed)
  public/audio/*.wav        music + sound effects made by the synth scripts
  out/                      renders
```

## What you need (check before promising a date)

| Need | Why | How |
|---|---|---|
| Node 20.19+ / 22.13+ | Remotion 4.0.550 | `node -v` |
| ffmpeg | encoding checks, stills, loudness | `ffmpeg -version` |
| Python 3 + numpy + pillow | blur, upscale, music | `pip install numpy pillow` |
| A headless Chromium | Remotion renders frames in a browser | `npx remotion browser ensure`; if that download host is blocked, `setup.sh` unpacks `@sparticuz/chromium` to `/tmp/chromium` (Linux) |
| `pdfimages` (optional) | lift screenshots out of PDF user guides at full resolution | poppler-utils |
| Remotion licence | free for individuals and companies of up to 3 people, paid above that | remotion.dev/license |

**Access to ask the owner for** (never use production or real patient/customer data):
- A **UAT / staging login for each role** you will show (owner/admin first, then each department), or PDF user guides
  that already contain the screenshots. The owner types passwords themselves; you never store them.
- **Brand facts**: product name, seller name, phone/website for the call to action, colours, the audience
  (owner/admin? end users?) and the 5-8 features that sell.
- **Claim check**: every certification, integration or number on screen must be true today. In the worked example
  "ABHA M1" was integrated but NHA certification was still pending, so the card says
  "Integrated · NHA certification in progress" (prop `m1Approved=false`). Ask before showing anything as approved.

Optional but recommended: Remotion's official agent skills, so the agent writing scenes follows Remotion best
practice: `npx skills add remotion-dev/skills` inside the project (the example used `npx create-video --blank --skills`,
see `template/skills-lock.json`).

## 0. Scaffold and check
```bash
cp -R <this skill>/template <project> && cd <project>
bash <this skill>/scripts/setup.sh      # PASS/FAIL per tool, npm ci, browser, music, stand-in screens
bash <this skill>/scripts/render.sh ITM-HMS-Short out/smoke.mp4 --frames=0-90 --scale=0.5   # 3 s smoke test
```
The smoke test renders with placeholder screens. If it fails, fix the environment before writing any scene.

## 1. Brief and storyboard (stop for a human)
Write `storyboard.md`: for each cut, a table of time, scene, on-screen text. The structure that sold well:
1. **Hook** (3-6 s): three pain lines struck through ("Registers on paper. Bills on WhatsApp. Stock in Excel.")
   then a punch line.
2. **Brand reveal**: company mark, "presents", product name.
3. **Owner control first** (the buyer is the owner): dashboard, approvals, reports, collections, roles, audit log, settings.
4. **Statement card**: "Full control. At your fingertips." with keycaps.
5. **Every department**, ~2 s each in short cuts: one screen, one claim each.
6. **Wall** of all screens zooming out: "Every team. One system."
7. **Trust / integration** card (the ABDM scene in the example) and **why us** list.
8. **Call to action**: logo, question, phone number large on a pill, "Call to book a live demo".
Show the storyboard and the claims to the owner before building.

## 2. Screens: capture, blur, upscale
- From PDF guides: `bash <skill>/scripts/extract_pdf_shots.sh guides/ raw/` (original pixels, no re-render).
  From a live UAT site: browser screenshots at 1440x813 CSS px (device scale 2 if you can).
- Pick ~30 screens. Name them by role + number (`O1` owner dashboard, `R2` reception, `B8` final bill...).
- **Blur every name, phone, address, ID and staff name**: write a box spec like `scripts/blur_spec.example.json`, run
  `python3 <skill>/scripts/blur.py spec.json raw/ public/shots/`, then open every output and check by eye.
  Also blur the signed-in user's name in the header/sidebar.
- `python3 <skill>/scripts/upscale2x.py public/shots public/shots2x` (Lanczos 2x + unsharp). The vertical cut reads
  `shots2x` so deep zooms stay sharp.
- `IMG_W/IMG_H` in `src/theme.ts` must match the screenshot size.

## 3. Brand and copy
Edit `src/brand.ts` (wordmark, product, phone, closing lines), colours in `src/theme.ts` (`C`), fonts in
`public/fonts` (Inter, OFL). Titles use `*stars*` to colour words; `/` breaks a line. Keep titles under ~8 words.

## 4. Beats (landscape): `src/beats.ts`
Each screen is a `Beat`:
```ts
export const ownerDash = (dur = 180): Beat => ({
  shot: 'O1', kicker: 'Owner dashboard', title: 'Your whole hospital, *live* on one screen', side: 'left', dur,
  cams:  [full(0), {at: dur*0.34, x: 520, y: 190, z: 2}, {at: dur, x: 860, y: 725, z: 1.85}],   // focus point in screenshot px, zoom
  boxes: [{from: dur*0.72, x: 285, y: 642, w: 1112, h: 165, label: 'Live beds, collection & dues'}], // spotlight + dim the rest
  cuts:  [{from: dur*0.8, x: 1134, y: 642, w: 263, h: 165, scale: 1.35, dy: -70}],                 // pop-out cutout card
  clicks:[{at: 120, x: 1330, y: 181, fromX: 1150, fromY: 420}],                                   // cursor glides and taps
});
```
Coordinates are screenshot pixels, so you can read them straight off the PNG. Times are fractions of `dur`, so the
same beat works in the long and the short cut. Duplicate a key to hold the camera. `side` puts text left/right.
`src/cuts.ts` lists scenes (`hook`, `brand`, `statement`, `beat`, `wall`, `abdm`, `why`, `cta`) with their length in frames.

## 5. Vertical 9:16: `src/vertical/` (build new, never crop the landscape video)
- 1080x1920. Text block at top (x 70-930, y 220-1100), the screen card below it, centred at y≈1150.
- **Safe area**: keep all text inside x 70-930 and y 220-1540. Instagram and YouTube put the like/comment/share
  column on the right and the caption at the bottom.
- Camera keys use `cw` (crop width in screenshot px) instead of zoom: `to(at, x, y, cw)`.
- `MAX_PX = 1.7` in `VScreen.tsx`: never show one source pixel bigger than 1.7 screen pixels. Combined with the 2x
  pre-upscale this keeps 12 px UI text readable on a phone. If a zoom looks soft, raise `cw`, don't lower `MAX_PX`.
- Every scene length is a whole number of beats (120 BPM at 30 fps = 15 frames per beat, 60 per bar). Scenes end
  with a 5-frame whip (blur + slide) and the card punches 1.8 % on every beat (`beatHit`).
- Drops (flash + crash) land on brand, "One connected system" and the call to action.

## 6. Music and sound: original, made from code
- Landscape: `python3 <skill>/scripts/synth_landscape.py public/audio` writes 118 BPM `music_short.wav` (52 s),
  `music_long.wav` (155 s) and the SFX: whoosh, click, pop, ding, riser, impact.
- Vertical: `python3 <skill>/scripts/synth_beat.py public/audio/music_vertical.wav` writes a 92 s, 120 BPM track:
  intro, riser, drop at bar 3, breakdown bars 25-27, second drop, final hit at bar 45. Edit the section map at the top
  to match your scene list.
- Made from scratch, so no copyright claims; the owner can still add a trending sound inside Instagram/YouTube.
  You cannot hear the result: ask the owner to listen once before posting.

## 7. Render
```bash
bash <skill>/scripts/render.sh ITM-HMS-Short    out/demo-50s.mp4
bash <skill>/scripts/render.sh ITM-HMS-Long     out/demo-2m30s.mp4
bash <skill>/scripts/render.sh ITM-HMS-Vertical out/demo-vertical-90s.mp4 --props='{"m1Approved":false}'
```
Rename the composition ids in `src/Root.tsx` for a new product. CRF 18, H.264, AAC. A 90 s vertical is ~70 MB and
renders in minutes at concurrency 4.

## 8. QA (do not skip)
`bash <skill>/scripts/qa.sh out/demo-vertical-90s.mp4 14 20 33 58 77 88` prints duration, resolution and loudness
(aim near -14 LUFS, peak under -1 dBTP) and saves stills. Open the stills at 100 %: text at the deepest zooms must be
crisp, nothing private readable, nothing under the app buttons, every claim still true.

## 9. Deliver
Send the MP4s (they are too big for most chats: share a file link, a GitHub Release asset or a 720p copy). Say what the music is,
what you could not check (sound), and which claims are pending. Keep the source; a changed claim is a one-prop re-render.
