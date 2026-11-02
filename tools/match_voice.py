"""Clear voice-over from Salah's own recording by matching the tone of a reference voice (Khaled by default).

Measured 2/11 on the DJI phone takes: +6-9 dB of boom at 200-400 Hz, -7 dB at 2.5 kHz and -18 dB of air at 10 kHz
compared with Khaled — that is what made every preset sound muddy / "مو صافي". This tool measures the gap and EQs it
away instead of guessing filter settings.

Chain: declick -> [Voice Isolator] -> highpass -> light 2:1 compression -> expander -> measured match-EQ -> optional
low warmth -> de-ess -> limiter -> exact -14 LUFS, 24-bit 48 kHz WAV.

Echo lesson (2/11): the old two-stage 3:1 + 4:1 compression lifted the room echo after each word from -27 dB to
-18 dB under the word — on a phone it sounded like an empty room. Light 2:1 + an expander (gate -36 dB, 6:1,
60 ms release) leaves the tail at about -45 dB. Measure with: python tools/match_voice.py --tail FILE...

    python tools/match_voice.py IN.wav OUT.wav [--amount 1.0] [--warmth 0] [--ref audio/reel-01/final.mp3]
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from pedalboard import Compressor, HighpassFilter, NoiseGate, Pedalboard

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voice_spectrum import BANDS, match_curve  # noqa: E402
from tight_edit import SR, load, save  # noqa: E402

FF = imageio_ffmpeg.get_ffmpeg_exe()
ROOT = Path(__file__).resolve().parent
# ffmpeg's deesser blows up once its input passes 0 dBFS, so it runs 24 dB lower
DEESS = "volume=-24dB,deesser=i={i}:m=0.5,volume=24dB"


def ff(*args):
    r = subprocess.run([FF, "-hide_banner", "-y", "-v", "error", *args], capture_output=True, text=True, encoding="utf-8", errors="replace")
    if r.returncode:
        sys.exit(r.stderr[-800:])


def rms_db(a):
    return 10 * np.log10(np.mean(a ** 2) + 1e-12)


def report_tail(files):
    """Echo tail: level 60-200 ms after each sentence-end word, relative to the word (dB). Lower = drier."""
    import eleven
    ws = [w for w in eleven.transcribe(files[0])["words"] if w.get("type") == "word"]
    ends = [w for w, n in zip(ws, ws[1:]) if n["start"] - w["end"] > 0.15]
    for f in files:
        x = load(f)
        vals = [rms_db(x[int((w["end"] + 0.06) * SR):int((w["end"] + 0.2) * SR)]) - rms_db(x[int(w["start"] * SR):int(w["end"] * SR)]) for w in ends]
        print(f"{Path(f).name:<40} echo tail {np.mean(vals):6.1f} dB")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("--ref", default=str(ROOT.parent / "audio/reel-01/final.mp3"))
    p.add_argument("--amount", type=float, default=1.0, help="how much of the measured EQ gap to correct (0-1)")
    p.add_argument("--warmth", type=float, default=0.0, help="dB of low shelf (150 Hz) added back after matching")
    p.add_argument("--no-declick", action="store_true")
    p.add_argument("--isolate", action="store_true", help="ElevenLabs Voice Isolator first (~1000 chars/min; removes room)")
    p.add_argument("--tail", nargs="+", metavar="FILE", help="only report the echo tail of these files")
    a = p.parse_args() if "--tail" not in sys.argv else p.parse_args(["x", "y", *sys.argv[1:]])
    if a.tail:
        return report_tail(a.tail)

    tmp = Path(tempfile.mkdtemp())
    src = Path(a.src)
    if not a.no_declick:
        dc = tmp / "declick.wav"
        subprocess.run([sys.executable, str(ROOT / "voice_util.py"), "declick", str(src), str(dc)], check=True)
        src = dc

    if a.isolate:
        iso = tmp / "iso.mp3"
        subprocess.run([sys.executable, str(ROOT / "eleven.py"), "isolate", str(src), "--out", str(iso)], check=True)
        src = iso

    x = load(src)
    x = x * 10 ** ((-23 - rms_db(x[np.abs(x) > 1e-3])) / 20)  # speech at about -23 dBFS RMS, so thresholds fit any take
    x = Pedalboard([HighpassFilter(80), Compressor(-24, 2.0, 10, 140),
                    NoiseGate(threshold_db=-36, ratio=6, attack_ms=1, release_ms=60)])(x[None, :], SR)[0]
    comp = tmp / "comp.wav"
    save(x, comp)

    curve = match_curve(comp, a.ref, limit=9, amount=a.amount)
    print("match EQ:", " ".join(f"{f:.0f}:{g:+.1f}" for f, g in zip(BANDS, curve)))
    entries = ";".join(f"entry({f:.0f},{g:.1f})" for f, g in zip(BANDS, curve))
    chain = [f"firequalizer=gain_entry='{entries}'"]
    if a.warmth:
        chain.append(f"bass=g={a.warmth}:f=150:w=0.7")
    chain += [DEESS.format(i=0.35), "alimiter=limit=0.5:attack=3:release=60:level=0"]
    shaped = tmp / "shaped.wav"
    ff("-i", str(comp), "-af", ",".join(chain), "-c:a", "pcm_f32le", str(shaped))

    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(ROOT / "voice_util.py"), "finalize", str(shaped), str(out)], check=True)
    print("saved", out)


if __name__ == "__main__":
    main()
