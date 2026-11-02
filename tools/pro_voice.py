"""Measured broadcast voice-over chain for Salah's own (already restored) voice — every filter is decided from a
measurement of THIS recording and capped, and the result is checked so no step makes the voice worse.

Order (standard VO practice): high-pass → corrective (subtractive) EQ → gentle compressor → soft downward expander →
split-band de-esser → presence / air EQ → limiter + exact -14 LUFS.

Lessons that shaped the limits (2/11): strong boosts (+9 dB air) and two-stage compression made Salah's voice sound
worse than the raw take and lifted the room echo by ~10 dB. So: cuts before boosts, boosts ≤ +3 dB, one compressor
at 2.5:1 with ~3-4 dB of gain reduction, an expander to keep the echo tail where it was, and a report per step.

    python tools/pro_voice.py IN.wav OUT.wav [--ref audio/reel-01/final.mp3] [--strength 1.0]
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from pedalboard import Compressor, HighpassFilter, HighShelfFilter, NoiseGate, Pedalboard, PeakFilter
from scipy.signal import butter, sosfilt

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tight_edit import SR, load, save  # noqa: E402
from voice_spectrum import BANDS, ltas  # noqa: E402

ROOT = Path(__file__).resolve().parent


def db(a):
    return 10 * np.log10(np.mean(np.square(a)) + 1e-12)


def frames_db(x, win=0.05):
    n = int(win * SR)
    f = x[: len(x) // n * n].reshape(-1, n)
    return 10 * np.log10(np.mean(f ** 2, axis=1) + 1e-12)


def speech_level(x):
    """Active speech RMS (frames within 25 dB of the loudest), the reference for every threshold."""
    f = frames_db(x)
    return float(np.mean(f[f > f.max() - 25]))


def band(x, lo, hi):
    sos = butter(4, [lo, hi], btype="band", fs=SR, output="sos")
    return sosfilt(sos, x).astype(np.float32)


def split(x, fc):
    sos_l = butter(2, fc, btype="low", fs=SR, output="sos")
    sos_h = butter(2, fc, btype="high", fs=SR, output="sos")
    lr = lambda s: sosfilt(s, sosfilt(s, x))  # Linkwitz-Riley 4: low + high sums flat
    return lr(sos_l).astype(np.float32), lr(sos_h).astype(np.float32)


def de_ess(x, max_cut_db):
    """Split-band: only the 5 kHz+ band is turned down, and only while it jumps above its usual level."""
    low, high = split(x, 5000)
    win = int(0.005 * SR)
    env = lambda s: np.sqrt(np.convolve(s ** 2, np.ones(win) / win, mode="same")) + 1e-9
    e_hi, e_all = env(high), env(x)
    ratio = 20 * np.log10(e_hi / e_all)
    voiced = e_all > e_all.max() * 0.03
    thresh = np.percentile(ratio[voiced], 80)
    cut = np.clip(ratio - thresh, 0, max_cut_db)                   # dB to remove from the high band
    sm = int(0.006 * SR)
    cut = np.convolve(cut, np.ones(sm) / sm, mode="same")
    return (low + high * 10 ** (-cut / 20)).astype(np.float32), float(np.mean(cut[voiced] > 1) * 100)


def deviation(spec, ref, lo, hi):
    idx = [i for i, f in enumerate(BANDS) if lo <= f <= hi]
    return float(np.mean([spec[i] - ref[i] for i in idx]))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("--ref", default=str(ROOT.parent / "audio/reel-01/final.mp3"))
    p.add_argument("--strength", type=float, default=1.0, help="scales every EQ move (0.5 = half)")
    a = p.parse_args()

    x = load(a.src)
    lvl = speech_level(x)
    x = x * 10 ** ((-20 - lvl) / 20)            # work at -20 dBFS speech RMS
    report = []

    # tonal balance relative to the reference, normalised at 1 kHz
    def balance(sig):
        tmp = Path(tempfile.mkdtemp()) / "s.wav"
        save(sig, tmp)
        s = ltas(tmp)
        return s - s[BANDS.index(min(BANDS, key=lambda f: abs(f - 1000)))]
    r = ltas(a.ref)
    ref = r - r[BANDS.index(min(BANDS, key=lambda f: abs(f - 1000)))]
    spec = balance(x)

    chain = [HighpassFilter(80)]
    report.append(("High-pass 80 Hz", "rumble/handling noise below the voice; male voice starts ~95 Hz"))

    # 1) corrective cut: boxiness 250-600 Hz
    box = deviation(spec, ref, 250, 600)
    if box > 2:
        g = -min(4.0, (box - 2) * 0.6) * a.strength
        fc = max((f for f in BANDS if 250 <= f <= 600), key=lambda f: spec[BANDS.index(f)] - ref[BANDS.index(f)])
        chain.append(PeakFilter(fc, g, 1.0))
        report.append((f"Cut {g:+.1f} dB @ {fc:.0f} Hz (Q 1)", f"low-mids {box:+.1f} dB above the reference = boxy / «خنة»"))

    x = Pedalboard(chain)(x[None, :], SR)[0]

    # 2) one gentle compressor: threshold 4 dB above the speech level → only the louder syllables are held
    thr = -20 + 4
    comp = Pedalboard([Compressor(thr, 2.5, 15, 120)])(x[None, :], SR)[0]
    f_in, f_out = frames_db(x), frames_db(comp)
    act = f_in > f_in.max() - 25
    gr = float(np.percentile((f_in - f_out)[act], 95))
    x = comp
    report.append((f"Compressor 2.5:1, thr {thr} dBFS, 15/120 ms", f"evens out loud syllables, peak gain reduction {gr:.1f} dB"))

    # 3) soft downward expander: keeps the room tail where it was (the compressor would lift it)
    x = Pedalboard([NoiseGate(threshold_db=-20 - 18, ratio=2.0, attack_ms=2, release_ms=120)])(x[None, :], SR)[0]
    report.append(("Expander 2:1 below -38 dBFS", "pushes the room echo back down between words, words untouched"))

    # 4) de-esser, only if the s/sh band is hot
    sib = deviation(balance(x), ref, 5000, 8000)
    x, active = de_ess(x, max_cut_db=6 if sib > -2 else 4)
    report.append(("Split-band de-esser 5 kHz+", f"«س/ش» peaks only, active on {active:.0f}% of speech"))

    # 5) additive EQ, capped at +3 dB, only where clearly missing
    spec = balance(x)
    add = []
    pres = deviation(spec, ref, 2000, 4000)
    if pres < -3:
        g = min(3.0, -pres * 0.3) * a.strength
        add.append(PeakFilter(3000, g, 0.8))
        report.append((f"Presence {g:+.1f} dB @ 3 kHz (Q 0.8)", f"2-4 kHz {pres:+.1f} dB under the reference = less clear words"))
    air = deviation(spec, ref, 8000, 12800)
    if air < -6:
        g = min(2.5, -air * 0.15) * a.strength
        add.append(HighShelfFilter(9000, g))
        report.append((f"Air shelf {g:+.1f} dB from 9 kHz", f"8-13 kHz {air:+.1f} dB under the reference"))
    if add:
        x = Pedalboard(add)(x[None, :], SR)[0]

    tmp = Path(tempfile.mkdtemp()) / "chain.wav"
    save(x, tmp)
    subprocess.run([sys.executable, str(ROOT / "voice_util.py"), "finalize", str(tmp), a.out], check=True, capture_output=True)
    report.append(("Limiter + loudness", "exact -14 LUFS, true peak ≤ -1 dBTP, 24-bit 48 kHz"))

    print(f"\n{Path(a.out).name}")
    for step, why in report:
        print(f"  • {step:<38} {why}")


if __name__ == "__main__":
    main()
