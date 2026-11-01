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
| `tools/recorder/` | Headless-Chrome site recorder (`record.mjs` smooth frame-by-frame scroll → mp4, `shots.mjs` contact sheet). `npm i` once per PC; uses Remotion's Chrome |
| `.env` | `ELEVENLABS_API_KEY` — never print, read or share it |

## Brand identity (approved 29/10 — use for EVERY video)
See `brand/BRAND.md`: maroon `#5B1817` / `#660B15`, black-navy `#10141C`, olive `#B8B441`, gold `#D8A528`, gray `#5B5E5C`, mauve `#B7AAB1`, white; light stone/plaster background with leaf shadow, olive line + olive-sprig ornaments, slanted tag shapes; font **Amin** (`brand/fonts/Amin-.otf`, loaded in `reel-studio/src/brand.ts` as `amin`; no …/✓/✗/· glyphs).
**No AI video footage by default** (too many Higgsfield credits) — reels are motion graphics + designed element images (Higgsfield `generate_image` + `remove_background`, cheap) animated in Remotion.

## Voice-over (approved 29/10 — G4 method)
- Voice: **Khaled Alnajjar**, `voice_id=drMurExmkWVIH5nW8snR` ("Nova - Khaled"). Salah does **not** want to record or clone his own voice.
- Model **`eleven_v4`** (newest; no style/speaker-boost), stability `0.5`, similarity `0.8`, speed `1.0`, light v3-style tags (`[excited]`, `[curious]`, `[serious]`, `[energetic]`, `[confident]`).
- **Line by line**: 3 takes per line (with previous/next text for continuity), auto-picked by Scribe STT, stitched with 0.22s gaps, loudnorm only. **Never** speed up (no tempo, no 1.2 speed) and no compressor — that is what made B4 sound ~90% AI.
- Shouted one-word openers («وقّف!») sound fake on Khaled — open with a calm question/statement instead («شايف هاد؟»).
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
ffmpeg -i out/reel-XX-raw.mp4 -vf "scale=in_range=pc:out_range=tv,format=yuv420p" -color_range tv -c:v libx264 -crf 18 -preset slow -movflags +faststart -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k ../video/reel-XX/reel-XX.mp4
```
   (ffmpeg = `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`). Preview stills: `npx remotion still Reel01v2 out.png --frame=N --scale=0.3`. Needs Node 20+.
   Old v1 (`src/Reel01.tsx`, Cairo/red + Higgsfield footage) is kept only for reference.

## Connected services
- **Higgsfield** (MCP, Plus plan) — AI video/images. Always preflight cost (`get_cost`) and get Salah's OK before spending credits.
- **Metricool** (MCP) — brand id `7735679`, Instagram `salahhammal1`, timezone `Asia/Riyadh`. Confirm every post with Salah before scheduling.

## Nova Studio board (local web app — main board)
`board-app/` — React 18 + Vite 5 + TypeScript + Tailwind 3 + framer-motion + lucide, RTL, Nova brand (Amin display font, IBM Plex Sans Arabic body, maroon/olive/gold, dark by default with light toggle). Run: `npm --prefix board-app install` once per PC, then `npm --prefix board-app run dev` (or `.claude/launch.json` → `nova-board`) → http://localhost:5180.
- Views: نظرة عامة (next post hero + countdown, KPIs, upcoming list with thumbnails, «مطلوب منك», week progress), التقويم (Sat-first month grid, pillar colours), مراحل الإنتاج (kanban by status), المكتبة (finished reels/carousels). Click any post → side panel with the real video/carousel preview and tabs: النص / الكابشن / الرد الآلي / النشر, copy buttons.
- Data: imports `content/posts.json` directly (hot-reloads when rebuilt). Media: Vite serves `video/` read-only at `/media/video/…` (mp4s exist only on the PC that rendered them). A scheduled post whose time has passed shows as «منشور».
- Screenshot check: `node tools/recorder/snap.mjs http://localhost:5180/ out.png 1440 900 "<js to click>"`.

