"""Clean podcast sound for the CLONE voice (Salah 10/11: «فيها وشة او غباش خلف الصوت»).

  python tools/clone_polish.py IN.wav OUT.wav [--denoise 0.75] [--hpf 85] [--duck -30] [--no-tape]

Why: the clone reproduces the room tone of its training samples (a low hum + a little hiss, ~-50 dB) and
podcast D's parallel compression lifts it ~10 dB, so it is heard as haze behind the voice.
Chain: HPF (rumble) -> spectral denoise with a noise profile taken from the quiet NON-silent frames
(stitched files have digital-zero gaps, so the usual «quietest 0.5 s» profile would be empty)
-> podcast D (same settings, tape grain optional) -> speech-keyed downward expander so nothing is lifted
between words -> exact -14 LUFS, 24-bit 48 kHz WAV. Timing unchanged.
"""
import argparse
import subprocess
from pathlib import Path

import noisereduce
import numpy as np
import soundfile as sf
from pedalboard import HighpassFilter, Pedalboard

HERE = Path(__file__).resolve().parent
SR = 48000

# reuse podcast_voice's chain without running its versions
_src = (HERE / "podcast_voice.py").read_text(encoding="utf-8")
_defs = _src.split("VERSIONS = {")[0]
for cut in ("src, outdir = Path(sys.argv[1]), Path(sys.argv[2])", "outdir.mkdir(parents=True, exist_ok=True)",
            'x, sr = sf.read(src, dtype="float32")\nassert sr == SR\nx = x[None, :] if x.ndim == 1 else x.T'):
    _defs = _defs.replace(cut, "")
G: dict = {}
exec(_defs, G)
exec("def to_lufs" + _src.split("def to_lufs")[1].split("for name, cfg")[0], G)
D = dict(prox=3.0, mud=2.5, presence=3.0, top=0.0, comp_ratio=5, para_db=-10, tape=8, air=1.5)


def frames_db(x, hop):
    n = len(x) // hop
    fr = x[: n * hop].reshape(n, hop)
    return fr, 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-12)


def noise_profile(x):
    hop = int(0.02 * SR)
    fr, db = frames_db(x, hop)
    speech = np.percentile(db[db > -100], 90)
    quiet = fr[(db > -100) & (db < speech - 32)]
    if len(quiet) < 15:                      # fall back: the quietest 15 non-silent frames
        idx = np.argsort(np.where(db > -100, db, 99))[:15]
        quiet = fr[idx]
    return quiet.reshape(-1), speech


def expander(clean, y, duck_db, below):
    k = int(SR * 0.02)
    env = np.sqrt(np.convolve(clean ** 2, np.ones(k) / k, mode="same"))
    envdb = 20 * np.log10(env + 1e-9)
    thr = np.percentile(envdb[envdb > -100], 90) - below
    gain_db = np.clip((envdb - thr) * 1.5, duck_db, 0)
    gs = np.empty_like(gain_db)
    a_open, a_close = np.exp(-1 / (SR * 0.005)), np.exp(-1 / (SR * 0.08))
    cur = gain_db[0]
    for i, v in enumerate(gain_db):
        a = a_open if v > cur else a_close
        cur = a * cur + (1 - a) * v
        gs[i] = cur
    la = int(SR * 0.04)                      # open 40 ms early so soft onsets (ع، ه) survive
    gs = np.maximum(gs, np.concatenate([gs[la:], np.full(la, gs[-1])]))
    return y * 10 ** (gs / 20)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src"); p.add_argument("out")
    p.add_argument("--denoise", type=float, default=0.75, help="0..1 noisereduce prop_decrease")
    p.add_argument("--hpf", type=float, default=85)
    p.add_argument("--duck", type=float, default=-30, help="max gain cut between words (dB)")
    p.add_argument("--below", type=float, default=28, help="expander threshold = speech level minus this")
    p.add_argument("--no-tape", action="store_true", help="drop D's tape grain (it adds texture = haze)")
    a = p.parse_args()

    x, sr = sf.read(a.src, dtype="float64")
    x = x if x.ndim == 1 else x[:, 0]
    if sr != SR:
        raw = subprocess.run([G["FF"], "-v", "error", "-i", a.src, "-ac", "1", "-ar", str(SR), "-f", "f64le", "-"],
                             capture_output=True, check=True).stdout
        x = np.frombuffer(raw, np.float64).copy()
    x = Pedalboard([HighpassFilter(a.hpf)])(x[None, :].astype(np.float32), SR)[0].astype(np.float64)
    noise, _ = noise_profile(x)
    clean = x
    if a.denoise > 0:
        clean = noisereduce.reduce_noise(y=x, sr=SR, y_noise=noise, stationary=True,
                                         prop_decrease=a.denoise, n_fft=2048)[: len(x)]
    cfg = dict(D, tape=0 if a.no_tape else D["tape"])
    y = G["podcast"](clean[None, :].astype(np.float32).copy(), **cfg)[0].astype(np.float64)
    y = expander(clean, y, a.duck, a.below)
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".tmp.wav")
    sf.write(tmp, y, SR, subtype="FLOAT")
    G["to_lufs"](tmp, out)
    tmp.unlink()
    print("ok", out)


if __name__ == "__main__":
    main()
