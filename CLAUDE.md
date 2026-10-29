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

## Voice-over (approved)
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

## Connected services
- **Higgsfield** (MCP, Plus plan) — AI video/images. Always preflight cost (`get_cost`) and get Salah's OK before spending credits.
- **Metricool** (MCP) — brand id `7735679`, Instagram `salahhammal1`, timezone `Asia/Riyadh`. Confirm every post with Salah before scheduling.
- **Social Media Skills** plugin installed.

## Rules
- Only real Nova Labs results/numbers in content — never invent case studies.
- Every reel: hook in first 2s (voice + on-screen text), captions throughout, CTA at the end (follow / comment keyword / DM).
- The "مشروعك هو الجاي" series needs a real episode every Wednesday.

## Status (update as you go)
- Reel 1 (Sat 31/10): **voice final** = `audio/reel-01/final.mp3` (D2, 24.6s, script `scripts/reel-01-v5.txt`, B4 settings). **Scenes generated** on Higgsfield (seedance_2_5, 9:16, 720p, no audio, 28 cr each ≈ 175 cr total; balance now ~877) and saved to `video/reel-01/scene-01..06.mp4` (git-ignored — copy via USB/Drive to the other PC). Scene 7 = Nova logo card, done in CapCut. Scene 2 came out as the man looking at camera (prompt asked for looking around) — acceptable, regenerate only if Salah dislikes it. Next: Salah edits in CapCut (captions + on-screen text from `03-week1-scripts.md`), then schedule on Metricool after his OK.
- Higgsfield batch tip: submitting 6 jobs at once returns a false "Out of credits" on some items — just resubmit the failed ones one batch later.
- Social Media Skills plugin is not enabled on the office PC session — install it from the plugin card / claude.ai, then use `hook-writer` / `reels-script` for future scripts.
- Inner-pause tightening (used for D2): ffmpeg `silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-40dB:stop_silence=0.18` after mastering.
