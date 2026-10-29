"""Master a voice-over for reels: trim silence, compress, normalize to -14 LUFS.

Usage:
  python tools/master_audio.py IN.mp3 OUT.mp3 [--tempo 1.0]
"""
import argparse
import re
import subprocess
import sys

import imageio_ffmpeg

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def duration(path):
    out = subprocess.run([FFMPEG, "-i", path], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", out)
    return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]) if m else 0.0


def master(src, dst, tempo=1.0):
    trim = "silenceremove=start_periods=1:start_threshold=-45dB"
    filters = [
        trim, "areverse", trim, "areverse",
        "acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2",
        "loudnorm=I=-14:TP=-1:LRA=7",
    ]
    if tempo != 1.0:
        filters.insert(4, f"atempo={tempo}")
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", src, "-af", ",".join(filters),
                    "-ar", "48000", "-b:a", "192k", dst], check=True)
    print(f"{dst}: {duration(src):.1f}s -> {duration(dst):.1f}s")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("dst")
    p.add_argument("--tempo", type=float, default=1.0)
    a = p.parse_args()
    master(a.src, a.dst, a.tempo)
