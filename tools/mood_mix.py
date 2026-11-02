"""Per-sentence mood on a finished voice: calm lines warmer and softer, energetic lines brighter, firmer, louder.
Filters can't change the delivery itself, but they can underline it — like a mixer riding the voice per line.

    python tools/mood_mix.py IN.wav OUT.wav "صورت:energy هل:calm الضوء:energy صورة:calm احفظ:energy" [--breath 0.12]

Each WORD:mood starts a segment at the next heard word (Scribe STT) that matches WORD, searching forward;
WORD may list spellings with | («هل|هالصورة»).
Moods: energy | calm | neutral. --breath adds that many seconds of pause before every calm segment
(a beat before the serious line). Output: 24-bit 48 kHz WAV at exact -14 LUFS (tools/voice_util.py finalize).
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from pedalboard import Gain, HighShelfFilter, LowShelfFilter, Pedalboard, PeakFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
import eleven  # noqa: E402
from take_check import norm, same  # noqa: E402
from tight_edit import SR, load, save  # noqa: E402

ROOT = Path(__file__).resolve().parent
MOODS = {
    # EQ + level only: an extra compressor here lifted the room echo again (2/11)
    "energy": Pedalboard([PeakFilter(3000, 2.0, 1.0), HighShelfFilter(9000, 1.0), Gain(1.5)]),
    "calm": Pedalboard([LowShelfFilter(160, 2.0), PeakFilter(3000, -1.5, 1.0), HighShelfFilter(8000, -1.5), Gain(-1.5)]),
    "neutral": Pedalboard([]),
}
XF = 0.04  # crossfade between moods, inside the pause


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("plan")
    p.add_argument("--breath", type=float, default=0.0)
    a = p.parse_args()

    x = load(a.src)
    words = [w for w in eleven.transcribe(a.src)["words"] if w.get("type") == "word"]
    plan = [item.rsplit(":", 1) for item in a.plan.split()]

    # segment starts (seconds) from the anchors
    starts, k = [], 0
    for word, mood in plan:
        if mood not in MOODS:
            sys.exit(f"unknown mood {mood}")
        # exact spelling first (so «صورة» doesn't stop on «الصورة»), dialect-tolerant match as fallback
        # «هل|هالصورة» = either spelling (Scribe writes the same sound differently from run to run)
        alts = [norm(v) for v in word.split("|")]
        hit = next((i for i in range(k, len(words)) if norm(words[i]["text"]) in alts), None)
        if hit is None:
            hit = next((i for i in range(k, len(words)) if any(same(v, norm(words[i]["text"])) for v in alts)), len(words))
        k = hit
        if k == len(words):
            sys.exit(f"anchor «{word}» not heard")
        prev_end = words[k - 1]["end"] if k else 0.0
        starts.append(((prev_end + words[k]["start"]) / 2 if k else 0.0, mood, words[k]["text"]))
        k += 1
    starts[0] = (0.0, starts[0][1], starts[0][2])

    rendered = {m: MOODS[m](x[None, :], SR)[0] for m in {m for _, m, _ in starts}}
    n = int(XF * SR)
    out = np.zeros(0, np.float32)
    bounds = [s for s, _, _ in starts] + [len(x) / SR]
    for (s, mood, w), e in zip(starts, bounds[1:]):
        seg = rendered[mood][int(s * SR):int(e * SR)].copy()
        if mood == "calm" and a.breath and len(out):
            out = np.concatenate([out, np.zeros(int(a.breath * SR), np.float32)])
        if len(out) >= n and len(seg) >= n:
            r = np.linspace(0, 1, n, dtype=np.float32)
            out[-n:] = out[-n:] * r[::-1] + seg[:n] * r
            seg = seg[n:]
        out = np.concatenate([out, seg])
        print(f"{s:6.2f}s  {mood:<7} from «{w}»")

    tmp = Path(tempfile.mkdtemp()) / "mix.wav"
    save(out, tmp)
    subprocess.run([sys.executable, str(ROOT / "voice_util.py"), "finalize", str(tmp), a.out], check=True)
    print(f"saved {a.out} ({len(out) / SR:.2f}s)")


if __name__ == "__main__":
    main()
