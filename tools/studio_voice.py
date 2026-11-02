"""Studio voice-over chain for Salah's DJI recordings, built on Spotify Pedalboard (no AI).

Layers, in the order a mixing engineer would stack them:
  0. de-click      mouth clicks / lip smacks (ffmpeg adeclick, on the way in)
  1. room denoise  spectral gating learned from the quietest half-second (noisereduce, classic DSP)
     pitch         optional, documentary only: a deeper, bigger voice (-1 semitone)
  2. clean-up      high-pass 80 Hz, noise gate (room and breaths between phrases)
  3. cut EQ        less chest boom (200 Hz) and boxiness (350 Hz); documentary also softens harsh 2.8 kHz
  4. leveler       gentle compressor that evens out loud/quiet words
  5. de-esser      dips the voice only while "س/ش" energy jumps (numpy sidechain)
  6. tone EQ       proximity low-shelf, warmth, presence (4.5 kHz), air shelf (10 kHz)
  7. multiband     3-band compressor (250 Hz / 4 kHz crossovers): steady body, steady clarity — the "radio" sound
  8. exciter       saturated top band blended underneath: sparkle without harsh EQ
  9. colour        parallel saturation, a little harmonic warmth under the dry voice
     space         optional, documentary only: a filtered hall blended far underneath (cinematic depth, not echo)
 10. limiter       safety ceiling, then 2-pass loudnorm to -14 LUFS for Instagram
Any free VST3 (TDR Nova, Kotelnikov, DC1A, T-De-Esser…) can be inserted with --vst PATH[:after_layer].

Output format follows the extension: .wav = 24-bit 48 kHz master (use this for the edit), .mp3 = 192 kbps preview.

Usage:
  python tools/studio_voice.py IN.wav OUT.wav [--preset pro|documentary|punchy|natural] [--tighten] [--vst C:/path/Plugin.vst3[:3]] [--layers-dir DIR]
  --tighten     shorten pauses longer than 0.45 s down to 0.32 s (energy-based, no STT)
  --layers-dir  also write the voice after each layer (to hear what each one does)
"""
import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg
import noisereduce
import numpy as np
from pedalboard import (
    Compressor, Distortion, Gain, HighShelfFilter, HighpassFilter, Limiter, LowShelfFilter, LowpassFilter, Mix,
    NoiseGate, PeakFilter, Pedalboard, PitchShift, Reverb, load_plugin,
)
from pedalboard.io import AudioFile
from scipy.signal import butter, sosfilt

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
SR = 48000

PRESETS = {
    # pro = punchy + room denoise, multiband, exciter, proximity (Salah's default since 2/11)
    "pro": dict(denoise=0.85, gate=-50, cut200=-3.5, cut350=-2.5, comp1=(-24, 3), proximity=2.5, warmth=1, presence=3,
                air=3, multiband=True, exciter=-17, sat_mix=-22, deess=0.6),
    # documentary = National Geographic-style narrator: deeper, warm, smooth, intimate, a hint of space.
    # No --tighten here: the narrator sound lives on calm pauses.
    "documentary": dict(denoise=0.85, pitch=-1, gate=-52, cut200=-1.5, cut350=-3, harsh=-2, comp1=(-27, 2.5),
                        comp1_time=(15, 160), proximity=3.5, warmth=1.5, presence=1.5, presence_f=3200, air=1.5,
                        air_f=12000, multiband=True, exciter=-26, sat_mix=-16, deess=0.75, space=-21),
    "punchy": dict(denoise=0, gate=-48, cut200=-3.5, cut350=-2, comp1=(-24, 3), proximity=0, warmth=1.5, presence=3,
                   air=3, multiband=False, exciter=None, sat_mix=-20, deess=0.5),
    "natural": dict(denoise=0.6, gate=-52, cut200=-2.5, cut350=-1.5, comp1=(-22, 2.5), proximity=1, warmth=1,
                    presence=1.5, air=1.5, multiband=False, exciter=None, sat_mix=-28, deess=0.4),
}


def lr4(x: np.ndarray, fc: float, kind: str) -> np.ndarray:
    """Linkwitz-Riley 4th-order band split (two 2nd-order Butterworths in series)."""
    sos = butter(2, fc, btype=kind, fs=SR, output="sos")
    return sosfilt(sos, sosfilt(sos, x, axis=-1), axis=-1).astype(np.float32)


