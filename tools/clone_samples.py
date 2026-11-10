"""Build clean training samples of Salah's voice for ElevenLabs Instant Voice Cloning.

  python tools/clone_samples.py [--extra 1] [--chunk 60] [--out audio/voice-clone/samples]

Takes every phone-recorder line that passed the strict word check (recordings/takes/*/session.json):
the chosen take + up to --extra other passed takes of the same line (different deliveries = more range).
Each take: declick (mouth clicks) -> HPF 70 Hz -> trim silent edges. NO compressor, NO EQ, NO denoise,
NO isolator: the clone copies whatever processing it hears, so it must learn the dry voice.
Takes are joined with 0.5 s of silence into ~--chunk second files, each set to the same speech level,
written as 24-bit 48 kHz mono WAV.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from voice_util import FF, SR, declick  # noqa: E402
from pedalboard import HighpassFilter, Pedalboard  # noqa: E402
from pedalboard.io import AudioFile  # noqa: E402


def load(path: Path) -> np.ndarray:
    raw = subprocess.run([FF, "-v", "error", "-i", str(path), "-af", "adeclick=window=40:overlap=75:threshold=3",
                          "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, np.float32).copy()[None, :]


def frame_db(x: np.ndarray, hop: int) -> np.ndarray:
    n = x.shape[1] // hop
    fr = x[0][: n * hop].reshape(n, hop)
    return 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)


def trim(x: np.ndarray) -> np.ndarray:
    hop = int(0.01 * SR)
    db = frame_db(x, hop)
    on = np.where(db > db.max() - 35)[0]
    a = max(0, (on[0] - 8) * hop)          # 80 ms before the first word
    b = min(x.shape[1], (on[-1] + 15) * hop)  # 150 ms after the last
    y = x[:, a:b].copy()
    f = int(0.01 * SR)
    y[0, :f] *= np.linspace(0, 1, f)
    y[0, -f:] *= np.linspace(1, 0, f)
    return y


def speech_level(x: np.ndarray) -> tuple[float, float]:
    db = frame_db(x, int(0.02 * SR))
    loud = db[db > db.max() - 20]
    quiet = np.sort(db)[: max(1, len(db) // 10)]
    return float(np.mean(loud)), float(np.mean(quiet))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--extra", type=int, default=1)
    p.add_argument("--chunk", type=float, default=60)
    p.add_argument("--out", default="audio/voice-clone/samples")
    p.add_argument("--session", default="*", help="recordings/takes/<NAME> folder(s), glob (default: all)")
    p.add_argument("--any-chosen", action="store_true",
                   help="also use the chosen take of lines that failed the word check (STT spelling misses "
                        "like «style», «50%%», «لسه» — the voice is fine for training)")
    p.add_argument("--skip", default="", help="line numbers to leave out, e.g. 26,36")
    p.add_argument("--keep-dynamics", action="store_true",
                   help="one gain for everything instead of levelling each take: keeps whisper quiet and "
                        "excitement loud, so the clone learns the emotional range")
    a = p.parse_args()
    skip = {int(n) for n in a.skip.split(",") if n.strip()}

    picks = []
    for s in sorted((ROOT / "recordings/takes").glob(f"{a.session}/session.json")):
        j = json.loads(s.read_text(encoding="utf-8"))
        for li, line in enumerate(j["lines"], 1):
            if li in skip:
                continue
            ok = [t["file"] for t in line["takes"] if t.get("pass") and (s.parent / t["file"]).exists()]
            if not ok and a.any_chosen and line.get("chosen") and (s.parent / line["chosen"]).exists():
                ok = [line["chosen"]]
            if not ok:
                continue
            ch = line.get("chosen") if line.get("chosen") in ok else ok[-1]
            others = [f for f in reversed(ok) if f != ch][: a.extra]
            picks += [s.parent / f for f in [ch, *others]]

    hpf = Pedalboard([HighpassFilter(70)])
    clips = []
    for f in picks:
        y = trim(declick(load(f)))
        y = hpf(y, SR)
        lvl, floor = speech_level(y)
        clips.append((f, y, lvl, floor))
        print(f"{f.parent.name}/{f.name}: {y.shape[1] / SR:4.1f}s speech {lvl:5.1f} dB floor {floor:5.1f} dB")

    out = ROOT / a.out
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("salah-*.wav"):
        old.unlink()
    gap = np.zeros((1, int(0.5 * SR)), np.float32)
    target = -20.0
    mean_lvl = float(np.mean([c[2] for c in clips]))
    chunks, cur, dur = [], [], 0.0
    for f, y, lvl, _ in clips:
        cur += [y * 10 ** ((target - (mean_lvl if a.keep_dynamics else lvl)) / 20), gap]
        dur += y.shape[1] / SR + 0.5
        if dur >= a.chunk:
            chunks.append(cur)
            cur, dur = [], 0.0
    if cur:
        chunks.append(cur)
    total = 0.0
    for i, parts in enumerate(chunks, 1):
        y = np.concatenate(parts, axis=1)
        pk = np.abs(y).max()
        if pk > 0.89:
            y *= 0.89 / pk
        path = out / f"salah-{i:02d}.wav"
        with AudioFile(str(path), "w", SR, 1, bit_depth=24) as fh:
            fh.write(y.astype(np.float32))
        total += y.shape[1] / SR
        print(f"-> {path.relative_to(ROOT)} {y.shape[1] / SR:.1f}s")
    print(f"{len(picks)} takes, {len(chunks)} files, {total / 60:.2f} min, "
          f"median floor {np.median([c[3] - c[2] for c in clips]):.1f} dB below speech")


if __name__ == "__main__":
    main()
