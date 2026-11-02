import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Headphones, Loader2, Pause, Play, Power, Repeat, RotateCcw, Save, Smartphone, Sparkles, Upload, Wand2, X } from "lucide-react";
import { Card, Eyebrow, cx, useToast } from "../components/ui";
import { BUILTIN, MODULES, buildEngine, defaults, loadGate, renderWav, type Engine, type ModuleSpec, type Num, type Params } from "./engine";

type Source = { path: string; size: number; mtime: number };
type Preset = { name: string; note?: string; params: Params };

const api = (p: string) => `/api/voice${p}`;
const fileUrl = (p: string) => api(`/file?path=${encodeURIComponent(p)}`);
const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const label = (p: string) => p.replace(/^audio\//, "").replace(/^recordings\//, "🎙 ");

const readLocal = (): Params | null => {
  try {
    const v = localStorage.getItem("nova.voice.params");
    if (!v) return null;
    const saved = JSON.parse(v) as Params;
    const base = defaults();
    for (const id of Object.keys(base)) base[id] = { ...base[id], ...(saved[id] || {}) };
    return base;
  } catch {
    return null;
  }
};

// ---------- small controls ----------
function Switch({ on, onChange, label: l }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={l} onClick={() => onChange(!on)}
      className={cx("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-olive" : "bg-fg/15")}>
      <span className={cx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "right-0.5" : "right-[22px]")} />
    </button>
  );
}

function Slider({ spec, value, onChange, disabled }: { spec: Num; value: number; onChange: (v: number) => void; disabled: boolean }) {
  const shown = Math.abs(value) >= 1000 ? `${(value / 1000).toFixed(value % 1000 ? 1 : 0)}k` : Number.isInteger(spec.step) ? value.toFixed(0) : value.toFixed(spec.step < 0.1 ? 2 : 1);
  return (
    <label className={cx("grid gap-1", disabled && "opacity-40")}>
      <span className="flex items-baseline justify-between text-[11px] text-muted">
        <span>{spec.label || " "}</span>
        <button type="button" title="رجّع للافتراضي" onDoubleClick={() => onChange(spec.def)} className="num text-fg/90" dir="ltr">
          {value > 0 && spec.unit === "dB" ? "+" : ""}{shown} {spec.unit}
        </button>
      </span>
      <input type="range" min={spec.min} max={spec.max} step={spec.step} value={value} disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))} onDoubleClick={() => onChange(spec.def)}
        className="h-1.5 w-full cursor-pointer accent-accent" dir="ltr" />
    </label>
  );
}

function GrMeter({ db }: { db: number }) {
  const w = Math.min(100, (-db / 18) * 100);
  return (
    <div className="flex items-center gap-2" title="قديش عم يضغط">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-fg/10" dir="ltr">
        <div className="h-full rounded-full bg-gold transition-[width] duration-75" style={{ width: `${w}%` }} />
      </div>
      <span className="num w-10 text-[10px] text-muted" dir="ltr">{db < -0.05 ? db.toFixed(1) : "0.0"}</span>
    </div>
  );
}

function ModuleCard({ m, p, gr, onChange, onReset }: { m: ModuleSpec; p: Params[string]; gr?: number; onChange: (k: string, v: number | boolean) => void; onReset: () => void }) {
  const on = Boolean(p.on);
  const always = m.id === "input" || m.id === "output";
  return (
    <Card className={cx("p-4 transition", !on && "opacity-70")}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg leading-none">{m.title}</h3>
            <span className="text-[10px] uppercase tracking-wider text-muted" dir="ltr">{m.en}</span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">{m.desc}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={onReset} title="رجّع إعدادات هالطبقة" className="grid h-7 w-7 place-items-center rounded-lg text-muted hover:bg-fg/5 hover:text-fg">
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          {!always && <Switch on={on} onChange={(v) => onChange("on", v)} label={`تشغيل ${m.title}`} />}
        </div>
      </div>
      {m.gr && gr !== undefined && <div className="mt-3"><GrMeter db={on ? gr : 0} /></div>}
      <div className={cx("mt-4 grid gap-3", m.params.length > 3 ? "grid-cols-2" : "grid-cols-1")}>
        {m.params.map((s) => (
          <Slider key={s.key} spec={s} value={p[s.key] as number} disabled={!on && !always} onChange={(v) => onChange(s.key, v)} />
        ))}
      </div>
    </Card>
  );
}