## Content board (Claude dashboard)
https://claude.ai/artifact/PBKk1aBzL4u9AQQXkLEnGu — "لوحة محتوى نوفا": status tiles, «مطلوب منك» to-do (ManyChat setups), the 30-day plan by week, and per-post detail (hook, idea, script, caption + hashtags, first comment, ManyChat keyword/public reply/DM, Metricool id, cover, AI label, credits) with copy buttons.
- **Local version:** `python -m http.server 8787 --bind 127.0.0.1 --directory content` (or the `content-board` entry in `.claude/launch.json`) → http://localhost:8787/board/local.html. `local.html` loads the same `index.html` through `dash-shim.js` (a small stand-in for the `dash` API) and reads `content/posts.json` directly, so it shows changes as soon as the JSON is rebuilt — no upload needed.
- Data = `content/posts.json`, built by `python tools/build_board_data.py` from the calendar + the `DETAILS` dict (add each produced post there).
- **Keep it current** whenever a post changes status or gets its script/caption: rebuild → upload `content/posts.json` as an asset to the board (`Artifact` publish `asset: true`) → `ArtifactData` update `datasets/posts` with the new `source.url` and `updated.at`. Page source: `content/board/index.html` (store doc `files/index.html` = `{text}`; `index.doc.json` is the generated wrapper).

## Project skills (`.claude/skills/`, synced with the repo — work on both PCs)
| Skill | Use for |
|-------|---------|
| `nova-hook` | 6 Syrian-dialect hooks per topic (voice line + on-screen text) |
| `nova-reel-script` | Hook/calendar entry → voice script, captions text, scene plan, IG caption |
| `nova-reel-produce` | Approved script → voice (G4) → images → Remotion edit → render → Metricool |

Use these instead of third-party social plugins. `charlie947/social-media-skills` was reviewed 30/10 and not installed (LinkedIn-focused, forces British English).

## Rules
- Only real Nova Labs results/numbers in content — never invent case studies.
- Some portfolio pieces are **Nova concepts, not client work** (e.g. the pizza/restaurant site). Present them as "من تصميمنا / صممناه كنموذج" and talk about the design intent, never about a real restaurant's customers or results.
- Every reel: hook in first 2s (voice + on-screen text), captions throughout, CTA at the end (follow / comment keyword / DM).
- The "مشروعك هو الجاي" series needs a real episode every Wednesday.

