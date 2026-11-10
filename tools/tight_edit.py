"""Professional pause edit for a voice-over: every gap between words is cut to a natural length using the
exact word timings from Scribe STT (breaths and mouth noise inside the gap go with it).

Silence-threshold trimming (assemble_takes / silenceremove) keeps breaths, because a breath is louder than the
threshold — that left 0.4-0.9 s holes between lines on 2/11. This cuts by word boundaries instead.

    python tools/tight_edit.py IN.wav OUT.wav [--max-gap 0.18] [--line-gap 0.24] [--report]

--max-gap   longest pause kept between words inside a line
--line-gap  longest pause kept at sentence ends (after . ? ! or a script line end)
Output: 24-bit 48 kHz WAV (same level as the input; finalize/master afterwards).
"""
import argparse, json, subprocess, sys
from pathlib import Path

import numpy as np
import imageio_ffmpeg

sys.path.insert(0, str(Path(__file__).resolve().parent))
import eleven  # noqa: E402

FF = imageio_ffmpeg.get_ffmpeg_exe()
SR = 48000
PRE, POST, XF = 0.07, 0.10, 0.012  # keep before a word / after a word / crossfade


def load(path):
    raw = subprocess.run([FF, "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def save(x, path):
    subprocess.run([FF, "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-c:a", "pcm_s24le", str(path)], input=x.astype(np.float32).tobytes(), check=True)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("--max-gap", type=float, default=0.18)
    p.add_argument("--line-gap", type=float, default=0.24)
    p.add_argument("--report", action="store_true")
    a = p.parse_args()

    x = load(a.src)
    # laughs / sighs (Scribe audio_event) count as words: a pause cut must never remove a laugh
    words = [w for w in eleven.transcribe(a.src)["words"] if w.get("type") in ("word", "audio_event")]
    if not words:
        sys.exit("no words heard")

    # segments of audio to keep: [start, end) in seconds
    keep, cuts = [], []
    # Scribe marks a laugh as a tiny event at its END, so the laugh itself sits in the gap before it:
    # keep the whole head before a leading event and never shorten a gap that touches one
    seg_start = 0.0 if words[0].get("type") == "audio_event" else max(0.0, words[0]["start"] - PRE)
    for w, nxt in zip(words, words[1:]):
        gap = nxt["start"] - w["end"]
        limit = a.line_gap if w["text"].rstrip().endswith((".", "؟", "?", "!", "،", ",")) else a.max_gap
        if "audio_event" in (w.get("type"), nxt.get("type")):
            limit = 9e9
        if gap > limit:
            # keep POST after this word and PRE before the next, shrink the rest so the pause == limit
            tail = min(POST, limit * 0.55)
            head = limit - tail
            keep.append((seg_start, w["end"] + tail))
            cuts.append((w["text"], round(gap, 2), limit))
            seg_start = nxt["start"] - head
    keep.append((seg_start, min(len(x) / SR, words[-1]["end"] + 0.25)))

    n = int(XF * SR)
    ramp = np.linspace(0, 1, n, dtype=np.float32)
    out = np.zeros(0, np.float32)
    for s, e in keep:
        seg = x[int(s * SR):int(e * SR)].copy()
        if len(out) >= n and len(seg) >= n:  # equal-gain crossfade at each join
            out[-n:] = out[-n:] * ramp[::-1] + seg[:n] * ramp
            seg = seg[n:]
        out = np.concatenate([out, seg])
    fade = min(len(out), int(0.03 * SR))
    out[-fade:] *= np.linspace(1, 0, fade, dtype=np.float32)

    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    save(out, a.out)
    print(f"saved {a.out}: {len(x) / SR:.2f}s -> {len(out) / SR:.2f}s, {len(cuts)} pauses shortened")
    if a.report:
        for t, g, lim in cuts:
            print(f"  after «{t}»: {g:.2f}s -> {lim:.2f}s")


if __name__ == "__main__":
    main()
