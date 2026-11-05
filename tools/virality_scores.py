"""Pull the numbers out of a Higgsfield Virality Predictor report (the job's result_url is an HTML page).

  python tools/virality_scores.py RESULT_URL [--save analytics/virality/reel-06-ar.html]

Prints overall / hook (first 3 s) / brain engagement / viral potential / sustain / peak second.
"""
import argparse
import json
import re
import urllib.request
from pathlib import Path


def main():
    p = argparse.ArgumentParser()
    p.add_argument("url")
    p.add_argument("--save")
    a = p.parse_args()
    html = urllib.request.urlopen(a.url, timeout=120).read().decode("utf-8", "replace")
    if a.save:
        Path(a.save).parent.mkdir(parents=True, exist_ok=True)
        Path(a.save).write_text(html, encoding="utf-8")
    m = re.search(r'"scores":(\{[^{}]*\})', html)
    if not m:
        raise SystemExit("no scores block found in the report")
    s = json.loads(m.group(1))
    print(json.dumps({k: s.get(k) for k in ("overall_score", "hook_score", "brain_engagement", "viral_potential", "sustain", "peak_second")}))


if __name__ == "__main__":
    main()
