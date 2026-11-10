"""ElevenLabs helper for the reels voice-over.

Reads ELEVENLABS_API_KEY from hook/.env (or the environment).

Usage:
  python tools/eleven.py usage
  python tools/eleven.py library [--gender male] [--search WORD] [--accent WORD] [--n 30] [--previews]
  python tools/eleven.py my-voices
  python tools/eleven.py add PUBLIC_OWNER_ID VOICE_ID "New Name"
  python tools/eleven.py tts VOICE_ID (--text "..." | --file script.txt) --out audio/x.mp3
                         [--model eleven_multilingual_v2] [--stability 0.45] [--similarity 0.8]
                         [--style 0.3] [--speed 1.0]
  python tools/eleven.py align AUDIO.mp3 script.txt --out words.json   (word timings for captions)
  python tools/eleven.py sfx "whoosh transition" --out sfx/whoosh.mp3 [--seconds 1.0]
"""
import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = "https://api.elevenlabs.io"


def load_key():
    env_file = ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line.startswith("ELEVENLABS_API_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")
    key = os.environ.get("ELEVENLABS_API_KEY")
    if not key:
        sys.exit("ELEVENLABS_API_KEY not found. Put it in hook/.env (see .env.example).")
    return key


def request(method, path, params=None, body=None, raw=False):
    url = API + path
    if params:
        url += "?" + urllib.parse.urlencode({k: v for k, v in params.items() if v is not None})
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("xi-api-key", load_key())
    if data is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            payload = resp.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    return payload if raw else json.loads(payload)


def cmd_usage(_):
    sub = request("GET", "/v1/user/subscription")
    used, limit = sub.get("character_count"), sub.get("character_limit")
    print(f"plan: {sub.get('tier')}  characters: {used}/{limit}  remaining: {limit - used}")


def cmd_library(a):
    res = request("GET", "/v1/shared-voices", {
        "language": a.language,
        "gender": a.gender,
        "search": a.search,
        "accent": a.accent,
        "page_size": a.n,
        "sort": "cloned_by_count",
    })
    voices = res.get("voices", [])
    prev_dir = ROOT / "audio" / "previews"
    if a.previews:
        prev_dir.mkdir(parents=True, exist_ok=True)
    for i, v in enumerate(voices, 1):
        print(f"{i:>2}. {v.get('name')} | {v.get('gender')} {v.get('age')} | accent: {v.get('accent')} "
              f"| use: {v.get('use_case')} | used by {v.get('cloned_by_count')}")
        print(f"    voice_id={v.get('voice_id')}  owner={v.get('public_owner_id')}")
        if a.previews and v.get("preview_url"):
            name = "".join(c for c in v["name"] if c.isalnum() or c in " -_").strip() or v["voice_id"]
            target = prev_dir / f"{i:02d} - {name}.mp3"
            urllib.request.urlretrieve(v["preview_url"], target)
    if a.previews:
        print(f"\npreviews saved to {prev_dir}")


def cmd_my_voices(_):
    for v in request("GET", "/v2/voices", {"page_size": 100}).get("voices", []):
        labels = v.get("labels") or {}
        print(f"{v.get('name')} | {v.get('category')} | {labels.get('gender')} {labels.get('accent')} "
              f"| voice_id={v.get('voice_id')}")


def cmd_delete(a):
    """Remove voices from the account (frees custom-voice slots). Library voices can be re-added with `add`."""
    for vid in a.voice_ids:
        request("DELETE", f"/v1/voices/{vid}")
        print(f"deleted voice_id={vid}")


def cmd_add(a):
    res = request("POST", f"/v1/voices/add/{a.owner}/{a.voice_id}", body={"new_name": a.name})
    print(f"added: {a.name} -> voice_id={res.get('voice_id')}")


def cmd_tts(a):
    text = a.text if a.text else Path(a.file).read_text(encoding="utf-8")
    settings = {"stability": a.stability, "similarity_boost": a.similarity, "speed": a.speed}
    if not a.model.startswith("eleven_v4"):  # v4 has no style / speaker boost
        settings.update(style=a.style, use_speaker_boost=True)
    body = {"text": text.strip(), "model_id": a.model, "voice_settings": settings}
    if a.lang:
        body["language_code"] = a.lang
    audio = request("POST", f"/v1/text-to-speech/{a.voice_id}",
                    {"output_format": a.format}, body, raw=True)
    out = Path(a.out)
    if not out.is_absolute():
        out = ROOT / out
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(audio)
    print(f"saved {out} ({len(audio) // 1024} KB, {len(text)} chars)")


