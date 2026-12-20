# How the ITM HMS demo videos were built (end to end)

A record of the real run behind the sample, written so the next run can repeat it. Dates are December 2026.

## The brief
- Product: ITM HMS, a hospital management system running for I.T. Memorial Hospital, sold to other hospitals by
  Arogya Pulse AI. Audience: hospital owners and administrators, so owner/admin control comes first.
- First ask: one 60-second demo with Remotion-style motion. Changed the same day to two cuts: ~2.5 min and ~50 s.
- Next day: a vertical ~1.5 min cut for Instagram Reels and YouTube Shorts, fast beat music, sharp crops and zooms,
  built new for 9:16 rather than cropped from the landscape video.

## Tools used
| Tool | Version | Used for |
|---|---|---|
| Remotion | 4.0.550 (`@remotion/cli`, `media`, `transitions`, `fonts`) | scenes as React, rendering to H.264/AAC |
| Remotion agent skills | `remotion-dev/skills` (14 skills, see `skills-lock.json`) | best-practice guidance while writing scenes |
| React / TypeScript | 19.3 / 5.9 | scene code |
| `@sparticuz/chromium` | latest | headless Chromium when Remotion's own browser download was blocked |
| poppler `pdfimages` | system | lifting screenshots out of the role-wise PDF guides at original resolution |
| Python 3, numpy, Pillow | system | blurring personal data, 2x upscale, synthesizing music and SFX |
| ffmpeg / ffprobe | system | stills for QA, loudness, compressing the sample |
| Inter font | OTF, OFL | all type |

## Access that was needed
- **Screens**: the role-wise PDF user guides made earlier from the UAT site (owner/admin, reception, doctor,
  nurse/ward, lab and X-ray, pharmacy, billing). Those guides were built by signing in to UAT with one test login per
  role; the owner entered the password through a secure sign-in form.
  No production data and no live patients were used.
- **Facts from the owner**: brand name, phone number for the call to action, which features to lead with, and the
  current state of the ABDM M1 certification.
- **Nothing else**: no paid API, no stock footage, no music library, no cloud renderer.

## What was blocked, and the workaround
- `remotion.media` (Remotion's sound library) and the Chrome Headless Shell download host were blocked in the build
  sandbox. Fix: music and SFX synthesized locally (`synth_landscape.py`, `synth_beat.py`), and Chromium unpacked
  from `@sparticuz/chromium` to `/tmp/chromium`, rendered with
  `--browser-executable=/tmp/chromium --chrome-mode=chrome-for-testing` and `LD_LIBRARY_PATH=/tmp`.
- The agent could not listen to the audio. The owner was asked to play it once before posting.

## Steps, in order
1. Installed Remotion with its agent skills (`npx create-video --blank --skills`), confirmed a 3-second render.
2. Extracted 105 screenshots from the 7 guides, picked 30, named them by role (`O` owner, `R` reception, `D` doctor,
   `N` nurse/OT, `L` lab, `P` pharmacy, `B` billing).
3. Blurred patient names, phone numbers, addresses, staff names and the signed-in user's name with box specs per
   screen (`blur.py`), then checked every image by eye.
4. Wrote two scripts and a storyboard (owner control first, then every department at ~2 s each, wall, ABDM, why us,
   call to action).
5. Built the scene system: `Screen` (keyframed camera, spotlight boxes, pop-out cutouts, cursor), kinetic titles,
   statement cards with keycaps, a wall of screens, ABDM card, why-us list, CTA with the phone on a glowing pill.
6. Synthesized a 118 BPM track for each landscape cut plus whoosh/click/pop/ding/riser/impact, and placed SFX on
   scene changes, clicks and cutouts.
7. Rendered the 50 s and 2 min 30 s cuts (1920x1080, 30 fps), shared drafts, asked about the M1 line.
   The owner chose "in progress", so files were finalised with `m1Approved=false`.
8. Vertical cut, built new: 9:16 layouts with text on top and the screen card below, text kept in x 70-930 and
   y 220-1540 (clear of the Reels/Shorts buttons and caption), every scene a whole number of beats at 120 BPM,
   drops on brand, "One connected system" and the call to action, a new 92 s track (`synth_beat.py`).
9. Sharpness: screens pre-upscaled 2x (Lanczos + unsharp mask) and zoom capped at 1.7 screen px per source px;
   stills pulled from the final file at the deepest zooms to confirm crisp text.
10. Delivered `ITM-HMS-Demo-50s.mp4`, `ITM-HMS-Demo-2m30s.mp4` and `ITM-HMS-Demo-Vertical-90s.mp4`
    (1080x1920, 90.0 s, ~5.9 Mbps H.264, AAC).

## Claim kept honest
The ABDM card shows M1 (ABHA creation and verification) as "Integrated · NHA certification in progress" and M2-M4
as "Coming soon, directly in the HMS". One prop, `m1Approved`, flips M1 to "Approved by NHA" when that is true.

## What is not in this repository
The hospital's screenshots, the UAT address, logins and any client-internal files. `template/` renders with
generated stand-in screens; the `.gitignore` keeps `public/shots`, `public/shots2x` and `public/audio` out of git.