/** QR that opens the phone teleprompter recorder (needs `npm --prefix board-app run phone` for HTTPS on the Wi-Fi). */
function PhoneCard() {
  const [info, setInfo] = useState<{ url: string; qr: string } | null>(null);
  useEffect(() => {
    fetch(api("/phone-info")).then((r) => r.json()).then(async (d: { ips: string[]; port: number; token: string }) => {
      const url = `https://${d.ips[0]}:${d.port}/?rec=1&k=${d.token}`;
      const QR = await import("qrcode");
      setInfo({ url, qr: await QR.toDataURL(url, { margin: 1, width: 360, color: { dark: "#10141C", light: "#FFFFFF" } }) });
    }).catch(() => setInfo(null));
  }, []);
  return (
    <Card className="p-5">
      <Eyebrow>سجّل من موبايلك</Eyebrow>
      <p className="mt-2 text-xs leading-relaxed text-muted">ملقّن بيعرضلك سطر سطر، وبيتأكد من كل جملة: أخضر وبينقلك للي بعدها، أحمر وبيقلك عيدها.</p>
      {info ? (
        <>
          <img src={info.qr} alt="QR لفتح المسجّل على الموبايل" className="mx-auto mt-3 w-44 rounded-xl" />
          <div className="mt-2 break-all text-center text-[10px] text-muted" dir="ltr">{info.url}</div>
        </>
      ) : <div className="mt-3 text-xs text-muted">عم جهّز الرابط…</div>}
      <ol className="mt-3 list-decimal space-y-1 pr-4 text-[11px] text-muted">
        <li>شغّل على الكمبيوتر: <code dir="ltr" className="rounded bg-fg/10 px-1">npm --prefix board-app run phone</code></li>
        <li>الموبايل والكمبيوتر على نفس الواي فاي، وامسح الـQR بالكاميرا.</li>
        <li>أول مرة بيطلع تحذير أمان: «إظهار التفاصيل» ثم «زيارة هذا الموقع».</li>
      </ol>
    </Card>
  );
}