def cmd_align(a):
    """Word timings for an existing audio file (ElevenLabs forced alignment)."""
    text = Path(a.text_file).read_text(encoding="utf-8")
    text = " ".join(w for w in text.split() if not (w.startswith("[") and w.endswith("]")))
    boundary = "----nova" + os.urandom(8).hex()
    audio = Path(a.audio).read_bytes()
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"text\"\r\n\r\n{text}\r\n"
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"audio.mp3\"\r\n"
        f"Content-Type: audio/mpeg\r\n\r\n"
    ).encode("utf-8") + audio + f"\r\n--{boundary}--\r\n".encode("utf-8")
    req = urllib.request.Request(API + "/v1/forced-alignment", data=body, method="POST")
    req.add_header("xi-api-key", load_key())
    req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            res = json.loads(resp.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    words = [{"text": w["text"], "start": round(w["start"], 3), "end": round(w["end"], 3)}
             for w in res.get("words", []) if w["text"].strip()]
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(words, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"saved {out} ({len(words)} words)")


def cmd_stt(a):
    """Transcribe audio (Scribe) — used to spot words the TTS pronounced badly (low logprob)."""
    res = transcribe(a.audio, a.model)
    words = [w for w in res.get("words", []) if w.get("type") == "word"]
    print(res.get("text", ""))
    for w in words:
        lp = w.get("logprob")
        flag = "  <-- weak" if lp is not None and lp < a.threshold else ""
        print(f"{w['start']:6.2f} {w['text']:<14} {lp if lp is not None else '':>8}{flag}")


def transcribe(path, model="scribe_v1", language="ara"):
    boundary = "----nova" + os.urandom(8).hex()
    audio = Path(path).read_bytes()
    fields = {"model_id": model, "language_code": language, "timestamps_granularity": "word"}
    body = b"".join(
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8")
        for k, v in fields.items()
    ) + (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"audio.mp3\"\r\n"
        f"Content-Type: audio/mpeg\r\n\r\n"
    ).encode("utf-8") + audio + f"\r\n--{boundary}--\r\n".encode("utf-8")
    req = urllib.request.Request(API + "/v1/speech-to-text", data=body, method="POST")
    req.add_header("xi-api-key", load_key())
    req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")
    try:
        with urllib.request.urlopen(req, timeout=180) as resp:
            res = json.loads(resp.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    return res


def cmd_isolate(a):
    """Remove room noise/echo from a human recording (Voice Isolator, ~1000 chars per minute)."""
    boundary = "----nova" + os.urandom(8).hex()
    audio = Path(a.audio).read_bytes()
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"audio\"; filename=\"{Path(a.audio).name}\"\r\n"
        f"Content-Type: application/octet-stream\r\n\r\n"
    ).encode("utf-8") + audio + f"\r\n--{boundary}--\r\n".encode("utf-8")
    req = urllib.request.Request(API + "/v1/audio-isolation", data=body, method="POST")
    req.add_header("xi-api-key", load_key())
    req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            data = resp.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    if a.format.startswith("pcm_"):  # raw 16-bit mono -> WAV
        import wave
        with wave.open(str(out), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(a.format.split("_")[1])); w.writeframes(data)
    else:
        out.write_bytes(data)
    print(f"saved {out} ({len(data) // 1024} KB)")


def cmd_sts(a):
    """Speech-to-speech: keep the delivery of a human recording, swap the timbre for a library voice."""
    boundary = "----nova" + os.urandom(8).hex()
    fields = {
        "model_id": a.model,
        "remove_background_noise": "true",
        "voice_settings": json.dumps({"stability": a.stability, "similarity_boost": a.similarity}),
    }
    body = b"".join(
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8")
        for k, v in fields.items()
    ) + (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"audio\"; filename=\"{Path(a.audio).name}\"\r\n"
        f"Content-Type: application/octet-stream\r\n\r\n"
    ).encode("utf-8") + Path(a.audio).read_bytes() + f"\r\n--{boundary}--\r\n".encode("utf-8")
    req = urllib.request.Request(
        API + f"/v1/speech-to-speech/{a.voice_id}?output_format={a.format}", data=body, method="POST")
    req.add_header("xi-api-key", load_key())
    req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            data = resp.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    if a.format.startswith("pcm_"):  # raw 16-bit mono -> WAV
        import wave
        with wave.open(str(out), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(a.format.split("_")[1])); w.writeframes(data)
    else:
        out.write_bytes(data)
    print(f"saved {out} ({len(data) // 1024} KB)")


def cmd_clone(a):
    """Instant Voice Clone from clean, dry samples (see tools/clone_samples.py). Background-noise removal
    stays OFF: the isolator shifts Salah's timbre (measured 2/11)."""
    boundary = "----nova" + os.urandom(8).hex()
    fields = {"name": a.name, "description": a.description, "remove_background_noise": "false",
              "labels": json.dumps({"language": "ar", "accent": "syrian", "gender": "male"})}
    body = b"".join(
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8")
        for k, v in fields.items())
    for f in a.files:
        body += (f"--{boundary}\r\nContent-Disposition: form-data; name=\"files\"; filename=\"{Path(f).name}\"\r\n"
                 f"Content-Type: audio/wav\r\n\r\n").encode("utf-8") + Path(f).read_bytes() + b"\r\n"
    body += f"--{boundary}--\r\n".encode("utf-8")
    req = urllib.request.Request(API + "/v1/voices/add", data=body, method="POST")
    req.add_header("xi-api-key", load_key())
    req.add_header("Content-Type", f"multipart/form-data; boundary={boundary}")
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            res = json.loads(resp.read())
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:500]}")
    print(f"cloned: {a.name} -> voice_id={res.get('voice_id')}")


