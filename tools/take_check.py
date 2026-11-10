"""Check one recorded line against the script (used by the phone recorder in board-app).

  python tools/take_check.py TAKE.wav "النص المتوقع"     → JSON on stdout

Transcribes the take with ElevenLabs Scribe and aligns it word by word with the expected line.
Strict on purpose (Salah, 2/11): a line passes only when EVERY word was said, nothing extra or
repeated, and no word was mumbled (Scribe word confidence). Forgiven: tashkeel, hamza forms,
ة/ه, ى/ي, Syrian ت/د/ض for MSA ث/ذ/ظ (STT writes «ثالث» for «تالت»), a dropped/added و, and the
dialect verb prefix (ب/م/أ: «بفرجيك» ≈ «أفرجيك»). Not forgiven: wrong endings («اسمه» ≠ «اسم»).
"""
import json
import math
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import eleven  # noqa: E402
import imageio_ffmpeg  # noqa: E402

TASHKEEL = re.compile(r"[ؐ-ًؚ-ٰٟۖ-ۭـ]")
FOLD = str.maketrans({"أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ة": "ه", "ى": "ي", "ؤ": "و", "ئ": "ي",
                      "ث": "ت", "ذ": "د", "ظ": "ض",
                      "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9"})
# STT spellings of the same spoken word (after folding: ذ→د, so «هذا» arrives as «هدا»)
ALIASES = {"logo": "لوغو", "لوجو": "لوغو", "brand": "براند", "instagram": "انستغرام", "انستجرام": "انستغرام",
           "راح": "رح", "هدا": "هاد", "هادا": "هاد", "هيدا": "هاد", "هلق": "هلا",
           "بيللي": "باللي", "بللي": "باللي", "بالي": "باللي",
           "جوه": "جوا", "2": "تنين", "3": "تلاته", "4": "اربع", "5": "خمس", "6": "ست", "7": "سبع", "لان": "لانه", "لانو": "لانه", "اللوجو": "اللوغو", "باللوجو": "باللوغو", "b": "بي"}
DIALECT_PREFIX = set("بماتين")
MIN_CONFIDENCE = math.log(0.4)  # below 40 % → mumbled / unclear


def clean_line(text: str) -> str:
    """Script line as shown to Salah: no [tags]."""
    return re.sub(r"\[[^\]]*\]", "", text).strip()


def norm(w: str) -> str:
    w = TASHKEEL.sub("", w).translate(FOLD).lower()
    w = re.sub(r"[^\w]", "", w).rstrip("ء")
    core = w[1:] if w.startswith("و") and w[1:] in ALIASES else w
    if core in ALIASES:
        w = ("و" if core != w else "") + ALIASES[core]
    return w


def skel(w: str) -> str:
    """Spelling skeleton: doubled letters collapsed, long vowels inside the word dropped. First and last letters
    stay, so wrong endings still fail (اسمه≠اسم) while dialect spellings pass (بيكمل=بكمل, بتقول لك=بتقلك)."""
    w = re.sub(r"(.)\1+", r"\1", w)
    # collapse again after the vowels go: «بيبلش» → «ببلش» must equal the STT's «ببلش» → «بلش»
    return w if len(w) <= 2 else re.sub(r"(.)\1+", r"\1", w[0] + re.sub("[اوي]", "", w[1:-1]) + w[-1])


def msa_pronoun(w: str) -> str:
    """Syrian plural pronoun endings ـكن/ـهن («وعدتكن», «إلهن») are always transcribed as MSA ـكم/ـهم by Scribe
    (Salah's take 7/11 failed 14 times on «وعدتكن»). Compare both sides in the MSA form."""
    return w[:-1] + "م" if len(w) >= 4 and w.endswith(("كن", "هن")) else w


def same(a: str, b: str) -> bool:
    if not a or not b:
        return False
    if a == b:
        return True
    a, b = msa_pronoun(a), msa_pronoun(b)
    if a == b:
        return True
    if min(len(a), len(b)) >= 3 and skel(a) == skel(b):
        return True
    # «بـ150» is often transcribed as just «150»
    for x, y in ((a, b), (b, a)):
        if x[:1] in "بو" and x[1:].isdigit() and x[1:] == y:
            return True
    a2, b2 = (a[1:] if a.startswith("و") and len(a) > 2 else a), (b[1:] if b.startswith("و") and len(b) > 2 else b)
    if a2 == b2:
        return True
    # «العلبة الفخمة» is spoken «العلبة لفخمة»: the ال may blur into the previous word
    for x, y in ((a2, b2), (b2, a2)):
        if x.startswith("ال") and len(y) >= 3 and x[2:] in (y, y[1:] if y.startswith("ل") else None):
            return True
    # Syrian verb prefix: ب/م/أ swapped, added or dropped at the very start of a long word
    if min(len(a2), len(b2)) >= 4:
        if a2[1:] == b2[1:] and a2[0] in DIALECT_PREFIX and b2[0] in DIALECT_PREFIX:
            return True
        if (a2[1:] == b2 and a2[0] in DIALECT_PREFIX) or (b2[1:] == a2 and b2[0] in DIALECT_PREFIX):
            return True
    return False


