"""Join the approved phone-recorder takes of a script into one voice file.

  python tools/assemble_takes.py recordings/takes/reel-07 audio/reel-07/work/assembled.wav [--gap 0.25]

Reads session.json (written by board-app), takes each line's chosen take, trims the silence
around it (keeps 60 ms), and joins them with a short gap. Output: 24-bit 48 kHz mono WAV,
ready for the voice studio or tools/studio_voice.py.
"""
import argparse
import json
import subprocess
from pathlib import Path

import imageio_ffmpeg

FF = imageio_ffmpeg.get_ffmpeg_exe()


def main():
    p = argparse.ArgumentParser()
    p.add_argument("session_dir")
    p.add_argument("out")
    p.add_argument("--gap", type=float, default=0.25)
    a = p.parse_args()
    d = Path(a.session_dir)
    session = json.loads((d / "session.json").read_text(encoding="utf-8"))
    files = []
    for i, line in enumerate(session["lines"]):
        chosen = line.get("chosen")
        if not chosen:
            raise SystemExit(f"line {i + 1} has no approved take")
        files.append(d / chosen)
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    trim = "silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.06"
    chain, inputs = [], []
    for k, f in enumerate(files):
        inputs += ["-i", str(f)]
        chain.append(f"[{k}:a]aformat=sample_rates=48000:channel_layouts=mono,{trim},areverse,{trim},areverse,"
                     f"afade=t=in:d=0.01,apad=pad_dur={a.gap if k < len(files) - 1 else 0}[s{k}]")
    graph = ";".join(chain) + ";" + "".join(f"[s{k}]" for k in range(len(files))) + f"concat=n={len(files)}:v=0:a=1[out]"
    subprocess.run([FF, "-y", "-v", "error", *inputs, "-filter_complex", graph, "-map", "[out]", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s24le", str(out)], check=True)
    print(out)


if __name__ == "__main__":
    main()
