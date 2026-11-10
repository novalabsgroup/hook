# Usage: python tools/podcast_voice.py IN.wav OUT_DIR  -> OUT_DIR/{A,B,C,D}*.wav. Salah approved D «إذاعي واضح» (9/11).
"""Podcast-mic sound for Salah's clone voice: NO pitch change. Close-mic proximity warmth, dense compression,
smooth top, a little tape texture. Timing identical (no trim)."""
import subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
import imageio_ffmpeg
from pedalboard import (Pedalboard, LowShelfFilter, PeakFilter, HighShelfFilter, HighpassFilter, LowpassFilter,
                        Compressor, Distortion, Gain, Limiter)

FF = imageio_ffmpeg.get_ffmpeg_exe()
SR = 48000
src, outdir = Path(sys.argv[1]), Path(sys.argv[2])
outdir.mkdir(parents=True, exist_ok=True)
x, sr = sf.read(src, dtype="float32")
assert sr == SR
x = x[None, :] if x.ndim == 1 else x.T


def de_ess(sig, amount_db):
    """Split-band: duck 5.5-10 kHz only when it's hot."""
    hi = Pedalboard([HighpassFilter(5500)])(sig, SR)
    lo = sig - hi
    hi = Pedalboard([Compressor(threshold_db=-34, ratio=5, attack_ms=1, release_ms=40), Gain(-amount_db * 0.2)])(hi, SR)
    return lo + hi


def podcast(sig, prox, mud, presence, top, comp_ratio, para_db, tape, air=0.0):
    sig = Pedalboard([
        HighpassFilter(65),
        LowShelfFilter(150, prox, 0.8),          # proximity effect: mouth close to the mic
        PeakFilter(380, -mud, 1.3),               # remove boxiness so the warmth stays clean
        PeakFilter(3200, presence, 0.9),          # dynamic-mic presence bump
        HighShelfFilter(9500, top, 0.7),          # smooth, not bright
        HighShelfFilter(14000, air, 0.7),
    ])(sig, SR)
    # broadcast-style serial compression: fast catcher + slow body
    main = Pedalboard([Compressor(threshold_db=-20, ratio=comp_ratio, attack_ms=4, release_ms=70),
                       Compressor(threshold_db=-26, ratio=2.0, attack_ms=25, release_ms=250)])(sig, SR)
    # parallel (NY) compression: brings up the small details, breath and grain -> intimate "in your ear"
    if para_db is not None:
        smash = Pedalboard([Compressor(threshold_db=-38, ratio=10, attack_ms=1, release_ms=60),
                            LowpassFilter(9000), Gain(para_db)])(sig, SR)
        main = main + smash
    if tape:  # tape/tube grain mixed in parallel, low-mids only
        grain = Pedalboard([LowpassFilter(5000), Distortion(drive_db=tape), LowpassFilter(6000), Gain(-tape - 14)])(main, SR)
        main = main + grain
    main = de_ess(main, 6)
    return Pedalboard([Limiter(threshold_db=-2, release_ms=60)])(main, SR)


VERSIONS = {
    "A - بودكاست دافي": dict(prox=4.0, mud=2.0, presence=1.5, top=-1.5, comp_ratio=4, para_db=-12, tape=0),
    "B - بودكاست + خشونة خفيفة": dict(prox=4.5, mud=2.0, presence=2.0, top=-1.5, comp_ratio=4, para_db=-9, tape=14),
    "C - بودكاست قريب جداً": dict(prox=6.0, mud=2.5, presence=2.5, top=-2.0, comp_ratio=5, para_db=-7, tape=10),
    "D - إذاعي واضح": dict(prox=3.0, mud=2.5, presence=3.0, top=0.0, comp_ratio=5, para_db=-10, tape=8, air=1.5),
}


def to_lufs(tmp: Path, out: Path, target=-14.0):
    gain = 0.0
    for _ in range(3):
        log = subprocess.run([FF, "-hide_banner", "-i", tmp, "-af",
                              f"volume={gain:.2f}dB,alimiter=limit=0.84:attack=1:release=50:level=disabled,ebur128",
                              "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
        m = float(log.rsplit("I:", 1)[1].split("LUFS")[0])
        if abs(m - target) < 0.15:
            break
        gain += target - m
    subprocess.run([FF, "-y", "-v", "error", "-i", tmp, "-af",
                    f"volume={gain:.2f}dB,alimiter=limit=0.84:attack=1:release=50:level=disabled",
                    "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s24le", out], check=True)


for name, cfg in VERSIONS.items():
    y = podcast(x.copy(), **cfg)
    tmp = outdir / "_tmp.wav"
    sf.write(tmp, y.T, SR, subtype="FLOAT")
    to_lufs(tmp, outdir / f"{name}.wav")
    tmp.unlink()