def align(expected: list[str], heard: list[str]):
    """LCS alignment → for each expected word, the index of the heard word it matched (or None)."""
    n, m = len(expected), len(heard)
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(m - 1, -1, -1):
            dp[i][j] = dp[i + 1][j + 1] + 1 if same(expected[i], heard[j]) else max(dp[i + 1][j], dp[i][j + 1])
    match, i, j = [None] * n, 0, 0
    while i < n and j < m:
        if same(expected[i], heard[j]) and dp[i][j] == dp[i + 1][j + 1] + 1:
            match[i] = j
            i += 1
            j += 1
        elif dp[i + 1][j] >= dp[i][j + 1]:
            i += 1
        else:
            j += 1
    return match


def heard_tokens(res: dict, expected=frozenset()):
    """Scribe words, with lone one-letter prefixes («ب 150») glued to the next word, and «على X» / «ع X»
    joined into the spoken contraction «عالX» when the script writes it that way («عالطاولة», «عالإنستغرام»)."""
    out = []
    for w in res.get("words", []):
        if w.get("type") != "word" or not w["text"].strip():
            continue
        # the letter «B» said as «بي» is transcribed as a lone «ب»: keep it a word when the script has «بي»
        lone_b = out and norm(out[-1]["text"]) == "ب" and "بي" in expected
        if lone_b:
            out[-1] = {**out[-1], "text": "بي"}
        glue = out and not lone_b and (len(norm(out[-1]["text"])) == 1 and norm(out[-1]["text"]) in "بولف"
                        or norm(out[-1]["text"]) == "بي" and norm(w["text"]).startswith("ال"))  # «بي اللي» = «باللي»
        if glue:
            prev = out.pop()
            w = {**w, "text": prev["text"][0] + w["text"] if norm(prev["text"]) == "بي" else prev["text"] + w["text"], "logprob": min(prev.get("logprob", 0), w.get("logprob", 0))}
        if out:
            # one spoken word split in two by the transcription: «على الطاولة»=«عالطاولة», «هل الصورة»=«هالصورة»,
            # «بتقول لك»=«بتقلك». Join only when the joined form is a script word and the parts are not.
            pw, nw = norm(out[-1]["text"]), norm(w["text"])
            bare = nw[2:] if nw.startswith("ال") else nw
            cands = [pw + nw]
            if pw in ("علي", "ع", "عال"):
                cands.append("عال" + bare)
            if pw in ("هل", "ها", "هال"):
                cands.append("هال" + bare)
            exp_skel = {skel(x) for x in expected}
            hit = next((m for m in cands if skel(m) in exp_skel), None)
            if hit and not (skel(pw) in exp_skel and skel(nw) in exp_skel):
                prev = out.pop()
                w = {**w, "text": hit, "logprob": min(prev.get("logprob", 0), w.get("logprob", 0))}
        out.append(w)
    return out


def evaluate(expected_text: str, res: dict) -> dict:
    """Strict dialect-aware check of one Scribe result against a script line (also used by line_takes.py
    to pick the TTS take that stayed in Syrian dialect)."""
    expected_text = clean_line(expected_text)
    exp_words = expected_text.split()
    e = [norm(w) for w in exp_words]
    heard = heard_tokens(res, frozenset(e))
    h = [norm(w["text"]) for w in heard]
    e_idx = [i for i, w in enumerate(e) if w]
    h_idx = [j for j, w in enumerate(h) if w]
    sub = align([e[i] for i in e_idx], [h[j] for j in h_idx])

    words = [{"text": w, "ok": True, "state": "ok"} for w in exp_words]  # punctuation-only tokens are fine
    matched_h = set()
    for k, i in enumerate(e_idx):
        j = sub[k]
        if j is None:
            words[i].update(ok=False, state="missing")
            continue
        hw = heard[h_idx[j]]
        matched_h.add(h_idx[j])
        if hw.get("logprob", 0) < MIN_CONFIDENCE:
            words[i].update(ok=False, state="unclear", heard=hw["text"])
    extra_words = [heard[j]["text"] for j in h_idx if j not in matched_h]
    repeats = sum(1 for a, b in zip(h, h[1:]) if a and a == b)
    missing = sum(1 for w in words if w["state"] == "missing")
    unclear = sum(1 for w in words if w["state"] == "unclear")
    passed = missing == 0 and unclear == 0 and not extra_words and repeats == 0
    reason = ("" if passed else "في كلمة ناقصة أو غلط" if missing
              else "في كلمة مو واضحة، لفظها أوضح" if unclear
              else "في تكرار أو تلبّك" if repeats else f"قلت كلام زيادة: «{' '.join(extra_words)}»")
    return {
        "pass": passed,
        "score": round((len(e_idx) - missing - unclear) / max(1, len(e_idx)), 3),
        "missing": missing,
        "unclear": unclear,
        "extra": len(extra_words),
        "repeats": repeats,
        "reason": reason,
        "heard": res.get("text", ""),
        "words": words,
        "extra_words": extra_words,
    }


def main():
    take, expected_text = Path(sys.argv[1]), clean_line(sys.argv[2])
    with tempfile.TemporaryDirectory() as tmp:
        small = Path(tmp) / "take.mp3"  # 16 kHz mono mp3: fast upload, plenty for recognition
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", take, "-ac", "1", "-ar", "16000", "-b:a", "64k", small], check=True)
        res = eleven.transcribe(small)
    print(json.dumps(evaluate(expected_text, res), ensure_ascii=False))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
