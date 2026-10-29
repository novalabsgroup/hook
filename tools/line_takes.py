"""Voice-over line by line: several takes per line, auto-pick the clearest, stitch.

Each line is generated with previous_text/next_text so the delivery stays continuous.
Every take is transcribed (Scribe); score = word match with the script + mean confidence,
so takes where the model drifts to MSA ("على" for "ع", "راح" for "رح") lose.

Usage:
  python tools/line_takes.py scripts/reel-01-v6.txt drMurExmkWVIH5nW8snR audio/reel-01/v6 \
      [--takes 3] [--model eleven_v4] [--stability 0.5] [--speed 1.0] [--gap 0.22]
Writes OUT/_raw/lineNN_tK.mp3, OUT/voice.mp3 and OUT/takes.json (scores + picks).
"""
import argparse
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg

sys.path.insert(0, str(Path(__file__).resolve().parent))
import eleven  # noqa: E402

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
TAG = re.compile(r"\[[a-z ]+\]\s*")
TASHKEEL = re.compile(r"[ً-ْـ]")
DIGITS = {"8": "تمن", "2": "تنين", "3": "تلاتة", "1": "واحد"}


def plain(line):
    return TAG.sub("", line).strip()


def norm_words(text):
    text = TASHKEEL.sub("", text)
    text = re.sub(r"[^\w\s]", " ", text)
    return [DIGITS.get(w, w) for w in text.split()]


def score(expected, res):
    words = [w for w in res.get("words", []) if w.get("type") == "word"]
    got = norm_words(" ".join(w["text"] for w in words))
    match = difflib.SequenceMatcher(None, norm_words(expected), got).ratio()
    lps = [w["logprob"] for w in words if w.get("logprob") is not None]
    conf = sum(lps) / len(lps) if lps else -1.0
    return round(match + 0.5 * conf, 4), round(match, 3), round(conf, 3), " ".join(got)


def tts(voice, text, prev, nxt, a, out):
    settings = {"stability": a.stability, "similarity_boost": 0.8, "speed": a.speed}
    body = {"text": text, "model_id": a.model, "voice_settings": settings}
    if prev:
        body["previous_text"] = prev
    if nxt:
        body["next_text"] = nxt
    audio = eleven.request("POST", f"/v1/text-to-speech/{voice}",
                           {"output_format": "mp3_44100_128"}, body, raw=True)
    out.write_bytes(audio)


def stitch(files, gap, dst):
    # trim each take to WAV first (mp3 -> filter graph -> mp3 in one pass breaks timestamps)
    trim = "silenceremove=start_periods=1:start_threshold=-45dB"
    wavs = []
    for f in files:
        w = Path(f).with_suffix(".trim.wav")
        subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(f), "-af",
                        f"{trim},areverse,{trim},areverse,apad=pad_dur={gap}",
                        "-ar", "44100", "-ac", "1", str(w)], check=True)
        wavs.append(w)
    lst = Path(dst).with_suffix(".list.txt")
    lst.write_text("".join(f"file '{w.resolve().as_posix()}'\n" for w in wavs), encoding="utf-8")
    joined = Path(dst).with_suffix(".joined.wav")
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                    "-c", "copy", str(joined)], check=True)
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(joined), "-af",
                    "loudnorm=I=-14:TP=-1:LRA=11,aresample=44100", "-b:a", "192k", str(dst)], check=True)
    for p in [*wavs, lst, joined]:
        p.unlink()


def main():
    p = argparse.ArgumentParser()
    p.add_argument("script")
    p.add_argument("voice_id")
    p.add_argument("out_dir")
    p.add_argument("--takes", type=int, default=3)
    p.add_argument("--model", default="eleven_v4")
    p.add_argument("--stability", type=float, default=0.5)
    p.add_argument("--speed", type=float, default=1.0)
    p.add_argument("--gap", type=float, default=0.22)
    a = p.parse_args()

    lines = [l.strip() for l in Path(a.script).read_text(encoding="utf-8").splitlines() if l.strip()]
    out = Path(a.out_dir)
    (out / "_raw").mkdir(parents=True, exist_ok=True)
    report, picks = [], []
    for i, line in enumerate(lines):
        prev = " ".join(plain(l) for l in lines[:i])[-300:]
        nxt = plain(lines[i + 1]) if i + 1 < len(lines) else ""
        takes = []
        for k in range(1, a.takes + 1):
            f = out / "_raw" / f"line{i + 1:02d}_t{k}.mp3"
            tts(a.voice_id, line, prev, nxt, a, f)
            s, m, c, heard = score(plain(line), eleven.transcribe(f))
            takes.append({"file": f.name, "score": s, "match": m, "conf": c, "heard": heard})
            print(f"line {i + 1} take {k}: score {s}  match {m}  conf {c}  | {heard}")
        best = max(takes, key=lambda t: t["score"])
        picks.append(out / "_raw" / best["file"])
        report.append({"line": plain(line), "pick": best["file"], "takes": takes})
    stitch(picks, a.gap, out / "voice.mp3")
    (out / "takes.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\nsaved {out / 'voice.mp3'}  picks: {[p.name for p in picks]}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
