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
Salah wants Claude to own everything: script, voice, visuals **and the final edit**. Default style = **brand motion graphics, no AI video footage**:
1. Voice (section above) → `audio/reel-XX/final.mp3` + `words.json` (align).
2. **Element images**: Higgsfield `gpt_image_2_5`, `quality: high`, `background: transparent` (**1.5 credits each**, vs 28 per video clip). Keep one style prompt: "Premium 3D render, soft clay style with subtle realistic materials, warm soft studio lighting… isolated, transparent background, no text, no logos". Save to `reel-studio/public/elements/` and a copy in `brand/elements/`. Batch max ~8 at once (429 rate limit → resubmit).
3. SFX/music: `python tools/eleven.py sfx "..." --out audio/sfx/NAME.mp3` (library in `audio/sfx/`).
4. Remotion project `reel-studio/`: brand kit `src/kit.tsx` (StoneBackground, OliveLines, Tag/TopTag with number badge, El = animated element image, StrikeX, Stamp, EmptyBubble, MissingLogo, Burst, TagWipe cut, BrandCaptions, ProgressBar, Floor), tokens + Amin font in `src/brand.ts`. One file per reel (`src/Reel01v2.tsx` is the reference); scene cuts sit in the pauses between voice lines, each cut = TagWipe + whoosh. Captions: ink words, active word white on maroon pill. End card: maroon bg, "كل سبت" olive chip, "تابعني" olive button, @salahhammal1, NOVA LABS GROUP (logo pending).
5. Render + finalize (yuv420p, -14 LUFS):
```
cd reel-studio && npm i && npx remotion render Reel01v2 out/reel-01-v2-raw.mp4 --codec=h264 --crf=18
ffmpeg -i out/reel-01-v2-raw.mp4 -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart -af loudnorm=I=-14:TP=-1.5:LRA=9 -c:a aac -b:a 192k ../video/reel-XX/reel-XX-v2.mp4
```
   (ffmpeg = `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`). Preview stills: `npx remotion still Reel01v2 out.png --frame=N --scale=0.3`. Needs Node 20+.
   Old v1 (`src/Reel01.tsx`, Cairo/red + Higgsfield footage) is kept only for reference.

## Connected services
- **Higgsfield** (MCP, Plus plan) — AI video/images. Always preflight cost (`get_cost`) and get Salah's OK before spending credits.
- **Metricool** (MCP) — brand id `7735679`, Instagram `salahhammal1`, timezone `Asia/Riyadh`. Confirm every post with Salah before scheduling.

## Project skills (`.claude/skills/`, synced with the repo — work on both PCs)
| Skill | Use for |
|-------|---------|
| `nova-hook` | 6 Syrian-dialect hooks per topic (voice line + on-screen text) |
| `nova-reel-script` | Hook/calendar entry → voice script, captions text, scene plan, IG caption |
| `nova-reel-produce` | Approved script → voice (G4) → images → Remotion edit → render → Metricool |

Use these instead of third-party social plugins. `charlie947/social-media-skills` was reviewed 30/10 and not installed (LinkedIn-focused, forces British English).

## Rules
- Only real Nova Labs results/numbers in content — never invent case studies.
- Every reel: hook in first 2s (voice + on-screen text), captions throughout, CTA at the end (follow / comment keyword / DM).
- The "مشروعك هو الجاي" series needs a real episode every Wednesday.

## Status (update as you go)
- Reel 1 (Sat 31/10): **v2 done** → `video/reel-01/reel-01-v2.mp4` (31.1s, 1080×1920, -14 LUFS, mp4 git-ignored — re-render with `Reel01v2`). Brand style, Amin, G4 voice, 9 element images (13.5 credits; Higgsfield balance ~864). Waiting for Salah's review. Still missing: Nova logo (end card shows text "NOVA LABS GROUP"). After OK → schedule on Metricool Sat 31/10 ~20:30.
- Higgsfield batch tip: submitting 6 jobs at once returns a false "Out of credits" on some items — just resubmit the failed ones one batch later.
- Office PC set up 30/10: Python requirements, `reel-studio` npm packages and Remotion headless browser installed; test still rendered OK.
- Inner-pause tightening (used for D2): ffmpeg `silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-40dB:stop_silence=0.18` after mastering.