## Status (update as you go)
- Reel 1 (Sat 31/10): ✅ **scheduled on Metricool for Sat 31/10 10:00 Asia/Riyadh** (post id 411107160, AI label on, cover 4.0s). Re-rendered 30/10 with the fixed finalize (tv range, 48 kHz) → `video/reel-01/reel-01-v2.mp4`; caption in `video/reel-01/instagram.md`. Nova logo still missing (end card uses text).
- Reel 2 (Sun 1/11, pizza-site showcase): hooks in `video/reel-02/hooks.md` (⭐ #4 «وقّف! هاد مو فيلم»), script `scripts/reel-02.txt` + captions, scenes/IG caption in `video/reel-02/scenes.md`. Site (https://milano-mauve.vercel.app/, Nova concept) recorded by Claude with `tools/recorder` → `reel-studio/public/reel-02/site-a.mp4`, `site-pizza-slow.mp4`, `site-b.mp4`. «موقع» comments answered by **ManyChat** (Salah sets the keyword automation; DM draft in scenes.md). Voice ✅ approved 30/10 = version B (line 1 «شايف هاد؟ مو فيلم…», «وقّف!» sounded fake) → `audio/reel-02/final.mp3` (28.8s) + `words.json`, copied to `reel-studio/public/reel-02/voice.mp3` and `src/reel02-words.json`. Scene cuts (s): 4.11, 9.17, 14.26, 18.04, 21.55, 25.52. Images pdf-menu + comment-bubble generated (3 credits, balance ~860). **Edit done** → `src/Reel02.tsx` (phone frame + site recordings, letterbox, zoom on «Tisch reservieren», typed «موقع» bubble end card) → `video/reel-02/reel-02.mp4` (31.1s, 1080×1920, -14.1 LUFS, mp4 git-ignored — re-render `Reel02`). ✅ **Scheduled on Metricool for Sun 1/11 10:00** (post id 411107192, AI label on, cover 1.6s). Salah must turn on the ManyChat «موقع» keyword automation before it goes live.
- Carousel 3 (Tue 3/11): `src/Carousel03.tsx` (7 slides 1080×1350, static; render with `--sequence`, rename element-N → slide-N+1) → `video/carousel-03/slide-1..7.png`, caption in `instagram.md`. ✅ **Scheduled Tue 3/11 10:00** (post id 411158420, no AI label). Amin also lacks « » — use plain text, SVG for ✓/✗/arrows.
- Reel 4 (Wed 4/11, series launch): script approved direction — Salah commits to a **full free identity** (logo, colours, fonts, mockups) for one project from the comments **every week**, before/after every Wednesday, episode 1 on 11/11; conditions: real project + follower. Script `scripts/reel-04.txt`, scenes/caption `video/reel-04/scenes.md` (reuses reel 1 elements, no new images). Voice G4 ✅ (28.6s; line 3 drifted slightly to «راح/على») → `audio/reel-04/final.mp3` + words.json. **Edit done** → `src/Reel04.tsx` → `video/reel-04/reel-04.mp4` (31.1s, -14.1 LUFS). End card says «أول حلقة الأربعاء الجاي» (11/11 was unclear). ✅ **Scheduled Wed 4/11 10:00** (post id 411188242, AI label on, cover 2.0s).
- **Week 1 fully scheduled (31/10–5/11).** Next: week 2 (7/11–12/11) incl. episode 1 of «مشروعك هو الجاي» on 11/11 — Salah must pick a real project from the reel 4 comments early and Nova designs its full identity; reel 5 ends the week.
- **Decision 1/11:** let week 1 finish, then on **Fri 6/11** pull Metricool stats for all 5 week-1 posts (reels: IGRE views/reach/likes/comments/saved/shares/avg watch/view rate; carousel via posts connector; followers gained IGEV43/44) and review with Salah **before** writing week 2.
- Reel 1 stats after 1 day (1/11): 2,301 views, 2,019 reach (~8× the old ~250 avg, best ever), 3s view rate 64.3% (best), avg watch 13.9s of 31s, 17 likes, 3 comments, 5 saves, 5 shares, engagement 1.5% (old 3–13% on tiny reach). Read: hook + style work; drop-off mid-video and weak comment CTA. Ideas for week 2: open loop mid-reel, aim ~25s, keyword CTA with a reward via ManyChat. Followers before: 8,248. Reel 2 had no data yet on 1/11.
- Reel 5 (Thu 5/11, ads don't sell): approved 30/10. Hooks `video/reel-05/hooks.md` (⭐ «صرفت ألف دولار…»), script `scripts/reel-05.txt`, scenes/caption `video/reel-05/scenes.md`. Images money-stack, empty-cart, megaphone generated (4.5 credits). Voice G4 ✅ (33.5s) → `audio/reel-05/final.mp3` + words.json. **Edit done** → `src/Reel05.tsx` → `video/reel-05/reel-05.mp4` (36.1s, -14.2 LUFS). ✅ **Scheduled Thu 5/11 10:00** (post id 411170247, AI label on, cover 1.5s).
- **Posting time:** Metricool best-time data (30/10) peaks at **10:00**, then 12:00/18:00; 20:00+ is weak → default to 10:00 Asia/Riyadh.
- **Public video URL for Metricool:** upload the final mp4 with Higgsfield `media_upload` (curl PUT with `Content-Type: video/mp4` + `If-None-Match: *`) → `media_confirm` → use the returned cloudfront `url`. Metricool copies it to its own storage.
- Remotion gotcha: inside a `Span`, `useSpringAt`/`useT` give the **relative** frame — build springs from `useAbs()` (see `Weak` in Reel05). Tag text over ~12 chars collides with the solid head; keep TopTag text short.
- Higgsfield batch tip: submitting 6 jobs at once returns a false "Out of credits" on some items — just resubmit the failed ones one batch later.
- Office PC set up 30/10: Python requirements, `reel-studio` npm packages and Remotion headless browser installed; test still rendered OK.
- Inner-pause tightening (used for D2): ffmpeg `silenceremove=stop_periods=-1:stop_duration=0.3:stop_threshold=-40dB:stop_silence=0.18` after mastering.
