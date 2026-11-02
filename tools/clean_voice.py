"""Clean and polish Salah's own voice recording for a reel.

Chain: any phone format -> 48 kHz mono -> ElevenLabs Voice Isolator (removes room noise,
echo, AC, street) -> voice EQ (rumble cut, less mud, more presence, soft highs) -> de-esser
-> gentle compression (human voice, not TTS) -> trimmed edges, optional tighter pauses
-> -14 LUFS. Optionally writes word timings for the Remotion captions.

Usage:
  python tools/clean_voice.py RECORDING.wav audio/reel-XX/final.wav
         [--mic phone|dji] [--vo] [--channel L|R|mix] [--isolate | --no-isolate] [--tighten] [--warm]
         [--script scripts/reel-XX-captions.txt | --words-from-stt] [--words audio/reel-XX/words.json] [--keep-steps]

  DJI Mic voice-over (Salah's setup):
    python tools/clean_voice.py recordings/reel-XX.wav audio/reel-XX/final.wav --mic dji --vo --script scripts/reel-XX-captions.txt

  --mic dji         lavalier EQ (less chest boom, more presence/air); keeps the left (main) channel and
                    skips the isolator by default, since the DJI is already clean — add --isolate for a noisy room
  --vo              studio voice-over finish: firmer compression, limiter, a little warmth, tighter loudness range
  --no-isolate      skip the ElevenLabs isolator (uses ffmpeg denoise instead; free, weaker)
  --tighten         shorten pauses longer than 0.35s down to 0.2s (snappier reel pacing)
  --warm            a little more low-end body (for thin phone mics)
  --script FILE     align the cleaned voice to this exact text for word timings (best for captions)
  --words-from-stt  no script: transcribe what was said and use those word timings
  --keep-steps      keep the intermediate files next to the output (to A/B each stage)
  --style S         voice colour on top of the clean-up (for motion-graphics reels):
                      natural   = as recorded (default)
                      announcer = a touch deeper (-1 semitone), fuller chest, crisp presence, air, light saturation
                      deep      = deeper narrator (-2 semitones), more low end, softer top
                      punchy    = no pitch change, bright and forward, harder compression (energetic)

The isolator result is cached in <recording folder>/.cache/, so re-running with other options is free.

Isolator cost: ElevenLabs bills audio isolation by length (about 1,000 characters per minute).
"""
import argparse
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

import imageio_ffmpeg

sys.path.insert(0, str(Path(__file__).resolve().parent))
import eleven  # noqa: E402

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def ff(*args):
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", *map(str, args)], check=True)


def isolate(src: Path, dst: Path):
    boundary = "----nova" + os.urandom(8).hex()
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"audio\"; filename=\"voice.wav\"\r\n"
        f"Content-Type: audio/wav\r\n\r\n"
    ).encode("utf-8") + src.read_bytes() + f"\r\n--{boundary}--\r\n".encode("utf-8")
    req = urllib.request.Request(eleven.API + "/v1/audio-isolation", data=body, method="POST")
    req.add_header("xi-api-key", eleven.load_key())
    req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            dst.write_bytes(resp.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"Voice isolator failed: HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:400]}")


STYLES = {
    # pitch (rubberband ratio), extra EQ, colour (after the compressor), compressor override
    "natural": dict(pitch=None, eq=[], color=[], comp=None),
    "announcer": dict(
        pitch=0.944,
        eq=["equalizer=f=110:t=q:w=0.9:g=2", "equalizer=f=350:t=q:w=1.2:g=-2",
            "equalizer=f=3500:t=q:w=1.2:g=2", "highshelf=f=12000:g=2"],
        color=["aexciter=amount=0.6:drive=6:freq=5000:ceil=16000", "asoftclip=type=tanh:threshold=0.9"],
        comp="acompressor=threshold=-26dB:ratio=4:attack=4:release=90:makeup=4:knee=4"),
    "deep": dict(
        pitch=0.891,
        eq=["equalizer=f=95:t=q:w=0.9:g=3", "equalizer=f=320:t=q:w=1.2:g=-2.5",
            "equalizer=f=3000:t=q:w=1.2:g=1.5", "highshelf=f=11000:g=-1"],
        color=["asoftclip=type=tanh:threshold=0.9"],
        comp="acompressor=threshold=-26dB:ratio=4:attack=5:release=110:makeup=4:knee=4"),
    "punchy": dict(
        pitch=None,
        eq=["equalizer=f=250:t=q:w=1.2:g=-2", "equalizer=f=5000:t=q:w=1.0:g=2.5", "highshelf=f=11000:g=2.5"],
        color=["aexciter=amount=0.8:drive=7:freq=4500:ceil=16000"],
        comp="acompressor=threshold=-28dB:ratio=5:attack=2:release=60:makeup=5:knee=3"),
}