def room_denoise(x: np.ndarray, amount: float) -> np.ndarray:
    hop = int(0.05 * SR)
    rms = np.array([np.sqrt((x[0][i:i + hop] ** 2).mean()) for i in range(0, x.shape[1] - hop, hop)])
    k = 10                                                # quietest 0.5 s window = room tone
    start = int(np.argmin(np.convolve(rms, np.ones(k), mode="valid"))) * hop
    noise = x[0][start:start + k * hop]
    y = noisereduce.reduce_noise(y=x[0], sr=SR, y_noise=noise, stationary=True, prop_decrease=amount, n_fft=2048)
    return y[None, :].astype(np.float32)


def de_ess(x: np.ndarray, amount: float) -> np.ndarray:
    """Broadband de-esser: dip the voice while the 5–10 kHz band is much louder than usual."""
    side = Pedalboard([HighpassFilter(5000), LowpassFilter(10000)])(x, SR)[0]
    win = int(0.004 * SR)
    env = np.sqrt(np.convolve(side ** 2, np.ones(win) / win, mode="same")) + 1e-9
    full = np.sqrt(np.convolve(x[0] ** 2, np.ones(win) / win, mode="same")) + 1e-9
    ratio = env / full
    thresh = np.percentile(ratio[full > full.max() * 0.05], 85)
    gain = np.clip(ratio / thresh, 1, None) ** (-amount)
    smooth = int(0.008 * SR)
    return (x * np.convolve(gain, np.ones(smooth) / smooth, mode="same")).astype(np.float32)


def multiband(x: np.ndarray) -> np.ndarray:
    low = lr4(x, 250, "low")
    rest = lr4(x, 250, "high")
    mid, high = lr4(rest, 4000, "low"), lr4(rest, 4000, "high")
    low = Pedalboard([Compressor(-26, 3, 12, 140), Gain(2)])(low, SR)
    mid = Pedalboard([Compressor(-22, 3, 5, 80), Gain(2.5)])(mid, SR)
    high = Pedalboard([Compressor(-30, 3.5, 2, 50), Gain(3)])(high, SR)
    return (low + mid + high).astype(np.float32)


def exciter(x: np.ndarray, level_db: float) -> np.ndarray:
    top = lr4(x, 3000, "high")
    sparkle = Pedalboard([Distortion(drive_db=18), HighpassFilter(3000), Gain(level_db)])(top, SR)
    return (x + sparkle).astype(np.float32)


