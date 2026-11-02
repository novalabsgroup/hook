"""How much a processed file changed the voice compared with the raw take (tone only, level-independent).

    python tools/voice_change.py RAW.wav A.wav B.wav ...

Prints the RMS difference of the 1/3-octave speech spectrum (100 Hz-6.4 kHz, normalised at 1 kHz) in dB.
~1 dB = same voice, light polish; 2-3 dB = noticeably coloured; >3 dB = "my voice changed" (Salah, 2/11, on the
Resemble Enhance versions).
"""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voice_spectrum import BANDS, ltas  # noqa: E402

idx = [i for i, f in enumerate(BANDS) if 100 <= f <= 6500]
k = BANDS.index(min(BANDS, key=lambda f: abs(f - 1000)))


def shape(p):
    s = ltas(p)
    return s - s[k]


raw = shape(sys.argv[1])
for p in sys.argv[2:]:
    d = shape(p) - raw
    print(f"{Path(p).name:<48} change {np.sqrt(np.mean(d[idx] ** 2)):4.1f} dB   (max {np.max(np.abs(d[idx])):4.1f} dB)")
