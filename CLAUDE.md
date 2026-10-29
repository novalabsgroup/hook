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
See `brand/BRAND.md`: maroon `#5B1817` / `#660B15`, black-navy `#10141C`, olive `#B8B441`, gold `#D8A528`, gray `#5B5E5C`, mauve `#B7AAB1`, white; light stone/plaster background with leaf shadow, olive line + olive-sprig ornaments, slanted tag shapes; font **Amin** (`brand/fonts/Amin-.otf`, loaded in `reel-studio/src/brand.ts` as `amin`; no …/✓/✗/· glyphs).
**No AI video footage by default** (too many Higgsfield credits) — reels are motion graphics + designed element images (Higgsfield `generate_image` + `remove_background`, cheap) animated in Remotion.

## Voice-over (approved 29/10 — G4 method)
- Voice: **Khaled Alnajjar**, `voice_id=drMurExmkWVIH5nW8snR` ("Nova - Khaled"). Salah does **not** want to record or clone his own voice.
- Model **`eleven_v4`** (newest; no style/speaker-boost), stability `0.5`, similarity `0.8`, speed `1.0`, light v3-style tags (`[excited]`, `[curious]`, `[serious]`, `[energetic]`, `[confident]`).
- **Line by line**: 3 takes per line (with previous/next text for continuity), auto-picked by Scribe STT, stitched with 0.22s gaps, loudnorm only. **Never** speed up (no tempo, no 1.2 speed) and no compressor — that is what made B4 sound ~90% AI.
- Write dialect words the model can say: when a word keeps sounding fake, **swap it for a simpler synonym** (worked better than tashkeel tricks). Words that failed: زبون (→"زابون"), تمن ثواني (run together), تبين, بشرّح (→"بشراح"). Ask Salah which words sound fake, then redo only those lines with `--fix`.
- Natural pace makes reels ~28–30s (rule "under 25s" relaxed for natural sound).
- ElevenLabs Starter: 40k chars/month, 128 kbps max, commercial use OK. Extra voices on the account: Yazan, Mr FF, Adb Shami, Fadi, Rami, Odai. Fallback if TTS ever isn't enough: speech-to-speech (`eleven_multilingual_sts_v2`) from a human recording.

```
python tools/line_takes.py scripts/reel-XX.txt drMurExmkWVIH5nW8snR audio/reel-XX/lines --takes 3
python tools/line_takes.py scripts/reel-XX.txt drMurExmkWVIH5nW8snR audio/reel-XX/lines --fix fixes.json --name voice-fix.mp3
python tools/eleven.py stt audio/reel-XX/lines/voice.mp3        # check what the model actually said
python tools/eleven.py align audio/reel-XX/final.mp3 scripts/reel-XX-captions.txt --out audio/reel-XX/words.json   # text without tashkeel/tags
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
- **Social Media Skills** plugin — installed on the other PC only; not enabled on this one yet.

## Rules
- Only real Nova Labs results/numbers in content — never invent case studies.
- Every reel: hook in first 2s (voice + on-screen text), captions throughout, CTA at the end (follow / comment keyword / DM).
- The "مشروعك هو الجاي" series needs a real episode every Wednesday.

## Status (update as you go)
- Reel 1 (Sat 31/10): **voice final = G4** → `audio/reel-01/final.mp3` (29.7s, script `scripts/reel-01-final.txt`, word timings `audio/reel-01/words.json`, already copied into `reel-studio/`). First edit (`video/reel-01/reel-01-final.mp4`, old D2 voice + Higgsfield footage + Cairo/red style) is **rejected as not good enough** — `reel-studio/src/Reel01.tsx` timings are still the OLD voice. Next: rebuild Reel 1 in the new brand style (no AI footage, element images + motion graphics, Amin font). Amin font received and working (`BrandTest` still). **Still waiting on Salah: Nova logo (PNG/SVG).** Then schedule on Metricool after his OK.
- Higgsfield batch tip: submitting 6 jobs at once returns a false "Out of credits" on some items — just resubmit the failed ones one batch later.
- Social Media Skills plugin is not enabled on the office PC session — install it from the plugin card / claude.ai, then use `hook-writer` / `reels-script` for future scripts.
- Inner-pause tightening (used for D2): ffmpeg `silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-40dB:stop_silence=0.18` after mastering.