def tighten(x: np.ndarray, max_gap=0.45, keep=0.32) -> np.ndarray:
    hop = int(0.01 * SR)
    frames = x[0][: len(x[0]) // hop * hop].reshape(-1, hop)
    db = 20 * np.log10(np.sqrt((frames ** 2).mean(axis=1)) + 1e-9)
    silent = db < db.max() - 42
    out, i, n = [], 0, len(silent)
    while i < n:
        j = i
        while j < n and silent[j] == silent[i]:
            j += 1
        a, b = i * hop, j * hop
        if silent[i] and (j - i) * 0.01 > max_gap and i > 0 and j < n:
            half = int(keep / 2 * SR)
            out += [x[:, a:a + half], x[:, b - half:b]]
        else:
            out.append(x[:, a:b])
        i = j
    return np.concatenate(out, axis=1)


def loudnorm_2pass(src: Path, out: Path, target=-14.0):
    """Measure integrated loudness, apply the exact gain, and catch the peaks with a true-peak limiter."""
    trim = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08"
    pre = f"{trim},areverse,{trim},areverse"
    codec = ["-c:a", "pcm_s24le"] if out.suffix.lower() == ".wav" else ["-b:a", "192k"]
    gain = 0.0
    for _ in range(3):  # the limiter shaves a little loudness, so re-measure and nudge
        log = subprocess.run([FFMPEG, "-hide_banner", "-i", src, "-af", f"{pre},volume={gain:.2f}dB,alimiter=limit=0.84:attack=1:release=50:level=disabled,ebur128",
                              "-f", "null", "-"], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
        measured = float(log.rsplit("I:", 1)[1].split("LUFS")[0])
        if abs(measured - target) < 0.15:
            break
        gain += target - measured
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", src, "-af", f"{pre},volume={gain:.2f}dB,alimiter=limit=0.84:attack=1:release=50:level=disabled",
                    "-ar", str(SR), "-ac", "1", *codec, out], check=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("--preset", choices=list(PRESETS), default="pro")
    p.add_argument("--tighten", action="store_true")
    p.add_argument("--vst", action="append", default=[], help="PATH.vst3[:after_layer_number]")
    p.add_argument("--layers-dir")
    a = p.parse_args()
    c = PRESETS[a.preset]
    out = Path(a.out)

    tmp = out.with_suffix(".in.wav")
    subprocess.run([FFMPEG, "-y", "-v", "error", "-i", a.src, "-af", "adeclick", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_f32le", tmp], check=True)
    with AudioFile(str(tmp)) as f:
        x = f.read(f.frames)
    tmp.unlink()

    layers = [
        ("1-room-denoise", (lambda v: room_denoise(v, c["denoise"])) if c["denoise"] else None),
        ("1b-pitch", Pedalboard([PitchShift(semitones=c["pitch"])]) if c.get("pitch") else None),
        ("2-cleanup", Pedalboard([HighpassFilter(80), NoiseGate(threshold_db=c["gate"], ratio=4, attack_ms=2, release_ms=180)])),
        ("3-cut-eq", Pedalboard([PeakFilter(200, c["cut200"], 1.1), PeakFilter(350, c["cut350"], 1.3),
                                 PeakFilter(2800, c.get("harsh", 0), 1.5)])),
        ("4-leveler", Pedalboard([Compressor(threshold_db=c["comp1"][0], ratio=c["comp1"][1],
                                             attack_ms=c.get("comp1_time", (6, 90))[0], release_ms=c.get("comp1_time", (6, 90))[1]), Gain(4)])),
        ("5-de-esser", lambda v: de_ess(v, c["deess"])),
        ("6-tone-eq", Pedalboard([LowShelfFilter(110, c["proximity"]), PeakFilter(120, c["warmth"], 0.9),
                                  PeakFilter(c.get("presence_f", 4500), c["presence"], 1.0), HighShelfFilter(c.get("air_f", 10000), c["air"])])),
        ("7-multiband", multiband if c["multiband"] else Pedalboard([Compressor(-16, 4, 2, 60), Gain(3)])),
        ("8-exciter", (lambda v: exciter(v, c["exciter"])) if c["exciter"] is not None else None),
        ("9-colour", Pedalboard([Mix([Gain(0), Pedalboard([Distortion(drive_db=12), Gain(c["sat_mix"])])])])),
        ("9b-space", Pedalboard([Mix([Gain(0), Pedalboard([
            HighpassFilter(300), LowpassFilter(5500),
            Reverb(room_size=0.55, damping=0.65, wet_level=1.0, dry_level=0.0, width=0.0),
            Gain(c["space"])])])]) if c.get("space") is not None else None),
        ("10-limiter", Pedalboard([Gain(3), Limiter(threshold_db=-2, release_ms=60)])),
    ]
    for spec in a.vst:
        path, _, after = spec.partition(":")
        layers.insert(int(after or 3), (f"vst-{Path(path).stem}", Pedalboard([load_plugin(path)])))

    out_dir = Path(a.layers_dir) if a.layers_dir else None
    if out_dir:
        out_dir.mkdir(parents=True, exist_ok=True)
    for name, step in layers:
        if step is None:
            continue
        x = step(x) if not isinstance(step, Pedalboard) else step(x, SR)
        print(f"  {name}")
        if out_dir:
            with AudioFile(str(out_dir / f"{name}.wav"), "w", SR, 1) as f:
                f.write(x)
    if a.tighten:
        before = x.shape[1] / SR
        x = tighten(x)
        print(f"  tightened pauses {before:.1f}s -> {x.shape[1] / SR:.1f}s")

    mid = out.with_suffix(".stage.wav")
    with AudioFile(str(mid), "w", SR, 1, bit_depth=32) as f:
        f.write(x)
    loudnorm_2pass(mid, out)
    mid.unlink()
    print(f"-> {out}")


if __name__ == "__main__":
    main()
