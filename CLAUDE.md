# Nova Labs × @salahhammal1 — Instagram content system

Salah Hammal runs **Nova Labs Group** (media, ads, marketing, web/app development) and markets it through his personal Instagram **@salahhammal1**. Claude manages the content: ideas, hooks, scripts, voice-over, AI video, scheduling.

- **Talk to Salah in Syrian Arabic.** Content is written in white Syrian dialect for Arab business owners (restaurants, perfume, retail) — not developers.
- Salah works from **two PCs (home + office)**, synced through a private GitHub repo. This file is the shared memory: keep it current when a decision changes, since per-machine Claude memory does not sync.

## Session routine (both PCs)
- **Start:** run `git pull`, then read this file's **Status** section and continue from there. If `.env` is missing, ask Salah to create it (see `SETUP-SECOND-PC.md`).
- **End / when Salah says he's leaving:** update **Status** below, then `git add -A`, commit with a short message, and `git push`.
- `.env`, `audio/**/_raw/`, voice previews and video files are git-ignored on purpose.

## Files
| Path | What |
|------|------|
| `01-strategy.md` | Audience, brand voice, 5 content pillars, posting schedule, hook bank, KPIs |
| `02-calendar-30-days.md` | 20 posts, 31 Oct – 26 Nov 2026, with status column |
| `03-week1-scripts.md` | Full scene/VO scripts for week 1 |
| `04-production-workflow.md` | Tools, weekly cycle, voice details, pre-publish checklist |
| `scripts/reel-XX*.txt` | Voice-over text fed to ElevenLabs |
| `audio/reel-XX/` | Mastered voice-overs (`_raw/` = unmastered) |
| `tools/eleven.py` | ElevenLabs helper (voice library search, add, tts, usage) |
| `tools/master_audio.py` | Trim silence, compress, -14 LUFS, optional tempo |
| `.env` | `ELEVENLABS_API_KEY` — never print, read or share it |

## Brand identity (approved 29/10 — use for EVERY video)
See `brand/BRAND.md`: maroon `#5B1817` / `#660B15`, black-navy `#10141C`, olive `#B8B441`, gold `#D8A528`, gray `#5B5E5C`, mauve `#B7AAB1`, white; light stone/plaster background with leaf shadow, olive line + olive-sprig ornaments, slanted tag shapes; font **Amin** (file needed in `brand/fonts/`).
**No AI video footage by default** (too many Higgsfield credits) — reels are motion graphics + designed element images (Higgsfield `generate_image` + `remove_background`, cheap) animated in Remotion.

## Voice-over (approved)
> ⚠️ 29/10: Salah says B4 sounds ~90% AI, and E1–E6 (v3/v2 natural) still sound fake. Root causes: double speed-up (1.2×1.2) and stability 0.0.
> Tested **`eleven_v4`** (newest, "most emotive"; no style/speaker-boost settings): **Salah picked F7** = Khaled + v4 + v3-style tags in the text, stability 0.5, speed 1.0, light master only (trim + loudnorm, no compressor, no tempo) — but "some words still sound AI".
> Pronunciation fixes in `scripts/reel-01-v6.txt`: tashkeel/phonetic dialect spelling (عَ محلّك، تْمَن، رَح، تْنين، بْراند). Scribe STT showed v4 drifting to MSA (على، راح، اثنين).
> Tools: `python tools/eleven.py stt FILE` (transcript + weak words), `python tools/line_takes.py SCRIPT VOICE OUT_DIR --takes 3` (per-line takes with previous/next text, auto-pick, stitch — use it to re-do only the lines Salah flags).
> Salah prefers **G1** (per-line takes, `audio/voice-tests/G-lines/`). Words he flagged as fake in G1: زبون (→"زابون"), تمن ثواني (run together), تبين, بشرّح (→"بشراح").
> Sent 29/10: `G3` = same words, phonetic spelling (زْبون، تْمِنْ تْوانِي، تْبَيِّن، بْشَرِّح), 27.9s; `G4` = easier words instead (زبونك… لفّ لفّة… تمن ثواني بس / تطلع رخيصة / بفرجيك مشروع), 29.7s. Fix files: `audio/voice-tests/G3-fix-lines.json`, `G4-fix-lines.json`. Waiting for his pick.
> Lesson: when a dialect word keeps sounding fake, swapping it for a simpler synonym works better than spelling tricks. Both G3/G4 are >25s — trim the edit or speed 1.05 if needed.
> Starter plan = max 128 kbps (192 needs Creator). If TTS still sounds fake, best option is speech-to-speech (`eleven_multilingual_sts_v2`) from a human recording.
> Voices added to the account: Nova - Khaled / Yazan / Mr FF / Adb Shami / Fadi / Rami / Odai.
- Voice: **Khaled Alnajjar** (Palestinian/Levantine), `voice_id=drMurExmkWVIH5nW8snR`, added to Salah's account as "Nova - Khaled"
- Salah does **not** want to record or clone his own voice.
- Style that won (B4): model `eleven_v3`, stability `0.0`, style `0.6`, speed `1.2`, with v3 audio tags (`[excited]`, `[curious]`, `[serious]`, `[energetic]`, `[confident]`) and short punchy lines. Salah wants it **fast and energetic**, not calm.
- Then master: `python tools/master_audio.py IN.mp3 OUT.mp3 --tempo 1.2`
- Target length: **under 25s** per reel.
- ElevenLabs plan: Starter (40k chars/month, commercial use OK).

