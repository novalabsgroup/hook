"""Cut the first 15 s of a finished reel for Higgsfield's Virality Predictor (it only takes clips ≤ 15 s).

  python tools/virality_clip.py video/reel-07/reel-07.mp4            → video/reel-07/reel-07-virality15.mp4
  python tools/virality_clip.py video/de/reel-01/reel-01-de.mp4 --seconds 14.5

The hook lives in these seconds, so this is the part worth scoring. Video is copied as-is
(no re-encode beyond the cut), audio keeps its -14 LUFS level; a 0.3 s fade avoids a click at the end.
Then: Higgsfield media_upload → curl PUT → media_confirm → virality_predictor create, and log the
result in analytics/virality-log.md (see the table there).
"""
import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg


def main():
    p = argparse.ArgumentParser()
    p.add_argument("video")
    p.add_argument("--seconds", type=float, default=14.8)
    p.add_argument("--out")
    a = p.parse_args()
    src = Path(a.video)
    out = Path(a.out) if a.out else src.with_name(f"{src.stem}-virality15.mp4")
    fade = max(0.0, a.seconds - 0.3)
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-v", "error", "-i", src, "-t", f"{a.seconds}",
                    "-vf", "format=yuv420p", "-c:v", "libx264", "-crf", "18", "-preset", "fast",
                    "-af", f"afade=t=out:st={fade}:d=0.3", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out], check=True)
    print(out)


if __name__ == "__main__":
    main()
