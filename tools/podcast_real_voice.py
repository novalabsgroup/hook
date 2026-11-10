"""Podcast D on Salah's REAL (room-recorded) voice: light room denoise first, D chain, then a speech-keyed
downward expander so the parallel compression doesn't lift room tone in the pauses. Timing unchanged."""
import sys
from pathlib import Path
import numpy as np, soundfile as sf
sys.path.insert(0, r"C:\Users\LAPTOP PC WORLD\Desktop\hook\tools")
from studio_voice import room_denoise  # noqa
import importlib.util
spec = importlib.util.spec_from_file_location("pv", r"C:\Users\LAPTOP PC WORLD\Desktop\hook\tools\podcast_voice.py")

src, out = Path(sys.argv[1]), Path(sys.argv[2])
denoise = float(sys.argv[3]) if len(sys.argv) > 3 else 60
duck_db = float(sys.argv[4]) if len(sys.argv) > 4 else -14

# podcast_voice runs its versions at import, so re-implement the call with its functions via exec of the defs only
code = Path(spec.origin).read_text(encoding="utf-8").split("VERSIONS = {")[0]
code = code.replace("src, outdir = Path(sys.argv[1]), Path(sys.argv[2])", "").replace("outdir.mkdir(parents=True, exist_ok=True)", "")
code = code.replace('x, sr = sf.read(src, dtype="float32")\nassert sr == SR\nx = x[None, :] if x.ndim == 1 else x.T', "")
g = {}
exec(code, g)
to_lufs = None
exec(Path(spec.origin).read_text(encoding="utf-8").split("def to_lufs")[1].split("for name, cfg")[0].join(["def to_lufs", ""]), g)

x, sr = sf.read(src, dtype="float32")
x = x if x.ndim == 1 else x[:, 0]
SR = g["SR"]
assert sr == SR
clean = room_denoise(x[None, :], denoise) if denoise > 0 else x[None, :]
clean = np.asarray(clean, dtype=np.float32).reshape(1, -1)[:, : len(x)]

D = dict(prox=3.0, mud=2.5, presence=3.0, top=0.0, comp_ratio=5, para_db=-10, tape=8, air=1.5)
y = g["podcast"](clean.copy(), **D)[0]

# speech-keyed expander: envelope from the clean input (before compression, so the gap/speech contrast is real)
k = int(SR * 0.02)
env = np.sqrt(np.convolve(clean[0] ** 2, np.ones(k) / k, mode="same"))
envdb = 20 * np.log10(env + 1e-9)
speech = np.percentile(envdb, 90)
thr = speech - float(sys.argv[5]) if len(sys.argv) > 5 else speech - 26
gain_db = np.clip((envdb - thr) * 1.5, duck_db, 0)  # 1:2.5-ish below threshold, floor at duck_db
# smooth: fast open (5 ms), slow close (80 ms)
gs = np.empty_like(gain_db); a_open, a_close = np.exp(-1 / (SR * 0.005)), np.exp(-1 / (SR * 0.08)); cur = gain_db[0]
for i, v in enumerate(gain_db):
    a = a_open if v > cur else a_close
    cur = a * cur + (1 - a) * v
    gs[i] = cur
la = int(SR * 0.04)  # look-ahead: open 40 ms before the word so soft onsets (ع، ه) survive
gs = np.concatenate([np.maximum.accumulate(gs[::-1])[::-1][:0], np.array([gs[i:i + la].max() if False else 0 for i in []])]) if False else np.maximum(gs, np.concatenate([gs[la:], np.full(la, gs[-1])]))
y = y * (10 ** (gs / 20))
tmp = out.with_suffix(".tmp.wav")
sf.write(tmp, y, SR, subtype="FLOAT")
g["to_lufs"](tmp, out)
tmp.unlink()
print("ok", out)
