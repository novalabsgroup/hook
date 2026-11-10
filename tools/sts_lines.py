"""Hybrid fix for words the clone can't pronounce (Salah 10/11): his own recorded lines -> speech-to-speech
into the clone voice, several settings per line, keep the conversion the strict checker hears correctly.

  python tools/sts_lines.py TAKES_DIR SCRIPT.txt VOICE_ID OUT_DIR [--tries 0.8:0.75,0.65:0.75,0.5:0.8] [--rounds 2]

TAKES_DIR = recordings/takes/<script> (uses session.json's chosen take per line).
Each take: declick -> trim edges (16-bit lossless STS input) -> STS (pcm_48000) -> trim -> take_check.
Writes OUT_DIR/line-NN.wav (best per line) + report.json. STS sometimes garbles a word
(«حسابها» -> «تحسبه»), so every conversion is checked; a line with no passing conversion is reported.
"""
import argparse
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import take_check  # noqa: E402
import imageio_ffmpeg  # noqa: E402

FF = imageio_ffmpeg.get_ffmpeg_exe()
TRIM = ("silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,areverse,"
        "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse")


def run(*cmd):
    return subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding="utf-8", errors="replace")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("takes_dir"); p.add_argument("script"); p.add_argument("voice_id"); p.add_argument("out_dir")
    p.add_argument("--tries", default="0.8:0.75,0.65:0.75,0.5:0.8", help="stability:similarity pairs")
    p.add_argument("--rounds", type=int, default=2, help="conversions per setting")
    a = p.parse_args()
    td, out = Path(a.takes_dir), Path(a.out_dir)
    (out / "_work").mkdir(parents=True, exist_ok=True)
    sess = json.loads((td / "session.json").read_text(encoding="utf-8"))
    lines = [l for l in Path(a.script).read_text(encoding="utf-8").splitlines() if l.strip()]
    tries = [tuple(map(float, t.split(":"))) for t in a.tries.split(",")]
    report = []
    for n, (ln, text) in enumerate(zip(sess["lines"], lines), 1):
        src = td / ln["chosen"]
        dc = out / "_work" / f"line-{n:02d}-declick.wav"
        run(sys.executable, HERE / "voice_util.py", "declick", src, dc)
        tr = out / "_work" / f"line-{n:02d}-in.wav"
        run(FF, "-y", "-v", "error", "-i", dc, "-af", TRIM, "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", tr)
        expected = take_check.clean_line(text)
        best = None
        for st, si in tries:
            for r in range(1, a.rounds + 1):
                raw = out / "_work" / f"line-{n:02d}-st{st}-si{si}-r{r}.raw.wav"
                res = run(sys.executable, HERE / "eleven.py", "sts", tr, a.voice_id, "--out", raw,
                          "--stability", st, "--similarity", si, "--format", "pcm_48000")
                if not raw.exists():
                    print(f"line {n} st{st} r{r}: STS failed {res.stderr[-200:]}"); continue
                cut = raw.with_name(raw.name.replace(".raw.wav", ".wav"))
                run(FF, "-y", "-v", "error", "-i", raw, "-af", TRIM, "-ar", "48000", "-ac", "1", "-c:a", "pcm_s24le", cut)
                chk = run(sys.executable, HERE / "take_check.py", cut, expected)
                try:
                    ev = json.loads(chk.stdout)
                except json.JSONDecodeError:
                    print(f"line {n}: checker error {chk.stderr[-200:]}"); continue
                print(f"line {n} st{st} si{si} r{r}: {'PASS' if ev['pass'] else 'fail'} {ev.get('score')} | {ev.get('heard')}")
                key = (ev["pass"], ev.get("score", 0), st)          # prefer pass, then score, then higher stability
                if best is None or key > best[0]:
                    best = (key, cut, ev)
        if best:
            final = out / f"line-{n:02d}.wav"
            final.write_bytes(best[1].read_bytes())
            report.append({"line": n, "src": src.name, "pick": best[1].name, "pass": best[2]["pass"], "heard": best[2].get("heard")})
            print(f"=> line {n}: {best[1].name} {'PASS' if best[2]['pass'] else 'NO PASSING CONVERSION'}")
    (out / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
