"""Studio-quality restoration of Salah's own recordings with Resemble Enhance (open-source, runs on the local GPU).

It removes room/noise AND regenerates the detail a phone or lav mic didn't capture (bandwidth extension), so the
voice sounds close-miked in a treated room. Salah, 2/11: EQ/compressor chains made his voice worse than the raw
take ("التعديلات عم تسيء للصوت") — after this tool, only trim pauses and set loudness; no heavy filters.

    python tools/enhance_voice.py IN.wav OUT.wav [--mode enhance|denoise] [--lambd 0.5] [--tau 0.5] [--nfe 64]

--mode denoise   only the denoiser stage (light, keeps the original timbre)
--lambd          0..1  how strongly the denoiser runs before enhancing (higher = cleaner, more processed)
--tau            0..1  prior temperature of the enhancer (lower = closer to the input, higher = more "studio")
--nfe            solver steps (32 fast, 64 better)

Setup (once per PC, outside the repo — needs an NVIDIA GPU for speed, CPU works but slowly):
    python -m pip install uv
    python -m uv venv --python 3.11 C:/Users/PC/nova-enhance/.venv
    python -m uv pip install --python C:/Users/PC/nova-enhance/.venv/Scripts/python.exe torch==2.5.1 torchaudio==2.5.1 --index-url https://download.pytorch.org/whl/cu124
    python -m uv pip install --python C:/Users/PC/nova-enhance/.venv/Scripts/python.exe --no-deps resemble-enhance
    python -m uv pip install --python C:/Users/PC/nova-enhance/.venv/Scripts/python.exe "numpy<2" librosa==0.10.1 omegaconf==2.3.0 soundfile resampy tqdm rich scipy matplotlib celluloid pandas tabulate ptflops huggingface_hub
    + the inference-only `deepspeed` stub in .venv/Lib/site-packages/deepspeed (deepspeed is training-only and
      doesn't build on Windows) — this script writes it if missing
    model: huggingface ResembleAI/resemble-enhance (enhancer_stage2, 681 MB) → C:/Users/PC/nova-enhance/model
"""
import os, subprocess, sys
from pathlib import Path

HOME = Path(os.environ.get("NOVA_ENHANCE_HOME", "C:/Users/PC/nova-enhance"))
VENV_PY = HOME / ".venv" / "Scripts" / "python.exe"
MODEL = HOME / "model" / "enhancer_stage2"

STUB = {
    "__init__.py": "class DeepSpeedConfig:\n    def __init__(self, *a, **k):\n        raise RuntimeError('deepspeed stub: training not supported')\n\n\ndef init_distributed(*a, **k):\n    pass\n",
    "accelerator/__init__.py": "def get_accelerator():\n    class _A:\n        def communication_backend_name(self):\n            return 'gloo'\n    return _A()\n",
    "runtime/__init__.py": "",
    "runtime/engine.py": "class DeepSpeedEngine:\n    def __init__(self, *a, **k):\n        raise RuntimeError('deepspeed stub')\n",
    "runtime/utils.py": "def clip_grad_norm_(*a, **k):\n    raise RuntimeError('deepspeed stub')\n",
}

WORKER = r'''
import os, pathlib, sys, torch, torchaudio
if os.name == "nt":  # the model's hparams.yaml stores PosixPath objects
    pathlib.PosixPath = pathlib.WindowsPath
from pathlib import Path
from resemble_enhance.enhancer.inference import denoise, enhance
src, out, mode, lambd, tau, nfe, model = sys.argv[1:8]
dwav, sr = torchaudio.load(src)
dwav = dwav.mean(0)
dev = "cuda" if torch.cuda.is_available() else "cpu"
if mode == "denoise":
    y, sr2 = denoise(dwav, sr, dev, run_dir=Path(model))
else:
    y, sr2 = enhance(dwav, sr, dev, nfe=int(nfe), solver="midpoint", lambd=float(lambd), tau=float(tau), run_dir=Path(model))
torchaudio.save(out, y.unsqueeze(0).cpu(), sr2, encoding="PCM_F", bits_per_sample=32)
print(f"{mode} on {dev}: {len(dwav)/sr:.1f}s -> {out} @ {sr2} Hz")
'''


def ensure_stub():
    site = HOME / ".venv" / "Lib" / "site-packages" / "deepspeed"
    for rel, text in STUB.items():
        f = site / rel
        if not f.exists():
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(text, encoding="utf-8")


def main():
    import argparse
    p = argparse.ArgumentParser()
    p.add_argument("src")
    p.add_argument("out")
    p.add_argument("--mode", choices=["enhance", "denoise"], default="enhance")
    p.add_argument("--lambd", type=float, default=0.5)
    p.add_argument("--tau", type=float, default=0.5)
    p.add_argument("--nfe", type=int, default=64)
    a = p.parse_args()
    if not VENV_PY.exists() or not MODEL.exists():
        sys.exit(f"Resemble Enhance is not set up on this PC (expected {VENV_PY} and {MODEL}) — see the setup notes in this file.")
    ensure_stub()
    Path(a.out).parent.mkdir(parents=True, exist_ok=True)
    tmp = Path(a.out).with_suffix(".worker.py")
    tmp.write_text(WORKER, encoding="utf-8")
    try:
        subprocess.run([str(VENV_PY), "-I", str(tmp), str(Path(a.src).resolve()), str(Path(a.out).resolve()),
                        a.mode, str(a.lambd), str(a.tau), str(a.nfe), str(MODEL)], check=True)
    finally:
        tmp.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
