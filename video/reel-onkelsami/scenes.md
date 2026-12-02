# ONKEL SAMI — rotisserie chicken + Kabsa commercial (2/12)

Salah: a German restaurant (ONKEL SAMI) that uses a commercial rotisserie; slow motion, turning spits, flames, fat dripping, chicken landing on Kabsa rice, sauces, the brand box; client logo printed on oven / plate / box like a real print; German on-screen text; «برعاية نوفا» only at the end, no Instagram handle; logo cut out (no white tile).

- Logo: from the client's `ONKEL SAMI logo.ai` (PDF-compatible) → pymupdf 600 dpi with alpha → `brand/clients/onkel-sami/logo.png` (transparent) + `logo-ref.png` (on white, for image references). Client box mockup → `box-mockup.jpg`.
- Start frames `brand/elements/onkelsami/` (gpt_image_2_6 high, 9:16): f1 rotisserie 1k (job 4e8c4d1e, refs = client rotisserie photo + logo; logo printed on the steel panel) → f2–f6 at 2k with f1 as reference: drip 21bf783f, plate ee4614fd (logo on the plate rim), sauce 18d62e31, box bcd7bbe5 (client box as ref), hero 63045837.
- Kling 3.0 Pro 5 s, sound off: k1 a3dc06da, k2 3b52951c, k3 e7a2170c, k4 7348e439, k5 56f03f8e, k6 a8e10271 → `reel-studio/public/reel-onkelsami/` (git-ignored mp4s).
- Clip notes: k1 chickens turn pale after ~3 s (use 0.2–3.2); k2 drip falls at 1–2 s, flare ~3.3 s (from 1.0, rate 1.2); k3 lands ~2.2 s; k5 stop before 3.6 s — the folding flap shows a garbled mirrored logo later.
- Edit `src/ReelOnkelSami.tsx` (19.4 s): Langsam gedreht. / Perfekt gegrillt. (bottom, keeps the oven logo clear) → Knusprig außen. / Saftig innen. → Auf Kabsa-Reis → Hausgemachte Soßen → Auch zum Mitnehmen → Frisch vom Spieß. → end card: cut-out logo with glow + shine, «Präsentiert von NOVA LABS».
- Audio: new beat `sfx/grill/grill-beat.mp3` (ElevenLabs, 22 s) ducked under real SFX: `sfx/grill/` rotisserie, drip-flare, flame-burst, rice-drop, sauce-pour, box-close + `sfx/food/` crackle/fryer + sizzle. Crunch/sizzle share >2.5 kHz 9–37 % per scene; −15.3 LUFS, peak −1.5.
- Cost: images 1.25 + 5 × 2 = 11.25, clips 6 × 8.75 = 52.5 → **63.75 credits; Higgsfield balance 10.15** (top-up needed before any new generation).
- → `video/reel-onkelsami/reel-onkelsami.mp4`. Client ad: NOT for Salah's account unless he says so; German post = produce only.