```
python tools/eleven.py tts drMurExmkWVIH5nW8snR --file scripts/reel-XX.txt --model eleven_v3 --stability 0.0 --style 0.6 --speed 1.2 --out audio/reel-XX/_raw/raw.mp3
python tools/master_audio.py audio/reel-XX/_raw/raw.mp3 "audio/reel-XX/final.mp3" --tempo 1.2
```

## Video editing (approved 29/10 — Claude does the whole edit, not Salah)
Salah wants Claude to own everything: script, voice, scenes **and the final edit** with motion graphics (not only real/AI footage). Pipeline:
1. Voice → `final.mp3` (above), then word timings: `python tools/eleven.py align audio/reel-XX/final.mp3 scripts/reel-XX.txt --out audio/reel-XX/words.json`
2. AI footage on Higgsfield (`seedance_2_5`, 9:16, 720p, `generate_audio:false`) → `video/reel-XX/scene-NN.mp4`
3. SFX/music: `python tools/eleven.py sfx "..." --out audio/sfx/NAME.mp3` (library already in `audio/sfx/`)
4. Edit in **Remotion** project `reel-studio/` (React; one composition per reel, e.g. `src/Reel01.tsx`; shared look in `brand.ts`, `components.tsx`, `Captions.tsx`). Copy clips/voice into `reel-studio/public/reel-XX/`, words.json into `src/`.
   Style: Cairo 900, navy/black + Nova red + gold, punch-in cuts with whoosh, numbered reason cards, word-by-word gold captions, progress bar, end card with "تابعني" + @salahhammal1.
5. Render + finalize (yuv420p, -14 LUFS):
```
cd reel-studio && npm i && npx remotion render Reel01 out/reel-01-raw.mp4 --codec=h264 --crf=18
ffmpeg -i out/reel-01-raw.mp4 -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart -af loudnorm=I=-14:TP=-1.5:LRA=9 -c:a aac -b:a 192k ../video/reel-XX/reel-XX-final.mp4
```
   (ffmpeg = `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`). Preview: `npx remotion studio`. Needs Node 20+.

## Connected services
- **Higgsfield** (MCP, Plus plan) — AI video/images. Always preflight cost (`get_cost`) and get Salah's OK before spending credits.
- **Metricool** (MCP) — brand id `7735679`, Instagram `salahhammal1`, timezone `Asia/Riyadh`. Confirm every post with Salah before scheduling.
- **Social Media Skills** plugin installed.

## Rules
- Only real Nova Labs results/numbers in content — never invent case studies.
- Every reel: hook in first 2s (voice + on-screen text), captions throughout, CTA at the end (follow / comment keyword / DM).
- The "مشروعك هو الجاي" series needs a real episode every Wednesday.

## Status (update as you go)
- Reel 1 (Sat 31/10): **voice final** = `audio/reel-01/final.mp3` (D2, 24.6s, script `scripts/reel-01-v5.txt`, B4 settings). **Scenes generated** on Higgsfield (seedance_2_5, 9:16, 720p, no audio, 28 cr each ≈ 175 cr total; balance now ~877) and saved to `video/reel-01/scene-01..06.mp4` (git-ignored — copy via USB/Drive to the other PC). Scene 7 = Nova logo card, done in CapCut. Scene 2 came out as the man looking at camera (prompt asked for looking around) — acceptable, regenerate only if Salah dislikes it. **Final video edited by Claude in Remotion** → `video/reel-01/reel-01-final.mp4` (25.5s, 1080×1920, -14 LUFS; mp4 git-ignored — re-render from `reel-studio/` on the other PC). Next: Salah reviews the video, then schedule on Metricool for Sat 31/10 ~20:30 after his OK.
- Higgsfield batch tip: submitting 6 jobs at once returns a false "Out of credits" on some items — just resubmit the failed ones one batch later.
- Social Media Skills plugin is not enabled on the office PC session — install it from the plugin card / claude.ai, then use `hook-writer` / `reels-script` for future scripts.
- Inner-pause tightening (used for D2): ffmpeg `silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-40dB:stop_silence=0.18` after mastering.