def cmd_sfx(a):
    """Sound effect / short music bed from a text prompt."""
    body = {"text": a.prompt, "prompt_influence": a.influence}
    if a.seconds:
        body["duration_seconds"] = a.seconds
    audio = request("POST", "/v1/sound-generation", {"output_format": "mp3_44100_128"}, body, raw=True)
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(audio)
    print(f"saved {out} ({len(audio) // 1024} KB)")


def main():
    p = argparse.ArgumentParser()
    sp = p.add_subparsers(dest="cmd", required=True)

    sp.add_parser("usage").set_defaults(fn=cmd_usage)

    lib = sp.add_parser("library")
    lib.add_argument("--gender", choices=["male", "female"])
    lib.add_argument("--search")
    lib.add_argument("--accent")
    lib.add_argument("--n", type=int, default=30)
    lib.add_argument("--language", default="ar", help="ISO code, e.g. ar, de")
    lib.add_argument("--previews", action="store_true")
    lib.set_defaults(fn=cmd_library)

    sp.add_parser("my-voices").set_defaults(fn=cmd_my_voices)

    add = sp.add_parser("add")
    add.add_argument("owner")
    add.add_argument("voice_id")
    add.add_argument("name")
    add.set_defaults(fn=cmd_add)

    dl = sp.add_parser("delete")
    dl.add_argument("voice_ids", nargs="+")
    dl.set_defaults(fn=cmd_delete)

    tts = sp.add_parser("tts")
    tts.add_argument("voice_id")
    src = tts.add_mutually_exclusive_group(required=True)
    src.add_argument("--text")
    src.add_argument("--file")
    tts.add_argument("--out", required=True)
    tts.add_argument("--model", default="eleven_multilingual_v2")
    tts.add_argument("--stability", type=float, default=0.45)
    tts.add_argument("--similarity", type=float, default=0.8)
    tts.add_argument("--style", type=float, default=0.3)
    tts.add_argument("--speed", type=float, default=1.0)
    tts.add_argument("--lang", help="language_code, e.g. ar")
    tts.add_argument("--format", default="mp3_44100_128", help="e.g. mp3_44100_192 (Creator+), pcm_44100 (Pro)")
    tts.set_defaults(fn=cmd_tts)

    al = sp.add_parser("align")
    al.add_argument("audio")
    al.add_argument("text_file")
    al.add_argument("--out", required=True)
    al.set_defaults(fn=cmd_align)

    stt = sp.add_parser("stt")
    stt.add_argument("audio")
    stt.add_argument("--model", default="scribe_v1")
    stt.add_argument("--threshold", type=float, default=-0.5)
    stt.set_defaults(fn=cmd_stt)

    iso = sp.add_parser("isolate")
    iso.add_argument("audio")
    iso.add_argument("--out", required=True)
    iso.set_defaults(fn=cmd_isolate)

    sts = sp.add_parser("sts")
    sts.add_argument("audio")
    sts.add_argument("voice_id")
    sts.add_argument("--out", required=True)
    sts.add_argument("--model", default="eleven_multilingual_sts_v2")
    sts.add_argument("--stability", type=float, default=0.5)
    sts.add_argument("--similarity", type=float, default=0.8)
    sts.add_argument("--format", default="pcm_48000", help="pcm_48000 = lossless WAV (Creator); mp3_44100_128 = old")
    sts.set_defaults(fn=cmd_sts)

    cl = sp.add_parser("clone")
    cl.add_argument("name")
    cl.add_argument("files", nargs="+")
    cl.add_argument("--description", default="")
    cl.set_defaults(fn=cmd_clone)

    sfx = sp.add_parser("sfx")
    sfx.add_argument("prompt")
    sfx.add_argument("--out", required=True)
    sfx.add_argument("--seconds", type=float)
    sfx.add_argument("--influence", type=float, default=0.5)
    sfx.set_defaults(fn=cmd_sfx)

    a = p.parse_args()
    a.fn(a)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
