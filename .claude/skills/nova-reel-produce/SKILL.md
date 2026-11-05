---
name: nova-reel-produce
description: Produce a finished Nova Labs reel end to end from an approved script — Khaled voice-over (G4 line-by-line method), word timings, element images on Higgsfield, SFX, Remotion motion-graphics edit, render, and Metricool scheduling. Use when Salah says to produce/make/render a reel, "ولّد الريل", "اعمل المونتاج", or "جهّز ريل XX للنشر".
---

# Nova reel produce

Input: an approved `scripts/reel-XX.txt`, `scripts/reel-XX-captions.txt` and `video/reel-XX/scenes.md` (from `nova-reel-script`). Reference implementation: reel 1 (`audio/reel-01/`, `reel-studio/src/Reel01v2.tsx`). All commands run from the repo root; settings live in `CLAUDE.md` — follow it if it differs from this file.

Stop at every ⛔ and wait for Salah.

## 1. Voice (ElevenLabs, G4 method)
```
python tools/eleven.py usage
python tools/line_takes.py scripts/reel-XX.txt drMurExmkWVIH5nW8snR audio/reel-XX/lines --takes 3
python tools/eleven.py stt audio/reel-XX/lines/voice.mp3
```
- Never speed up, never compress (that made B4 sound ~90% AI).
- Compare the STT output with the script and point out lines that drifted.
- ⛔ Send `audio/reel-XX/lines/voice.mp3` to Salah. Ask which words sound fake. Fix only those lines: write `fixes.json` with simpler-word or spelling variants and run `--fix fixes.json --name voice-fix.mp3`.
- Copy the approved take to `audio/reel-XX/final.mp3`.

## 2. Word timings
```
python tools/eleven.py align audio/reel-XX/final.mp3 scripts/reel-XX-captions.txt --out audio/reel-XX/words.json
```
Copy `final.mp3` → `reel-studio/public/reel-XX/voice.mp3` and `words.json` → `reel-studio/src/reelXX-words.json`. Scene cuts go in the pauses between lines (look for gaps > 0.25s between words).

## 3. Element images (Higgsfield)
- Reuse PNGs in `reel-studio/public/elements/` / `brand/elements/` first.
- For new ones: model `gpt_image_2_5`, `quality: high`, `background: transparent`, one subject per image, using the style prompt in `CLAUDE.md` ("Premium 3D render, soft clay style…, isolated, transparent background, no text, no logos").
- ⛔ Run `get_cost` for the whole list (≈1.5 credits each) and get Salah's OK. **No AI video footage** unless he asks for it.
- Batch at most ~6–8; resubmit items that fail with a false "Out of credits"/429 in the next batch.
- Save as `reel-studio/public/elements/<name>.png` plus a copy in `brand/elements/`.

## 4. SFX
Reuse `audio/sfx/` (whoosh, pop, tick, impact, cashing, glitch, music-bed). Only if something is missing: `python tools/eleven.py sfx "..." --out audio/sfx/NAME.mp3`. Copy what the reel uses into `reel-studio/public/sfx/`.

## 5. Edit (Remotion)
- New file `reel-studio/src/ReelXX.tsx`, built like `Reel01v2.tsx`: a `CUT` table from the word timings, one component per scene, brand kit from `src/kit.tsx` (StoneBackground, OliveLines, TopTag, El, BrandCaptions, ProgressBar, TagWipe + whoosh on every cut), tokens/font from `src/brand.ts`.
- End card: maroon background, olive "كل سبت" chip, olive "تابعني" button, @salahhammal1, NOVA LABS GROUP.
- Register it in `src/Root.tsx` (30 fps, 1080×1920, duration from `CUT.end`).
- `cd reel-studio && npm run lint`, then preview stills of each scene: `npx remotion still ReelXX out/sN.png --frame=N --scale=0.3`. **Look at every still** — check Arabic renders, nothing overlaps, captions readable.

## 6. Render + finalize
```
cd reel-studio && npx remotion render ReelXX out/reel-XX-raw.mp4 --codec=h264 --crf=18
FF=$(python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())")
"$FF" -y -i out/reel-XX-raw.mp4 -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -color_range tv -c:v libx264 -crf 18 -preset slow -movflags +faststart -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k ../video/reel-XX/reel-XX.mp4
```
(The range fix matters: Remotion outputs full-range `yuvj420p`, and loudnorm alone resamples audio to 96 kHz.)
Check duration, 1080×1920, `yuv420p(tv)`, 48 kHz, ~-14 LUFS (`-af ebur128 -f null -`), and that the file plays.

Before rendering, a quick low-res full preview (`--scale=0.35 --crf=28`) plus a frame contact sheet catches layout mistakes faster than single stills. ⛔ Send the mp4 to Salah for review; apply notes and re-render.

## 6b. Virality check (test phase from week 2, 7/11 — Arabic and German)
- Cut the hook part: `python tools/virality_clip.py video/reel-XX/reel-XX.mp4` (the tool only takes clips ≤ 15 s).
- Upload it like the Metricool video (Higgsfield `media_upload` → curl PUT → `media_confirm`, type video), then
  `virality_predictor` action `create` with `medias: [{role: "video", id: <media_id>}]`, model `virality_predictor`.
  It spends Higgsfield credits: the first run of a session needs Salah's OK; note the balance before/after.
- Write score, peak-hook second and hold rate into `analytics/virality-log.md`; after 24 h and 7 d add the real
  3 s view rate, average watch and views from Metricool. If a hook scores weak, offer Salah a re-cut opening before scheduling.

## 7. Schedule (Metricool)
- Brand id `7735679`, timezone `Asia/Riyadh`, network `instagram`, `instagramData.type: "REEL"`. Use `getBestTimeToPostByNetwork` if the calendar has no time (default 20:00–21:30).
- Metricool needs a **public URL** for the video: upload the final mp4 with Higgsfield `media_upload`, `curl -X PUT -H "Content-Type: video/mp4" -H "If-None-Match: *" --data-binary @FILE "UPLOAD_URL"`, then `media_confirm` (type video) and use the returned cloudfront `url` (check `Content-Length` matches the local file). Metricool copies it into its own storage.
- Default time 10:00 Asia/Riyadh (Metricool best-time peak); `videoCoverMilliseconds` = a frame where the hook tag is on screen.
- Caption + first comment + cover from `video/reel-XX/scenes.md`. Ask Salah about `isAiGenerated` (AI voice and AI images are used).
- ⛔ Show date, time, caption and media, get an explicit yes, then `createScheduledPost`. Report the `plannerUrl`.

## 8. Close out
Mark the reel ✅ in `02-calendar-30-days.md`, update **Status** in `CLAUDE.md`, then `git add -A`, commit, `git push` (mp4/raw audio stay git-ignored).