def polish_filters(a, isolated: bool) -> str:
    style = STYLES[a.style]
    trim = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.08"
    if a.mic == "dji":
        # Lavalier on the chest: boomy 150–250 Hz, dull top end. Cut the chest, open up the highs.
        eq = [
            "highpass=f=80",
            "equalizer=f=200:t=q:w=1.1:g=-3.5",
            "equalizer=f=4500:t=q:w=1.0:g=3",
            "treble=g=2.5:f=10000",
        ]
    else:
        # Phone mic: boxy low-mids, thin bottom.
        eq = [
            "highpass=f=75",
            "lowpass=f=15000",
            "equalizer=f=300:t=q:w=1.0:g=-2.5",
            "equalizer=f=3200:t=q:w=1.2:g=2.5",
            "equalizer=f=9000:t=q:w=0.8:g=1.0",
        ]
    if (a.warm or a.vo) and not style["eq"]:
        eq.append("equalizer=f=130:t=q:w=0.9:g=1.5")
    eq += style["eq"]
    if a.vo:
        # Voice-over sound: close, even and forward, like a studio narrator.
        dyn = [
            "deesser=i=0.45:m=0.5:f=0.5",
            style["comp"] or "acompressor=threshold=-24dB:ratio=3.5:attack=3:release=80:makeup=3:knee=4",
            *style["color"],
            "alimiter=limit=0.84:attack=2:release=40:level=disabled",
        ]
    else:
        dyn = [
            "deesser=i=0.35:m=0.5:f=0.5",
            style["comp"] or "acompressor=threshold=-20dB:ratio=2.5:attack=6:release=120:makeup=2",
            *style["color"],
        ]
    if a.gate:
        # Downward expander: pulls the room/breath between phrases ~20 dB down without chopping words.
        dyn.append("agate=threshold=0.03:ratio=3:range=0.1:attack=8:release=220:knee=4")
    pitch = [f"rubberband=pitch={style['pitch']}:formant=preserved:pitchq=quality"] if style["pitch"] else []
    chain = ([] if isolated else ["afftdn=nf=-30:tn=1"]) + pitch + eq + dyn + [trim, "areverse", trim, "areverse"]
    if a.tighten:
        chain.append("silenceremove=stop_periods=-1:stop_duration=0.35:stop_threshold=-42dB:stop_silence=0.2")
    chain.append("loudnorm=I=-14:TP=-1.5:LRA=7" if a.vo else "loudnorm=I=-14:TP=-1.5:LRA=9")
    return ",".join(chain)


def duration(path: Path) -> float:
    out = subprocess.run([FFMPEG, "-i", str(path)], capture_output=True, text=True, encoding="utf-8", errors="replace").stderr
    for part in out.split("Duration: ")[1:2]:
        h, m, s = part.split(",")[0].split(":")
        return int(h) * 3600 + int(m) * 60 + float(s)
    return 0.0


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("--mic", choices=["phone", "dji"], default="phone")
    p.add_argument("--channel", choices=["L", "R", "mix"], help="which channel to keep (DJI: L = main, R = -6 dB safety track)")
    p.add_argument("--vo", action="store_true", help="studio voice-over finish: firmer compression, limiter, warmth")
    iso = p.add_mutually_exclusive_group()
    iso.add_argument("--isolate", action="store_true", help="force the ElevenLabs isolator (default for --mic phone)")
    iso.add_argument("--no-isolate", action="store_true", help="skip the isolator (default for --mic dji)")
    p.add_argument("--tighten", action="store_true")
    p.add_argument("--warm", action="store_true")
    p.add_argument("--gate", action="store_true", help="soft gate between phrases (quiets room noise/breaths the compressor lifts)")
    p.add_argument("--style", choices=list(STYLES), default="natural")
    p.add_argument("--script")
    p.add_argument("--words-from-stt", action="store_true")
    p.add_argument("--words")
    p.add_argument("--keep-steps", action="store_true")
    a = p.parse_args()

    src, out = Path(a.src), Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    steps = out.parent / f"_steps-{out.stem}"
    steps.mkdir(exist_ok=True)

    raw = steps / "1-raw.wav"
    channel = a.channel or ("L" if a.mic == "dji" else "mix")
    pick = {"L": "pan=mono|c0=c0", "R": "pan=mono|c0=c1", "mix": "aresample=48000"}[channel]
    stereo = "stereo" in subprocess.run([FFMPEG, "-i", str(src)], capture_output=True, text=True, errors="replace").stderr
    ff("-i", src, *(["-af", pick] if stereo and channel != "mix" else []), "-ac", "1", "-ar", "48000", raw)
    print(f"1/3 raw: {duration(raw):.1f}s ({'stereo → ' + channel if stereo else 'mono'})")

    use_isolator = a.isolate or (not a.no_isolate and a.mic != "dji")
    stage = raw
    if use_isolator:
        cache = src.parent / ".cache"
        cache.mkdir(exist_ok=True)
        iso_file = cache / f"{src.stem}-{channel}-{int(src.stat().st_mtime)}.isolated.mp3"
        if iso_file.exists():
            print("2/3 voice isolated (cached, no ElevenLabs cost)")
        else:
            isolate(raw, iso_file)
            print("2/3 voice isolated (ElevenLabs)")
        stage = iso_file
    else:
        print("2/3 isolator skipped (light ffmpeg denoise in the polish chain)")

    codec = ["-c:a", "pcm_s24le"] if out.suffix.lower() == ".wav" else ["-b:a", "192k"]  # Salah wants WAV masters (uncompressed)
    ff("-i", stage, "-af", polish_filters(a, use_isolator), "-ar", "48000", "-ac", "1", *codec, out)
    print(f"3/3 polished -> {out} ({duration(out):.1f}s, -14 LUFS)")

    words_out = Path(a.words) if a.words else out.with_name("words.json")
    if a.script:
        subprocess.run([sys.executable, str(Path(__file__).with_name("eleven.py")), "align", str(out), a.script, "--out", str(words_out)], check=True)
    elif a.words_from_stt:
        res = eleven.transcribe(out)
        words = [{"text": w["text"], "start": round(w["start"], 3), "end": round(w["end"], 3)}
                 for w in res.get("words", []) if w.get("type") == "word" and w["text"].strip()]
        words_out.write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"words from STT -> {words_out} ({len(words)} words)\n{res.get('text', '')}")

    if not a.keep_steps:
        for f in steps.iterdir():
            f.unlink()
        steps.rmdir()


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
