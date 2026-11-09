# Virality Predictor — test log (from week 2, 7/11)

**Goal:** find out whether Higgsfield's Virality Predictor is worth using. Each reel's first 15 s
(`python tools/virality_clip.py video/reel-XX/reel-XX.mp4`) is scored **before** publishing, then the
real Instagram numbers from Metricool are added after 24 h and 7 days. After ~6–8 reels, compare:
if the ranking by predicted score matches the ranking by real 3 s view rate / avg watch, keep using it
to choose hooks; if not, drop it.

The tool takes clips ≤ 15 s, so it only judges the hook and the opening — compare it with the
**3 s view rate** and **average watch time**, not with total views (those depend on reach).

| Post | Lang | Date | Predicted: overall / hook (0–3 s) / viral / sustain | Peak (s) | Engagement | Real 3 s view rate | Real avg watch | Views 24 h | Views 7 d | Notes |
|------|------|------|------------------|---------------|-----------|--------------------|----------------|------------|-----------|-------|
| Reel 1 «زبونك فات…» (calibration, already posted) | AR | 31/10 | 46 / **26** / 48 / 100 | 14 | 38 | 64.3 % | 13.9 s / 31 s | 2,301 | | best real hook of week 1, yet the same hook score as reel 6 |
| Reel 6 perfume, cinematic, hook A (bottle rises slowly) | AR | 7/11 | 43 / **27** / 45 / 89 | 8 | 37 | | | | | free run (0 credits); hook too slow, peak only at the hero shot |
| Reel 6 perfume, cinematic, hook B (question on screen from frame 0, bottles in place) | AR | 7/11 | 43 / **26** / 45 / 90 | 7 | 37 | | | | | B ≈ A: the hook score did not react to a clearly faster opening |
| Reel 6 perfume, BOLD re-edit (cut every ~1 s, giant words, colour blocks, shake/glitch, beat) | AR | 7/11 | 45 / **28** / 46 / 97 | 8 | 38 | | | | | radical restyle moved the scores by only +1–2 (noise level) |
| Reel 6 perfume, **NOVA PRO** (AI hook clip Kling 3.0, photoreal stills, Alexandria, Salah's voice) — the version to publish | AR | 7/11 | 43 / **28** / 45 / 85 | 8 | 37 | | | | | job f3af0d92; same band as every other version and as reel 1 (46/26) — hook score ties the best we have logged |

**Cost:** the predictor run did not change the Higgsfield balance (714.15 before and after, 5/11) — free so far.

**First read (5/11, 3 runs):** the scores barely move (overall 43–46, hook 26–27) — reel 1, our best real hook so far (64.3 % 3 s view rate), scored the same hook 26 as the new reel. So far the tool does **not** separate a strong opening from a slow one; keep logging (it is free) and judge after 6–8 reels against real Metricool numbers before trusting it for decisions.

**Test 2 (5/11, radical restyle):** the same voice with a completely different edit (fast cuts, giant type, beat) scored 45/28 vs 43/26–27. Brain-region means were almost identical across all 4 runs (visual 0.46–0.50, auditory 0.44–0.46, language 0.39–0.40). Read: the model reacts very little to editing/visual style; it is not a useful A/B judge for our edits. Keep running it (free) only to log, and choose versions by Salah's eye + real Metricool numbers.
