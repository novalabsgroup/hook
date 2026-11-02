"""Long-term speech spectrum in 1/3-octave bands, and the EQ curve that makes one voice match another.

    python tools/voice_spectrum.py SALAH.wav audio/reel-01/final.mp3   -> band levels + suggested EQ correction

Diagnoses tone problems in a recording: a hump at 630-800 Hz = nasal "خنة"; nothing above ~8 kHz = the mic
captured at 16 kHz (headset / Bluetooth "call" mode). `match_curve` can feed ffmpeg `firequalizer` to EQ-match a voice.
"""
import subprocess, sys
import numpy as np
import imageio_ffmpeg

FF = imageio_ffmpeg.get_ffmpeg_exe()
SR = 48000
BANDS = [100 * 2 ** (i / 3) for i in range(0, 22)]  # 100 Hz .. ~10 kHz


def load(path):
    raw = subprocess.run([FF, "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def ltas(path, n=4096):
    """Average power spectrum over voiced frames only (louder than -35 dB below the loudest frame)."""
    x = load(path)
    hop = n // 2
    win = np.hanning(n)
    frames = np.lib.stride_tricks.sliding_window_view(x, n)[::hop] * win
    energy = 10 * np.log10((frames ** 2).mean(1) + 1e-12)
    spec = np.abs(np.fft.rfft(frames[energy > energy.max() - 35], axis=1)) ** 2
    freqs = np.fft.rfftfreq(n, 1 / SR)
    p = spec.mean(0)
    out = []
    for fc in BANDS:
        lo, hi = fc / 2 ** (1 / 6), fc * 2 ** (1 / 6)
        out.append(10 * np.log10(p[(freqs >= lo) & (freqs < hi)].mean() + 1e-20))
    return np.array(out)


def match_curve(src, ref, limit=8.0, amount=1.0):
    """dB correction per band so `src` gets the tonal balance of `ref` (level-independent, smoothed, clamped)."""
    d = ltas(ref) - ltas(src)
    d = np.convolve(np.pad(d, 1, mode="edge"), [0.25, 0.5, 0.25], mode="valid")  # smooth neighbouring bands
    d -= np.median(d)                                                           # tone only, not loudness
    return np.clip(d * amount, -limit, limit)


if __name__ == "__main__":
    a, b = ltas(sys.argv[1]), ltas(sys.argv[2])
    c = match_curve(sys.argv[1], sys.argv[2])
    off = np.median(b - a)
    print(f"{'Hz':>6} {'src':>7} {'ref':>7} {'diff':>6} {'eq':>6}")
    for f, x, y, e in zip(BANDS, a, b, c):
        print(f"{f:6.0f} {x + off:7.1f} {y:7.1f} {y - x - off:6.1f} {e:6.1f}")
