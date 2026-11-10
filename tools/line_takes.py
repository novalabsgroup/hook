"""Voice-over line by line: several takes per line, auto-pick the clearest, stitch.

Each line is generated with previous_text/next_text so the delivery stays continuous.
Every take is transcribed (Scribe); score = word match with the script + mean confidence,
so takes where the model drifts to MSA ("على" for "ع", "راح" for "رح") lose.

Usage:
  python tools/line_takes.py scripts/reel-01-v6.txt drMurExmkWVIH5nW8snR audio/reel-01/v6 \
      [--takes 3] [--model eleven_v4] [--stability 0.5] [--speed 1.0] [--gap 0.22]
Writes OUT/_raw/lineNN_tK.mp3, OUT/voice.mp3 and OUT/takes.json (scores + picks).

German (or any language): add --lang de → TTS language_code + Scribe in that language.
Output format follows --name: voice.wav = 24-bit 48 kHz WAV (Salah wants WAV), voice.mp3 = 192 kbps.

Fix only some lines (keeps the other picks from OUT/takes.json):
  python tools/line_takes.py SCRIPT VOICE OUT_DIR --fix fixes.json --name voice-fix.mp3
  fixes.json = {"1": ["spelling variant A", "variant B"], "4": [...]}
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
import take_check  # noqa: E402

# --moods: the line's first [tag] sets how free the delivery is (lower stability = more expressive)
# and how long the pause BEFORE that line is (a beat before a serious/whispered line).
MOODS = {"excited": (0.3, 0.22), "energetic": (0.3, 0.22), "curious": (0.4, 0.3), "confident": (0.45, 0.3),
         "serious": (0.5, 0.45), "calm": (0.55, 0.35), "whispers": (0.5, 0.5), "soft": (0.55, 0.4),
         "surprised": (0.3, 0.25), "laughs": (0.3, 0.3), "chuckles": (0.35, 0.3), "sighs": (0.5, 0.4)}


def mood(line):
    m = re.match(r"\[([a-z ]+)\]", line.strip())
    return MOODS.get(m.group(1).strip()) if m else None

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
TAG = re.compile(r"\[[a-z ]+\]\s*")
TASHKEEL = re.compile(r"[ً-ْـ]")
DIGITS = {"8": "تمن", "2": "تنين", "3": "تلاتة", "1": "واحد"}


def plain(line):
    return TAG.sub("", line).strip()


def norm_words(text):
    text = TASHKEEL.sub("", text)
    text = re.sub(r"[^\w\s]", " ", text)
    return [DIGITS.get(w, w) for w in text.lower().split()]


def score(expected, res, lang="ar"):
    if lang == "ar":
        # strict Syrian check (same rules as the phone recorder): a take that drifted to MSA
        # («لا تشتري… بل») has missing + extra words and loses, STT spellings («شيء», «ثاني») don't count
        ev = take_check.evaluate(expected, res)
        lps = [w["logprob"] for w in res.get("words", []) if w.get("type") == "word" and w.get("logprob") is not None]
        conf = sum(lps) / len(lps) if lps else -1.0
        match = ev["score"] - 0.2 * ev["extra"] - 0.2 * ev["repeats"]
        return round(match + 0.5 * conf, 4), round(match, 3), round(conf, 3), res.get("text", "")
    words = [w for w in res.get("words", []) if w.get("type") == "word"]
    got = norm_words(" ".join(w["text"] for w in words))
    match = difflib.SequenceMatcher(None, norm_words(expected), got).ratio()
    lps = [w["logprob"] for w in words if w.get("logprob") is not None]
    conf = sum(lps) / len(lps) if lps else -1.0
    return round(match + 0.5 * conf, 4), round(match, 3), round(conf, 3), " ".join(got)


def tts(voice, text, prev, nxt, a, out):
    md = mood(text) if a.moods else None
    st = md[0] if md else a.stability
    if a.model.startswith("eleven_v3"):  # v3 only takes 0.0 creative / 0.5 natural / 1.0 robust
        st = 0.0 if st <= 0.35 else 0.5
    settings = {"stability": st, "similarity_boost": 0.8, "speed": a.speed}
    body = {"text": text, "model_id": a.model, "voice_settings": settings}
    if a.lang != "ar":
        body["language_code"] = a.lang
    if prev and not a.model.startswith("eleven_v3"):  # v3 rejects previous/next text
        body["previous_text"] = prev
    if nxt and not a.model.startswith("eleven_v3"):
        body["next_text"] = nxt
    audio = eleven.request("POST", f"/v1/text-to-speech/{voice}",
                           {"output_format": a.format}, body, raw=True)
    if a.format.startswith("pcm_"):  # raw 16-bit LE mono -> WAV (lossless, no mp3 smear)
        import wave
        with wave.open(str(out), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(a.format.split("_")[1])); w.writeframes(audio)
    else:
        out.write_bytes(audio)


def stitch(files, gap, dst, gaps=None, loudnorm=True):
    # trim each take to WAV first (mp3 -> filter graph -> mp3 in one pass breaks timestamps)
    trim = "silenceremove=start_periods=1:start_threshold=-45dB"
    wavs = []
    for n, f in enumerate(files):
        g = gaps[n] if gaps else gap
        w = Path(f).with_suffix(".trim.wav")
        subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(f), "-af",
                        f"{trim},areverse,{trim},areverse,apad=pad_dur={g}",
                        "-ar", "48000", "-ac", "1", "-c:a", "pcm_f32le", str(w)], check=True)
        wavs.append(w)
    lst = Path(dst).with_suffix(".list.txt")
    lst.write_text("".join(f"file '{w.resolve().as_posix()}'\n" for w in wavs), encoding="utf-8")
    joined = Path(dst).with_suffix(".joined.wav")
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                    "-c", "copy", str(joined)], check=True)
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", str(joined), "-af",
                    "loudnorm=I=-14:TP=-1:LRA=11,aresample=48000" if loudnorm else "aresample=48000",
                    *(["-c:a", "pcm_s24le"] if Path(dst).suffix == ".wav" else ["-b:a", "192k"]), str(dst)], check=True)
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
    p.add_argument("--fix", help='JSON {"line_no": ["spelling variant", ...]} — redo only these lines, keep the rest')
    p.add_argument("--name", default="voice.mp3", help="output file name inside OUT_DIR (.wav or .mp3)")
    p.add_argument("--tight", type=float, help="cut pauses inside each line to this many seconds (e.g. 0.22)")
    p.add_argument("--moods", action="store_true", help="per-line stability + pause from the [tag] (MOODS)")
    p.add_argument("--lang", default="ar", help="ar | de | … (TTS language + Scribe language)")
    p.add_argument("--format", default="pcm_48000",
                   help="ElevenLabs output_format: pcm_48000 = lossless (works on Creator, 10/11); mp3_44100_128 = old")
    p.add_argument("--no-loudnorm", action="store_true",
                   help="join without loudnorm (its dynamic mode lifts the haze between words); clone_polish.py sets -14 LUFS after")
    a = p.parse_args()

    lines = [l.strip() for l in Path(a.script).read_text(encoding="utf-8").splitlines() if l.strip()]
    out = Path(a.out_dir)
    (out / "_raw").mkdir(parents=True, exist_ok=True)
    fixes = json.loads(Path(a.fix).read_text(encoding="utf-8")) if a.fix else None
    report = json.loads((out / "takes.json").read_text(encoding="utf-8")) if fixes else [None] * len(lines)
    for i, line in enumerate(lines):
        if fixes is not None and str(i + 1) not in fixes:
            continue
        prev = " ".join(plain(l) for l in lines[:i])[-300:]
        nxt = plain(lines[i + 1]) if i + 1 < len(lines) else ""
        variants = fixes[str(i + 1)] if fixes else [line]
        takes = list(report[i]["takes"]) if fixes else []
        first_new = len(takes)
        for v, text in enumerate(variants, 1):
            for k in range(1, a.takes + 1):
                tag = f"_{Path(a.name).stem}_v{v}" if fixes else ""  # unique per fix run
                f = out / "_raw" / (f"line{i + 1:02d}{tag}_t{k}" + (".wav" if a.format.startswith("pcm_") else ".mp3"))
                tts(a.voice_id, text, prev, nxt, a, f)
                stt_lang = {"ar": "ara", "de": "deu", "en": "eng"}.get(a.lang, a.lang)
                s, m, c, heard = score(plain(text), eleven.transcribe(f, language=stt_lang), a.lang)
                takes.append({"file": f.name, "text": plain(text), "score": s, "match": m, "conf": c, "heard": heard})
                print(f"line {i + 1}{tag} take {k}: score {s}  match {m}  conf {c}  | {heard}")
        # A fix only competes among its own new takes: STT can't hear "sounds fake",
        # so an older take must never win back just because it transcribed cleaner.
        best = max(takes[first_new:], key=lambda t: t["score"])
        report[i] = {"line": best.get("text", plain(line)), "pick": best["file"], "takes": takes}
    picks = [out / "_raw" / r["pick"] for r in report]
    if a.tight:  # Salah's pause taste (2/11): pauses inside a line cut to ~0.2 s by Scribe word timings
        tight = []
        for f in picks:
            t = f.with_suffix(".tight.wav")
            subprocess.run([sys.executable, str(Path(__file__).parent / "tight_edit.py"), str(f), str(t),
                            "--max-gap", str(a.tight), "--line-gap", str(a.tight)], check=True, capture_output=True)
            tight.append(t)
        picks = tight
    gaps = None
    if a.moods:  # pause after line n = the pause the NEXT line's mood asks for
        gaps = [(mood(lines[n + 1]) or (0, a.gap))[1] if n + 1 < len(lines) else a.gap for n in range(len(lines))]
    stitch(picks, a.gap, out / a.name, gaps, loudnorm=not a.no_loudnorm)
    (out / "takes.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"\nsaved {out / a.name}  picks: {[p.name for p in picks]}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
