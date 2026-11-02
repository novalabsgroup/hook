"""Helpers the Nova Studio voice panel (board-app) calls on the server side.

  python tools/voice_util.py denoise SRC OUT AMOUNT     # room-tone spectral denoise (no AI), mono 32-bit float WAV
  python tools/voice_util.py declick SRC OUT [DEPTH_DB] # lip smacks / mouth clicks out (run BEFORE any compression)
  python tools/voice_util.py finalize SRC OUT           # exact -14 LUFS + true-peak limiter, 24-bit 48 kHz WAV
  python tools/voice_util.py preview SRC OUT.m4a        # AAC copy the phone can play
"""
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from studio_voice import SR, loudnorm_2pass, room_denoise  # noqa: E402
from pedalboard.io import AudioFile  # noqa: E402

FF = imageio_ffmpeg.get_ffmpeg_exe()


def read_mono(src: Path, out: Path, af: str | None = None) -> np.ndarray:
    tmp = out.with_suffix(".in.wav")
    subprocess.run([FF, "-y", "-v", "error", "-i", src, *(["-af", af] if af else []), "-ac", "1", "-ar", str(SR), "-c:a", "pcm_f32le", tmp], check=True)
    with AudioFile(str(tmp)) as f:
        x = f.read(f.frames)
    tmp.unlink()
    return x


def declick(x: np.ndarray, depth_db: float = -32) -> np.ndarray:
    """Lip smacks live in the gaps: anything quieter-than-speech or shorter than a syllable (< 90 ms)
    between words is pulled down by depth_db. Words keep 30 ms before and 90 ms after, so onsets and tails stay."""
    hop = int(0.002 * SR)
    n = x.shape[1] // hop
    fr = x[0][: n * hop].reshape(n, hop)
    env = np.convolve(np.sqrt((fr ** 2).mean(1)), np.ones(20) / 20, "same")  # 40 ms
    db = 20 * np.log10(env + 1e-9)
    speech = db > np.percentile(db, 10) + 15
    i = 0
    while i < n:  # a "word" must last at least 90 ms; shorter bursts are clicks
        if speech[i]:
            j = i
            while j < n and speech[j]:
                j += 1
            if (j - i) * 0.002 < 0.09:
                speech[i:j] = False
            i = j
        else:
            i += 1
    keep = np.zeros(n, bool)
    for k in np.flatnonzero(speech):
        keep[max(0, k - 15): k + 45] = True  # 30 ms pre, 90 ms post
    g = np.where(keep, 1.0, 10 ** (depth_db / 20))
    g = np.convolve(g, np.ones(4) / 4, "same")  # 8 ms fades
    gain = np.repeat(g, hop)
    gain = np.concatenate([gain, np.full(x.shape[1] - len(gain), gain[-1])])
    return (x * gain).astype(np.float32)


def main():
    cmd, src, out = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
    out.parent.mkdir(parents=True, exist_ok=True)
    if cmd == "denoise":
        y = room_denoise(read_mono(src, out), float(sys.argv[4]))
        with AudioFile(str(out), "w", SR, 1, bit_depth=32) as f:
            f.write(y)
    elif cmd == "declick":
        # adeclick catches clicks inside words; declick() clears the smacks between them
        y = declick(read_mono(src, out, "adeclick=window=40:overlap=75:threshold=3"), float(sys.argv[4]) if len(sys.argv) > 4 else -32)
        with AudioFile(str(out), "w", SR, 1, bit_depth=32) as f:
            f.write(y)
    elif cmd == "finalize":
        loudnorm_2pass(src, out)
    elif cmd == "preview":
        # phone playback copy: iPhone Safari won't play 32-bit float WAV
        subprocess.run([FF, "-y", "-v", "error", "-i", src, "-ac", "1", "-ar", "48000",
                        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out], check=True)
    else:
        sys.exit(f"unknown command {cmd}")
    print(out)


if __name__ == "__main__":
    main()
