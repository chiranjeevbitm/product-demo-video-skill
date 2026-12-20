# Product Demo Video Skill

**Give Claude your app's screenshots. Get back a motion-designed sales demo video: real UI, camera moves, deep
zooms, highlights, a moving cursor, original music on the beat, and a call to action. Landscape cuts for YouTube and
sales decks, plus a new 9:16 cut for Instagram Reels and YouTube Shorts.**

Built with [Remotion](https://www.remotion.dev) (video as React code) and packaged as a **Claude agent skill / Claude
Code plugin**, so an agent can run the pipeline and stop where a human has to decide (storyboard, claims, sound).

<p align="center">
  <a href="assets/sample-vertical-90s-720p.mp4"><img src="assets/preview.gif" width="270" alt="Sample: 90-second vertical demo, owner dashboard section"></a>
  &nbsp;&nbsp;
  <a href="assets/sample-vertical-90s-720p.mp4"><img src="assets/poster.jpg" width="270" alt="Sample frame: owner dashboard with a kinetic title"></a>
</p>

**Sample:** the 90-second vertical demo of ITM HMS (a hospital management system by Arogya Pulse AI), made with this
skill. [Watch the 720p sample](assets/sample-vertical-90s-720p.mp4) (10 MB) or download the full 1080x1920 file from
the [v1.0.0 release](https://github.com/chiranjeevbitm/product-demo-video-skill/releases/tag/v1.0.0) (70 MB).
Patient and staff names in the screens are blurred.

## What one real run produced

| | |
|---|---|
| Input | 105 screenshots lifted from 7 role-wise PDF user guides of a UAT site; 30 used |
| Cuts | 2 min 30 s landscape (1920x1080), 50 s landscape, 90 s vertical (1080x1920) |
| Motion | keyframed camera with eased zooms, spotlight boxes, pop-out cutouts, cursor clicks, kinetic titles, whip transitions, beat punches |
| Music | original 118 and 120 BPM tracks and 6 sound effects, synthesized in Python: no licence, no copyright claims |
| Sharpness | screens pre-upscaled 2x, zoom capped at 1.7 screen px per source px, stills checked at the deepest zoom |
| Privacy | names, phones, addresses and staff names blurred before anything was rendered |
| Claims | one prop switches a certification line between "in progress" and "approved" |

## How it works

```mermaid
flowchart LR
    G[PDF guides or<br/>UAT screenshots] --> X[Extract<br/>full-res PNGs]
    X --> B{{Blur names, phones,<br/>IDs: human checks}}
    B --> U[Upscale 2x<br/>for vertical]
    S{{Storyboard + claim check<br/>owner approves}} --> K[Beats in TypeScript<br/>camera, boxes, cutouts, clicks]
    U --> K
    M[Synth music + SFX<br/>numpy, on a beat grid] --> R
    K --> R[Remotion render<br/>3 compositions]
    R --> Q{{QA stills, loudness,<br/>safe areas}}
    Q --> O[MP4s]
```

A scene is data, not a timeline you drag by hand:

```ts
{shot: 'O2', kicker: 'Approvals', title: 'Refunds and discounts wait for *your OK*',
 cams:   [full(), to(22, 1150, 320, 640), to(150, 1160, 320, 620)],   // glide + zoom (crop width 640 px)
 boxes:  [{from: 30, to: 80, x: 1274, y: 158, w: 114, h: 336, label: 'One tap'}],
 clicks: [{at: 105, x: 1330, y: 181, fromX: 1150, fromY: 420}]}
```

So changing a claim, a phone number or the order of scenes is a one-line edit and a re-render, not a re-edit.

## Install

**Claude Code (plugin):**
```
/plugin marketplace add chiranjeevbitm/product-demo-video-skill
/plugin install product-demo-video@product-demo-video-skill
```
**Claude Code (plain skill):** copy `skills/product-demo-video` to `~/.claude/skills/` (or `.claude/skills/` in a project).

**Claude.ai / Claude desktop:** download `product-demo-video.skill` from the
[release](https://github.com/chiranjeevbitm/product-demo-video-skill/releases/tag/v1.0.0) and upload it under
Settings > Capabilities > Skills.

Then ask: *"Make a 50-second sales demo and a vertical Reel of my app from these screenshots."*

## Requirements

- Node.js 20.19+ or 22.13+, ffmpeg, Python 3 with numpy and pillow
- A headless Chromium: `npx remotion browser ensure`, or on locked-down Linux the `setup.sh` fallback
  (`@sparticuz/chromium` unpacked to `/tmp/chromium`)
- Optional: `pdfimages` (poppler) to lift screenshots out of PDF guides
- Access: a **test/UAT login per role** or PDF user guides with screenshots. Never production data.
- Remotion licence: free for individuals and companies of up to 3 people; larger companies need a
  [company licence](https://www.remotion.dev/license)

Full step-by-step instructions for the agent are in [`skills/product-demo-video/SKILL.md`](skills/product-demo-video/SKILL.md),
and the record of how the sample was actually made, including what was blocked and the workarounds, is in
[`docs/how-it-was-built.md`](docs/how-it-was-built.md).

## Repository layout

```
skills/product-demo-video/
  SKILL.md                    the agent's instructions
  scripts/                    setup, blur, upscale, music synth, render, QA, PDF extract, placeholder screens
  template/                   the Remotion project (worked example: ITM HMS), stand-in screens generated on setup
assets/                       sample video (720p), GIF preview, poster
docs/how-it-was-built.md      end-to-end record of the sample build
.claude-plugin/               plugin + marketplace manifests
```

## Licence

Code: MIT. Fonts: Inter, SIL Open Font License 1.1 (`template/public/fonts/OFL.txt`). Remotion has its own licence.
The sample video shows a real product's UAT screens with personal data blurred; it is included as a demonstration.
