---
name: nova-reel-script
description: Turn a hook or calendar entry into a complete Nova Labs reel package — voice-over script for Khaled's voice, clean caption text, motion-graphics scene plan, Instagram caption and cover text. Use when Salah asks for a reel script, سكريبت ريل, "اكتبلي الريل", or to prepare the next reel in the calendar.
---

# Nova reel script

Produces everything `nova-reel-produce` needs. Reel 1 is the reference: `scripts/reel-01-final.txt`, `scripts/reel-01-final-captions.txt`, `reel-studio/src/Reel01v2.tsx`.

## Inputs
- The hook (from `nova-hook` or Salah) and the calendar row in `02-calendar-30-days.md` (pillar, CTA, date).
- `01-strategy.md` (persona, structure), `brand/BRAND.md`, and the Voice-over section of `CLAUDE.md`.
- Pick the reel number `XX` from the calendar order (reel 1 = `01`).

## Structure (**20–25s** — Salah's rule 2/11 — 5–6 short lines, ~38–45 words max)
1. **الهوك (0–2s)** — one line, same words as the approved hook.
2. **الشد** — why it matters / the wrong assumption ("مو السعر… ولا البضاعة").
3. **القيمة** — max 3 points, one SHORT line each (≤7 words), numbered out loud (واحد / تنين / تلاتة).
4. **الدفعة** — the before→after or the one idea to remember.
5. **CTA** — end with the series line: "كل سبت بفرجيك مشروع… وإذا بدّك مشروعك يكون الجاي، تابعني!" or the calendar's CTA (comment keyword / DM).

## Writing for Khaled's voice
- One spoken line per text line. Start lines with a light tag: `[excited]` `[curious]` `[serious]` `[energetic]` `[confident]`.
- Use `…` for the pauses where a scene should cut.
- Spell for sound, not for grammar: shadda/sukun only where it fixes a known mispronunciation (see reel 1: `تْنين`, `رَح`, `بْراند`). If a word failed before, swap it for a simpler synonym.
- Numbers as words (تمن، تلاتة), never digits.

## Files to write
1. `scripts/reel-XX.txt` — the voice script above (tags + spelling hints).
2. `scripts/reel-XX-captions.txt` — same lines, tags kept, **no tashkeel/sukun marks** (used for word alignment and on-screen captions).
3. `video/reel-XX/scenes.md` — one row per line: time cue (which spoken words start the scene), on-screen TopTag text (≤5 words, no `…✓✗·`), kit components (`TopTag`, `El`, `BigWord`, `StrikeX`, `Stamp`, `EmptyBubble`, `MissingLogo`, `Burst`, …), and the element images needed. Reuse images in `reel-studio/public/elements/` first; list new ones with a one-line subject each.
4. In `video/reel-XX/scenes.md`, add an **Instagram** section: caption (hook line + 2–3 short lines + question to drive comments), 5–8 hashtags (Arabic + English), first comment, cover text (≤4 words).

## Self-check before showing Salah
- Hook in the first line and identical to the approved hook.
- Every claim/number is real; nothing invented about clients or results.
- No line longer than ~10 words. Count the words before showing Salah: over ~45 → cut. CTA = one line, merged with the last point when possible.
- On-screen texts avoid the glyphs Amin doesn't have.
- CTA matches the calendar row.

Show Salah the script lines and the scene list, update the calendar status to 📝, and offer `nova-reel-produce` once he approves.
