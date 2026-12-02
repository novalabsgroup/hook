"""Place per-line voice files on one timeline and level-match them.
python tools/dialog_mix.py plan.json OUT.wav
plan.json = {"total": 33.0, "lines": [{"who":"G","file":"...wav","at":0.15,"text":"..."}, ...]}
Each line is gain-matched to -16 LUFS-ish speech RMS (no compression, no EQ), then the
whole mix is brought to -14 LUFS with a peak ceiling of -1.5 dBFS. Writes 24-bit 48 kHz mono
and OUT.json (= the plan with each line's real end time) next to it."""
import json, sys
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

SR = 48000


def load(p):
    x, sr = sf.read(p, dtype="float64")
    if x.ndim > 1:
        x = x.mean(axis=1)
    if sr != SR:
        x = resample_poly(x, SR, sr)
    return x


def speech_rms(x):
    f = int(0.05 * SR)
    fr = np.array([np.sqrt(np.mean(x[i:i + f] ** 2) + 1e-12) for i in range(0, max(1, len(x) - f), f)])
    thr = np.max(fr) * 0.12
    v = fr[fr > thr]
    return float(np.sqrt(np.mean(v ** 2))) if len(v) else 1e-6


def lufs(x):
    try:
        import pyloudnorm as pyln
        return pyln.Meter(SR).integrated_loudness(x)
    except Exception:
        return 20 * np.log10(speech_rms(x)) - 3.0


def main(plan_path, out):
    plan = json.load(open(plan_path, encoding="utf-8"))
    total = int(plan["total"] * SR)
    mix = np.zeros(total)
    target = 10 ** (-20 / 20)
    for ln in plan["lines"]:
        x = load(ln["file"])
        x = x * (target / speech_rms(x)) * ln.get("gain", 1.0)
        a = int(ln["at"] * SR)
        b = min(total, a + len(x))
        mix[a:b] += x[: b - a]
        ln["end"] = round(ln["at"] + len(x) / SR, 3)
    g = 10 ** ((-14 - lufs(mix)) / 20)
    mix *= g
    pk = np.max(np.abs(mix))
    if pk > 10 ** (-1.5 / 20):
        mix *= 10 ** (-1.5 / 20) / pk
    sf.write(out, mix, SR, subtype="PCM_24")
    json.dump(plan, open(out.rsplit(".", 1)[0] + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"ok {out}  {total / SR:.2f}s  peak {20 * np.log10(np.max(np.abs(mix))):.1f} dBFS")


if __name__ == "__main__":
    main(*sys.argv[1:3])