// ---------- main ----------
export function VoiceStudio() {
  const toast = useToast();
  const [sources, setSources] = useState<Source[]>([]);
  const [src, setSrc] = useState<string>(() => localStorage.getItem("nova.voice.src") || "");
  const [ref, setRef] = useState<string>(() => localStorage.getItem("nova.voice.ref") || "");
  const [params, setParams] = useState<Params>(() => readLocal() ?? defaults());
  const [presetName, setPresetName] = useState("Pro (اللي عجبك)");
  const [saved, setSaved] = useState<Preset[]>([]);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(true);
  const [bypass, setBypass] = useState(false);
  const [useRef_, setUseRef] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [denoise, setDenoise] = useState(0.85);
  const [duration, setDuration] = useState(0);
  const [gr, setGr] = useState<Record<string, number>>({});
  const [exportName, setExportName] = useState("final-studio");
  const [exported, setExported] = useState<string | null>(null);
  const [srcVersion, setSrcVersion] = useState(0);
  const [phoneNews, setPhoneNews] = useState<{ orig: string; clean?: string; stage: "cleaning" | "ready" | "error" } | null>(null);
  const seenPhone = useRef<Record<string, number> | null>(null);

  const ctxRef = useRef<AudioContext | null>(null);
  const eng = useRef<{ engine: Engine; mono: GainNode; wet: GainNode; dry: GainNode; main: GainNode; refG: GainNode; analyser: AnalyserNode } | null>(null);
  const bufs = useRef(new Map<string, AudioBuffer>());
  const play = useRef<{ nodes: AudioBufferSourceNode[]; startedAt: number; offset: number } | null>(null);
  const offset = useRef(0);
  const wave = useRef<HTMLCanvasElement>(null);
  const spec = useRef<HTMLCanvasElement>(null);
  const peaks = useRef<Float32Array | null>(null);

  // ---------- data ----------
  const loadSources = useCallback(async () => {
    const list: Source[] = await fetch(api("/sources")).then((r) => r.json());
    setSources(list);
    return list;
  }, []);
  const loadPresets = useCallback(async () => setSaved(await fetch(api("/presets")).then((r) => r.json())), []);
  useEffect(() => {
    loadSources().then((list) => {
      seenPhone.current = Object.fromEntries(list.filter((s) => /phone-assembled\.wav$/.test(s.path)).map((s) => [s.path, s.mtime]));
      if (!src && list.length) setSrc(list.find((s) => /assembled/.test(s.path))?.path ?? list[0].path);
      if (!ref) setRef(list.find((s) => /final-pro\.wav$/.test(s.path))?.path ?? "");
    });
    loadPresets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { try { localStorage.setItem("nova.voice.params", JSON.stringify(params)); } catch { /* private mode */ } }, [params]);
  useEffect(() => { try { localStorage.setItem("nova.voice.src", src); localStorage.setItem("nova.voice.ref", ref); } catch { /* private mode */ } }, [src, ref]);

  const ensureCtx = useCallback(async () => {
    if (!ctxRef.current) {
      const ctx = new AudioContext({ sampleRate: 48000, latencyHint: "interactive" });
      ctxRef.current = ctx;
      const gate = await loadGate(ctx);
      const engine = buildEngine(ctx, params, true, gate);
      const mono = ctx.createGain();
      mono.channelCount = 1; mono.channelCountMode = "explicit"; mono.channelInterpretation = "speakers";
      const wet = ctx.createGain(), dry = ctx.createGain(), main = ctx.createGain(), refG = ctx.createGain();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 8192; analyser.smoothingTimeConstant = 0.75;
      mono.connect(engine.input); engine.output.connect(wet).connect(main);
      mono.connect(dry).connect(main);
      main.connect(analyser); refG.connect(analyser); analyser.connect(ctx.destination);
      eng.current = { engine, mono, wet, dry, main, refG, analyser };
    }
    if (ctxRef.current.state === "suspended") await ctxRef.current.resume();
    return ctxRef.current;
  }, [params]);

  const getBuffer = useCallback(async (path: string) => {
    if (bufs.current.has(path)) return bufs.current.get(path)!;
    const ctx = await ensureCtx();
    const data = await fetch(fileUrl(path)).then((r) => { if (!r.ok) throw new Error("ما قدرت إقرا الملف"); return r.arrayBuffer(); });
    const b = await ctx.decodeAudioData(data);
    bufs.current.set(path, b);
    return b;
  }, [ensureCtx]);

  // waveform peaks for the selected source
  useEffect(() => {
    if (!src) return;
    let alive = true;
    (async () => {
      try {
        const b = await getBuffer(src);
        if (!alive) return;
        const d = b.getChannelData(0);
        const cols = 900;
        const pk = new Float32Array(cols);
        const step = Math.floor(d.length / cols);
        for (let c = 0; c < cols; c++) {
          let m = 0;
          for (let i = c * step; i < (c + 1) * step; i++) m = Math.max(m, Math.abs(d[i]));
          pk[c] = m;
        }
        const max = Math.max(...pk) || 1;
        peaks.current = pk.map((v) => v / max);
        setDuration(b.duration);
        offset.current = 0;
      } catch (e) {
        toast(String((e as Error).message));
      }
    })();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, srcVersion]);

  // live parameter + routing updates
  useEffect(() => { eng.current?.engine.update(params); }, [params]);
  useEffect(() => {
    const e = eng.current, ctx = ctxRef.current;
    if (!e || !ctx) return;
    const t = ctx.currentTime;
    e.wet.gain.setTargetAtTime(bypass ? 0 : 1, t, 0.01);
    e.dry.gain.setTargetAtTime(bypass ? 1 : 0, t, 0.01);
    e.main.gain.setTargetAtTime(useRef_ ? 0 : 1, t, 0.01);
    e.refG.gain.setTargetAtTime(useRef_ ? 1 : 0, t, 0.01);
  }, [bypass, useRef_, playing]);

  const position = () => {
    const ctx = ctxRef.current;
    const pl = play.current;
    if (!ctx || !pl || !duration) return offset.current;
    const p = pl.offset + ctx.currentTime - pl.startedAt;
    return loop ? p % duration : Math.min(p, duration);
  };

  const stop = useCallback(() => {
    if (play.current) {
      offset.current = position();
      play.current.nodes.forEach((n) => { try { n.stop(); } catch { /* already stopped */ } });
      play.current = null;
    }
    setPlaying(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, loop]);

  const start = useCallback(async (from?: number) => {
    if (!src) return;
    const ctx = await ensureCtx();
    const e = eng.current!;
    e.engine.update(params);
    if (play.current) { play.current.nodes.forEach((n) => { try { n.stop(); } catch { /* */ } }); play.current = null; }
    const b = await getBuffer(src);
    const at = from ?? offset.current;
    const main = ctx.createBufferSource();
    main.buffer = b; main.loop = loop;
    main.connect(e.mono);
    const nodes = [main];
    if (ref) {
      const rb = await getBuffer(ref);
      const r = ctx.createBufferSource();
      r.buffer = rb; r.loop = loop;
      r.connect(e.refG);
      r.start(ctx.currentTime + 0.03, Math.min(at, rb.duration - 0.01));
      nodes.push(r);
    }
    main.start(ctx.currentTime + 0.03, at);
    main.onended = () => { if (!loop && play.current?.nodes[0] === main) { play.current = null; offset.current = 0; setPlaying(false); } };
    play.current = { nodes, startedAt: ctx.currentTime + 0.03, offset: at };
    setPlaying(true);
  }, [src, ref, loop, params, ensureCtx, getBuffer]);

  useEffect(() => { if (playing) start(position()); /* restart with new source/ref/loop */ // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, ref, loop]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" && !(e.target instanceof HTMLInputElement)) { e.preventDefault(); playing ? stop() : start(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing, start, stop]);

  // ---------- drawing loop: waveform playhead, spectrum + EQ curve, GR meters ----------
  useEffect(() => {
    let raf = 0, tick = 0;
    const freqs = new Float32Array(240).map((_, i) => 30 * Math.pow(16000 / 30, i / 239));
    const mag = new Float32Array(240), ph = new Float32Array(240);
    const css = (v: string) => `rgb(${getComputedStyle(document.documentElement).getPropertyValue(v).trim().split(" ").join(",")})`;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const accent = css("--accent"), muted = css("--muted"), line = css("--line");
      // waveform
      const w = wave.current;
      if (w && peaks.current) {
        const g = w.getContext("2d")!, W = (w.width = w.clientWidth * 2), H = (w.height = w.clientHeight * 2);
        const pk = peaks.current, pos = duration ? position() / duration : 0;
        for (let i = 0; i < pk.length; i++) {
          const x = (i / pk.length) * W, h = Math.max(2, pk[i] * H * 0.9);
          g.fillStyle = i / pk.length < pos ? accent : muted;
          g.globalAlpha = i / pk.length < pos ? 0.95 : 0.35;
          g.fillRect(x, (H - h) / 2, Math.max(1, W / pk.length - 1), h);
        }
        g.globalAlpha = 1; g.fillStyle = accent; g.fillRect(pos * W - 1, 0, 3, H);
      }
      // spectrum + EQ response
      const c = spec.current, e = eng.current;
      if (c) {
        const g = c.getContext("2d")!, W = (c.width = c.clientWidth * 2), H = (c.height = c.clientHeight * 2);
        const fx = (f: number) => (Math.log(f / 30) / Math.log(16000 / 30)) * W;
        g.strokeStyle = line; g.lineWidth = 1;
        g.font = "18px IBM Plex Sans Arabic"; g.fillStyle = muted;
        for (const f of [100, 300, 1000, 3000, 10000]) { g.beginPath(); g.moveTo(fx(f), 0); g.lineTo(fx(f), H); g.stroke(); g.fillText(f >= 1000 ? `${f / 1000}k` : String(f), fx(f) + 4, H - 8); }
        if (e && ctxRef.current) {
          const a = e.analyser, bins = new Float32Array(a.frequencyBinCount);
          a.getFloatFrequencyData(bins);
          const sr = ctxRef.current.sampleRate;
          g.beginPath();
          for (let x = 0; x < W; x += 3) {
            const f = 30 * Math.pow(16000 / 30, x / W), k = Math.round((f / (sr / 2)) * bins.length);
            const y = H - ((Math.max(-100, bins[k] ?? -100) + 100) / 90) * H;
            x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
          }
          g.lineTo(W, H); g.lineTo(0, H); g.closePath();
          g.fillStyle = accent; g.globalAlpha = 0.18; g.fill(); g.globalAlpha = 1;
          // EQ curve (corrective + tone, only enabled layers)
          const total = new Float32Array(240);
          const nodes = e.engine.eqNodes;
          const p = params;
          nodes.forEach((nd, i) => {
            if ((i < 3 && !p.cut.on) || (i >= 3 && !p.tone.on) || bypass) return;
            nd.getFrequencyResponse(freqs, mag, ph);
            for (let j = 0; j < 240; j++) total[j] += 20 * Math.log10(mag[j]);
          });
          g.beginPath(); g.strokeStyle = "#B8B441"; g.lineWidth = 3;
          for (let j = 0; j < 240; j++) { const x = fx(freqs[j]), y = H / 2 - (total[j] / 18) * (H / 2); j ? g.lineTo(x, y) : g.moveTo(x, y); }
          g.stroke();
        }
      }
      if (e && ++tick % 4 === 0) setGr(e.engine.reductions());
    };
    draw();
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, loop, params, bypass]);

  const seek = (ev: React.MouseEvent<HTMLCanvasElement>) => {
    const r = ev.currentTarget.getBoundingClientRect();
    const t = ((ev.clientX - r.left) / r.width) * duration;
    offset.current = t;
    if (playing) start(t);
  };

  // ---------- actions ----------
  const setP = (id: string, k: string, v: number | boolean) => setParams((p) => ({ ...p, [id]: { ...p[id], [k]: v } }));
  const resetModule = (id: string) => setParams((p) => ({ ...p, [id]: defaults()[id] }));
  const applyPreset = (pr: Preset) => {
    const base = defaults();
    for (const id of Object.keys(base)) base[id] = { ...base[id], ...(pr.params[id] || {}) };
    setParams(base);
    setPresetName(pr.name);
    toast(`اشتغل: ${pr.name}`);
  };

  const doDenoise = async () => {
    if (!src) return;
    setBusy("denoise");
    try {
      const r = await fetch(api("/denoise"), { method: "POST", body: JSON.stringify({ path: src, amount: denoise }) }).then((x) => x.json());
      if (r.error) throw new Error(r.error);
      await loadSources();
      bufs.current.delete(r.path);
      setSrc(r.path);
      toast("نضّفت ضجة الغرفة ✓");
    } catch (e) {
      toast(`ما زبط: ${(e as Error).message.slice(0, 80)}`);
    } finally {
      setBusy(null);
    }
  };

  const doDeclick = async () => {
    if (!src) return;
    setBusy("declick");
    try {
      const r = await fetch(api("/declick"), { method: "POST", body: JSON.stringify({ path: src }) }).then((x) => x.json());
      if (r.error) throw new Error(r.error);
      await loadSources();
      bufs.current.delete(r.path);
      setSrc(r.path);
      toast("شلت تبتبة الشفايف ✓");
    } catch (e) {
      toast(`ما زبط: ${(e as Error).message.slice(0, 80)}`);
    } finally {
      setBusy(null);
    }
  };

  // ---------- new phone recording → clean it and open it ----------
  const onPhoneRecording = async (orig: string) => {
    stop();
    setPhoneNews({ orig, stage: "cleaning" });
    toast("وصل تسجيل جديد من الموبايل 📱");
    try {
      const post = (route: string, body: object) =>
        fetch(api(route), { method: "POST", body: JSON.stringify(body) }).then((x) => x.json()).then((r) => { if (r.error) throw new Error(r.error); return r.path as string; });
      const declicked = await post("/declick", { path: orig });
      const clean = await post("/denoise", { path: declicked, amount: 0.85 });
      [orig, declicked, clean].forEach((p) => bufs.current.delete(p)); // same file names are rewritten
      await loadSources();
      setSrc(clean);
      setSrcVersion((v) => v + 1);
      setPhoneNews({ orig, clean, stage: "ready" });
    } catch {
      bufs.current.delete(orig);
      setSrc(orig);
      setSrcVersion((v) => v + 1);
      setPhoneNews({ orig, stage: "error" });
    }
  };
  const onPhoneRef = useRef(onPhoneRecording);
  onPhoneRef.current = onPhoneRecording;

  useEffect(() => {
    const id = window.setInterval(async () => {
      if (!seenPhone.current) return;
      try {
        const list: Source[] = await fetch(api("/sources")).then((r) => r.json());
        const fresh = list.filter((s) => /phone-assembled\.wav$/.test(s.path) && s.mtime > (seenPhone.current![s.path] ?? 0));
        if (!fresh.length) return;
        for (const s of fresh) seenPhone.current![s.path] = s.mtime;
        setSources(list);
        onPhoneRef.current(fresh.sort((a, b) => b.mtime - a.mtime)[0].path);
      } catch { /* server restarting */ }
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const savePreset = async () => {
    const name = window.prompt("اسم الإعداد:", presetName.replace(/^Pro \(اللي عجبك\)$/, "إعدادي"));
    if (!name) return;
    await fetch(api("/presets"), { method: "POST", body: JSON.stringify({ name, params }) });
    await loadPresets();
    setPresetName(name);
    toast("انحفظ الإعداد ✓");
  };

  const folder = useMemo(() => {
    const m = src.match(/^audio\/([^/]+)\//);
    return m && m[1] !== "studio-sources" ? `audio/${m[1]}` : "audio/voice-test";
  }, [src]);

  const doExport = async () => {
    if (!src) return;
    setBusy("export");
    setExported(null);
    try {
      const b = await getBuffer(src);
      const wav = await renderWav(b, params);
      const meta = { preset: presetName, source: src, params };
      const header = btoa(unescape(encodeURIComponent(JSON.stringify(meta))));
      const r = await fetch(api(`/export?folder=${encodeURIComponent(folder)}&name=${encodeURIComponent(exportName)}`), {
        method: "POST", body: wav, headers: { "x-preset": header },
      }).then((x) => x.json());
      if (r.error) throw new Error(r.error);
      bufs.current.delete(r.path);
      await loadSources();
      setExported(r.path);
      toast("انحفظ الصوت المعتمد ✓");
    } catch (e) {
      toast(`ما زبط التصدير: ${(e as Error).message.slice(0, 80)}`);
    } finally {
      setBusy(null);
    }
  };

  const grouped = useMemo(() => {
    const g = new Map<string, Source[]>();
    for (const s of sources) {
      const k = s.path.startsWith("recordings/") ? "تسجيلاتك الخام" : s.path.split("/").slice(0, 2).join("/");
      g.set(k, [...(g.get(k) || []), s]);
    }
    return [...g.entries()];
  }, [sources]);

  const pos = duration ? position() : 0;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
      <div className="grid min-w-0 gap-6">
        {phoneNews && (
          <Card className="border-olive/60 bg-olive/10 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-olive text-ink">
                  {phoneNews.stage === "cleaning" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Smartphone className="h-5 w-5" />}
                </span>
                <div>
                  <div className="font-medium">وصل تسجيل جديد من الموبايل</div>
                  <div className="text-xs text-muted">
                    {phoneNews.stage === "cleaning" ? "عم شيل التبتب ونضّف ضجة الغرفة…"
                      : phoneNews.stage === "ready" ? "شلت التبتب ونضّفت الضجة، وفتحته. جاهز للتعديل."
                        : "ما زبط التنظيف التلقائي، فتحتلك الصوت الخام."}
                  </div>
                  <div className="text-[10px] text-muted" dir="ltr">{phoneNews.orig}</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {phoneNews.stage === "ready" && saved.some((pr) => pr.name.startsWith("دافي")) && (
                  <button type="button" onClick={() => applyPreset(saved.find((pr) => pr.name.startsWith("دافي"))!)} className="rounded-lg bg-olive px-3 py-2 text-xs font-medium text-ink">
                    طبّق «دافي وناعم»
                  </button>
                )}
                {phoneNews.stage !== "cleaning" && (
                  <>
                    <button type="button" onClick={() => start(0)} className="inline-flex items-center gap-1 rounded-lg bg-fg/[0.07] px-3 py-2 text-xs"><Play className="h-3.5 w-3.5" /> اسمع</button>
                    {phoneNews.clean && (
                      <button type="button" onClick={() => setSrc(src === phoneNews.orig ? phoneNews.clean! : phoneNews.orig)} className="rounded-lg bg-fg/[0.07] px-3 py-2 text-xs">
                        {src === phoneNews.orig ? "النسخة المنضّفة" : "الصوت الخام"}
                      </button>
                    )}
                  </>
                )}
                <button type="button" onClick={() => setPhoneNews(null)} aria-label="سكّر" className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-fg/5"><X className="h-4 w-4" /></button>
              </div>
            </div>
          </Card>
        )}

        {/* transport */}
        <Card className="p-5">
          <div className="flex flex-wrap items-end gap-3">
            <label className="grid min-w-0 basis-full gap-1 md:min-w-[240px] md:basis-0 md:flex-1">
              <Eyebrow>الصوت اللي عم تعدّله</Eyebrow>
              <select value={src} onChange={(e) => setSrc(e.target.value)} className="w-full min-w-0 truncate rounded-xl border border-line bg-raised px-3 py-2 text-sm" dir="ltr">
                {grouped.map(([g, list]) => (
                  <optgroup key={g} label={g}>
                    {list.map((s) => <option key={s.path} value={s.path}>{label(s.path)}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
            <div className="flex items-end gap-2 rounded-xl border border-line/70 bg-raised/50 p-2">
              <label className="grid w-36 gap-1">
                <span className="flex justify-between text-[11px] text-muted"><span>تنظيف ضجة الغرفة</span><span className="num" dir="ltr">{Math.round(denoise * 100)}%</span></span>
                <input type="range" min={0.3} max={1} step={0.05} value={denoise} onChange={(e) => setDenoise(Number(e.target.value))} className="accent-accent" dir="ltr" />
              </label>
              <button type="button" onClick={doDenoise} disabled={!!busy} className="inline-flex items-center gap-1.5 rounded-lg bg-fg/[0.07] px-3 py-2 text-xs hover:bg-fg/10 disabled:opacity-50">
                {busy === "denoise" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Wand2 className="h-3.5 w-3.5" />} نضّف
              </button>
            </div>
            <button type="button" onClick={doDeclick} disabled={!!busy} title="بيشيل طقطقة وتبتبة الشفايف بين الكلمات. استعمله قبل كل شي"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line/70 bg-raised/50 px-3 py-3 text-xs hover:bg-fg/5 disabled:opacity-50">
              {busy === "declick" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />} شيل التبتب
            </button>
          </div>

          <canvas ref={wave} onClick={seek} className="mt-5 h-24 w-full cursor-pointer rounded-xl bg-fg/[0.03]" />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => (playing ? stop() : start())} aria-label={playing ? "إيقاف" : "تشغيل"}
              className="grid h-12 w-12 place-items-center rounded-full bg-maroon text-white shadow-soft hover:brightness-110">
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-[-1px]" />}
            </button>
            <span className="num text-sm text-muted" dir="ltr">{fmtTime(pos)} / {fmtTime(duration)}</span>
            <button type="button" onClick={() => setLoop(!loop)} className={cx("inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs", loop ? "bg-olive/20 text-fg" : "text-muted hover:bg-fg/5")}>
              <Repeat className="h-3.5 w-3.5" /> تكرار
            </button>
            <div className="mx-1 h-6 w-px bg-line" />
            <div className="flex rounded-xl border border-line bg-panel p-1 text-xs">
              {[["مع الفلاتر", false], ["الصوت الخام", true]].map(([l, v]) => (
                <button key={String(l)} type="button" onClick={() => { setBypass(v as boolean); setUseRef(false); }}
                  className={cx("rounded-lg px-3 py-1.5", !useRef_ && bypass === v ? "bg-raised text-fg shadow-soft" : "text-muted hover:text-fg")}>{l}</button>
              ))}
              <button type="button" disabled={!ref} onClick={() => setUseRef(true)}
                className={cx("inline-flex items-center gap-1 rounded-lg px-3 py-1.5 disabled:opacity-40", useRef_ ? "bg-raised text-fg shadow-soft" : "text-muted hover:text-fg")}>
                <Headphones className="h-3.5 w-3.5" /> المرجع
              </button>
            </div>
            <label className="flex min-w-[200px] flex-1 items-center gap-2 text-xs text-muted">
              مرجع للمقارنة:
              <select value={ref} onChange={(e) => setRef(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-line bg-raised px-2 py-1.5 text-xs" dir="ltr">
                <option value="">—</option>
                {sources.map((s) => <option key={s.path} value={s.path}>{label(s.path)}</option>)}
              </select>
            </label>
          </div>
          <p className="mt-3 text-[11px] text-muted">مسطرة المسافة = تشغيل/إيقاف · كبسة على الموجة = روح لهالمكان · دبل كليك على أي سلايدر = يرجع للافتراضي · كل تغيير بينسمع فوراً</p>
        </Card>

        {/* spectrum */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <Eyebrow>الطيف الصوتي (الأحمر) ومنحنى الـEQ (الزيتي)</Eyebrow>
            <span className="text-[11px] text-muted">البيس يسار ← الحدة يمين</span>
          </div>
          <canvas ref={spec} className="mt-3 h-40 w-full rounded-xl bg-fg/[0.03]" dir="ltr" />
        </Card>

        {/* rack */}
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {MODULES.map((m, i) => (
            <div key={m.id} className="relative">
              <span className="num absolute -right-1 -top-2 z-[1] grid h-6 w-6 place-items-center rounded-full bg-maroon text-[11px] text-white shadow-soft">{i + 1}</span>
              <ModuleCard m={m} p={params[m.id]} gr={gr[m.id]} onChange={(k, v) => setP(m.id, k, v)} onReset={() => resetModule(m.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* side panel */}
      <aside className="grid h-max gap-6 xl:sticky xl:top-6">
        <PhoneCard />
        <Card className="p-5">
          <Eyebrow>الإعدادات الجاهزة</Eyebrow>
          <ul className="mt-3 grid gap-1.5">
            {[...BUILTIN, ...saved].map((pr) => (
              <li key={pr.name}>
                <button type="button" onClick={() => applyPreset(pr)}
                  className={cx("flex w-full items-center justify-between rounded-xl px-3 py-2 text-right text-sm transition", presetName === pr.name ? "bg-fg/[0.07]" : "hover:bg-fg/[0.04]")}>
                  <span className="grid">
                    <span>{pr.name}</span>
                    {pr.note && <span className="text-[11px] text-muted">{pr.note}</span>}
                  </span>
                  {presetName === pr.name && <Check className="h-4 w-4 text-olive" />}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={savePreset} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-sm hover:border-accent/60">
            <Save className="h-4 w-4" /> احفظ إعداداتي الحالية
          </button>
          <p className="mt-2 text-[11px] text-muted">الإعدادات بتنحفظ بـaudio/presets وبتنتقل للجهاز التاني مع GitHub.</p>
        </Card>

        <Card className="p-5">
          <Eyebrow>اعتماد الصوت</Eyebrow>
          <p className="mt-2 text-xs leading-relaxed text-muted">لما يعجبك الصوت، صدّره. بيطلع <b>WAV بدقة 24-bit</b> على مستوى إنستغرام (-14 LUFS)، ومعه ملف فيه كل الإعدادات.</p>
          <label className="mt-3 grid gap-1">
            <span className="text-[11px] text-muted">اسم الملف</span>
            <input value={exportName} onChange={(e) => setExportName(e.target.value)} className="rounded-xl border border-line bg-raised px-3 py-2 text-sm" dir="ltr" />
          </label>
          <div className="mt-1 text-[11px] text-muted" dir="ltr">{folder}/{exportName}.wav</div>
          <button type="button" onClick={doExport} disabled={!!busy || !src}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-olive px-3 py-2.5 font-medium text-ink shadow-soft hover:brightness-105 disabled:opacity-50">
            {busy === "export" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} اعتمد وصدّر WAV
          </button>
          {exported && (
            <div className="mt-3 rounded-xl bg-olive/15 p-3 text-xs">
              <div className="flex items-center gap-1.5 font-medium"><Sparkles className="h-3.5 w-3.5" /> جاهز</div>
              <div className="mt-1 break-all text-muted" dir="ltr">{exported}</div>
              <audio controls src={fileUrl(exported)} className="mt-2 w-full" />
              <div className="mt-2">قلّي لـClaude: «اعتمدت {exported.split("/").pop()}».</div>
            </div>
          )}
        </Card>

        <Card className="p-5 text-xs leading-relaxed text-muted">
          <div className="mb-1 flex items-center gap-1.5 text-fg"><Power className="h-3.5 w-3.5 text-olive" /> نصايح سريعة</div>
          <ul className="list-disc space-y-1 pr-4">
            <li>اسمع بسماعة، وقارن دايماً مع «المرجع» ومع «الصوت الخام».</li>
            <li>إذا الصوت صار معدني أو فيه "ماء": خفّف التنظيف أو الـExciter.</li>
            <li>إذا صار مخنوق أو بلا روح: خفّف نسبة الكومبريسرات.</li>
            <li>الـReverb للإحساس بس. إذا سمعته كصدى، يعني كتير.</li>
          </ul>
        </Card>
      </aside>
    </div>
  );
}
