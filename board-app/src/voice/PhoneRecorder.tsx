import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Loader2, Mic, Play, RotateCcw, Square, Wand2, X } from "lucide-react";
import { cx } from "../components/ui";

// Phone teleprompter recorder: shows one script line, records it as raw WAV (no phone processing),
// sends it to the PC to be checked word by word, then turns green and moves on, or red and asks again.

type Word = { text: string; ok: boolean; state?: "ok" | "missing" | "unclear"; heard?: string };
type Take = { file: string; pass: boolean; score: number; heard: string; reason: string; words: Word[] };
type Line = { text: string; takes: Take[]; chosen?: string };
type Session = { script: string; lines: Line[] };
type ScriptInfo = { id: string; lines: number; done: number };
type Status = "idle" | "arming" | "listening" | "recording" | "checking" | "pass" | "fail" | "error";

const KEY = (() => {
  const k = new URLSearchParams(location.search).get("k") || "";
  try {
    if (k) sessionStorage.setItem("nova.k", k);
    return k || sessionStorage.getItem("nova.k") || "";
  } catch {
    return k;
  }
})();
const api = (p: string, init: RequestInit = {}) =>
  fetch(`/api/voice${p}`, { ...init, headers: { ...(init.headers || {}), "x-nova-key": KEY } }).then(async (r) => {
    const body = await r.json();
    if (!r.ok) throw new Error(body.error || r.statusText);
    return body;
  });
// play=1 → AAC copy with byte ranges: iPhone Safari can't play the raw 32-bit float takes
const fileUrl = (p: string) => `/api/voice/file?path=${encodeURIComponent(p)}&k=${encodeURIComponent(KEY)}&play=1`;

const SILENCE_END = 0.9; // seconds of quiet that end a take
const PREROLL = 0.35;
const MAX_TAKE = 25;

function encodeWav(chunks: Float32Array[], sr: number) {
  const len = chunks.reduce((a, c) => a + c.length, 0);
  const buf = new ArrayBuffer(44 + len * 4);
  const dv = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  str(0, "RIFF"); dv.setUint32(4, 36 + len * 4, true); str(8, "WAVE");
  str(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 3, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 32, true);
  str(36, "data"); dv.setUint32(40, len * 4, true);
  const out = new Float32Array(buf, 44);
  let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return new Blob([buf], { type: "audio/wav" });
}

const STATUS_TEXT: Record<Status, string> = {
  idle: "اكبس الزر وابدأ",
  arming: "لحظة… عم أسمع الغرفة",
  listening: "احكي هلأ 🎙",
  recording: "عم سجّل…",
  checking: "عم أتأكد من الكلمات…",
  pass: "ممتاز ✓",
  fail: "عيدها",
  error: "صار خطأ",
};

export function PhoneRecorder() {
  const [scripts, setScripts] = useState<ScriptInfo[] | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [line, setLine] = useState(0);
  const [status, setStatusState] = useState<Status>("idle");
  const [result, setResult] = useState<(Take & { path?: string }) | null>(null);
  const [error, setError] = useState("");
  const [auto, setAuto] = useState(true);
  const [level, setLevel] = useState(-90);
  const [clip, setClip] = useState(false);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState<string>(() => localStorage.getItem("nova.rec.mic") || "");
  const [micLabel, setMicLabel] = useState("");
  const [assembled, setAssembled] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const statusRef = useRef<Status>("idle");
  const setStatus = (s: Status) => { statusRef.current = s; setStatusState(s); };
  const audio = useRef<{ ctx: AudioContext; stream: MediaStream; src: MediaStreamAudioSourceNode; node: AudioWorkletNode } | null>(null);
  const rec = useRef({ floor: [] as number[], thr: -45, pre: [] as Float32Array[], take: [] as Float32Array[], above: 0, voiceAt: 0, startAt: 0, level: -90, clipAt: -10 });
  const lineRef = useRef(0);
  const autoRef = useRef(auto);
  const wake = useRef<{ release: () => Promise<void> } | null>(null);
  lineRef.current = line;
  autoRef.current = auto;

  useEffect(() => { document.documentElement.classList.add("dark"); }, []);
  useEffect(() => { api("/scripts").then(setScripts).catch((e) => setError(e.message)); }, []);
  useEffect(() => {
    const id = window.setInterval(() => {
      const r = rec.current;
      setLevel(r.level);
      setClip(audio.current ? audio.current.ctx.currentTime - r.clipAt < 1.5 : false);
    }, 80);
    return () => window.clearInterval(id);
  }, []);

  const openScript = async (id: string) => {
    const s: Session = await api(`/session?script=${encodeURIComponent(id)}`);
    setSession(s);
    const first = s.lines.findIndex((l) => !l.chosen);
    setLine(first === -1 ? 0 : first);
    setResult(null);
    setAssembled(null);
    setStatus("idle");
  };

  // ---------- audio ----------
  const finish = useCallback(async () => {
    const a = audio.current;
    if (!a || statusRef.current !== "recording") return;
    setStatus("checking");
    const r = rec.current;
    const wav = encodeWav(r.take, a.ctx.sampleRate);
    r.take = [];
    const ln = lineRef.current;
    try {
      const res = await api(`/take?script=${encodeURIComponent(session!.script)}&line=${ln}`, { method: "POST", body: wav });
      setResult(res);
      setSession(await api(`/session?script=${encodeURIComponent(session!.script)}`));
      // never move on while any word is red, whatever the server says
      if (res.pass && (res.words as Word[]).every((w) => w.ok)) {
        setStatus("pass");
        navigator.vibrate?.(60);
        window.setTimeout(() => {
          if (statusRef.current !== "pass" || lineRef.current !== ln) return;
          if (ln + 1 < session!.lines.length) {
            setLine(ln + 1);
            setResult(null);
            if (autoRef.current) arm(); else setStatus("idle");
          } else {
            setStatus("idle");
          }
        }, 1100);
      } else {
        setStatus("fail");
        navigator.vibrate?.([80, 60, 80]);
        window.setTimeout(() => { if (statusRef.current === "fail" && autoRef.current && lineRef.current === ln) arm(); }, 2200);
      }
    } catch (e) {
      setError((e as Error).message);
      setStatus("error");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);
  const finishRef = useRef(finish);
  finishRef.current = finish;

  const onChunk = (x: Float32Array) => {
    const a = audio.current;
    if (!a) return;
    const r = rec.current;
    const t = a.ctx.currentTime;
    let sum = 0, peak = 0;
    for (let i = 0; i < x.length; i++) { const v = x[i]; sum += v * v; const av = v < 0 ? -v : v; if (av > peak) peak = av; }
    const db = 10 * Math.log10(sum / x.length + 1e-12);
    r.level = db;
    if (peak > 0.97) r.clipAt = t;
    const chunkSec = x.length / a.ctx.sampleRate;
    switch (statusRef.current) {
      case "arming":
        r.floor.push(db);
        if (r.floor.length * chunkSec >= 0.45) {
          const sorted = [...r.floor].sort((p, q) => p - q);
          r.thr = Math.min(-28, Math.max(-55, sorted[Math.floor(sorted.length / 2)] + 14));
          setStatus("listening");
        }
        break;
      case "listening":
        r.pre.push(x);
        while (r.pre.length * chunkSec > PREROLL) r.pre.shift();
        r.above = db > r.thr ? r.above + 1 : 0;
        if (r.above >= 2) {
          r.take = [...r.pre];
          r.pre = [];
          r.voiceAt = t;
          r.startAt = t;
          setStatus("recording");
        }
        break;
      case "recording":
        r.take.push(x);
        if (db > r.thr - 4) r.voiceAt = t;
        if (t - r.voiceAt > SILENCE_END || t - r.startAt > MAX_TAKE) finishRef.current();
        break;
    }
  };

  const ensureAudio = async (dev = deviceId) => {
    if (audio.current) return audio.current;
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { deviceId: dev ? { exact: dev } : undefined, echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 },
    });
    const ctx = new AudioContext({ latencyHint: "interactive" });
    await ctx.audioWorklet.addModule("/worklets/recorder.js");
    const src = ctx.createMediaStreamSource(stream);
    const node = new AudioWorkletNode(ctx, "nova-recorder");
    const mute = ctx.createGain();
    mute.gain.value = 0;
    src.connect(node).connect(mute).connect(ctx.destination);
    node.port.onmessage = (e) => onChunk(e.data as Float32Array);
    audio.current = { ctx, stream, src, node };
    setMicLabel(stream.getAudioTracks()[0]?.label || "");
    setDevices((await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === "audioinput"));
    return audio.current;
  };

  const closeAudio = async () => {
    const a = audio.current;
    if (!a) return;
    a.stream.getTracks().forEach((tr) => tr.stop());
    await a.ctx.close();
    audio.current = null;
  };

  const arm = async () => {
    try {
      const a = await ensureAudio();
      if (a.ctx.state === "suspended") await a.ctx.resume();
      try { wake.current ??= await (navigator as Navigator & { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock?.request("screen") ?? null; } catch { /* not supported */ }
      Object.assign(rec.current, { floor: [], pre: [], take: [], above: 0 });
      setResult(null);
      setError("");
      setStatus("arming");
    } catch (e) {
      setError(`ما قدرت افتح المايك: ${(e as Error).message}`);
      setStatus("error");
    }
  };

  const stopListening = () => { rec.current.take = []; setStatus("idle"); };

  const mainButton = () => {
    const s = statusRef.current;
    if (s === "recording") finish();
    else if (s === "arming" || s === "listening") stopListening();
    else if (s !== "checking") arm();
  };

  const go = (i: number) => {
    if (!session) return;
    const n = Math.max(0, Math.min(session.lines.length - 1, i));
    if (statusRef.current !== "checking") setStatus("idle");
    setLine(n);
    setResult(null);
  };

  const changeMic = async (id: string) => {
    setDeviceId(id);
    try { localStorage.setItem("nova.rec.mic", id); } catch { /* private mode */ }
    setStatus("idle");
    await closeAudio();
    await ensureAudio(id);
  };

  const choose = async (file: string) => {
    if (!session) return;
    setSession(await api(`/choose?script=${encodeURIComponent(session.script)}&line=${line}&file=${encodeURIComponent(file)}`, { method: "POST" }));
  };

  const assemble = async () => {
    if (!session) return;
    setBusy(true);
    try {
      const r = await api(`/assemble?script=${encodeURIComponent(session.script)}`, { method: "POST" });
      setAssembled(r.path);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => () => { closeAudio(); wake.current?.release().catch(() => {}); }, []);

  // ---------- screens ----------
  if (!KEY && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    return <Center>افتح الرابط من الـQR اللي بالاستوديو على الكمبيوتر.</Center>;
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-bg px-4 pb-10 pt-8 text-fg" dir="rtl">
        <h1 className="font-display text-3xl">سجّل صوتك</h1>
        <p className="mt-1 text-sm text-muted">اختار السكريبت. كل سطر بيطلعلك لحاله، بتقوله، وأنا بتأكد منه.</p>
        {error && <p className="mt-4 rounded-xl bg-red-500/15 p-3 text-sm text-red-300">{error}</p>}
        <ul className="mt-6 grid gap-3">
          {(scripts || []).map((s) => (
            <li key={s.id}>
              <button type="button" onClick={() => openScript(s.id)} className="w-full rounded-2xl border border-line bg-panel p-4 text-right active:scale-[0.99]">
                <div className="flex items-center justify-between">
                  <span className="font-medium" dir="ltr">{s.id}</span>
                  <span className="num text-sm text-muted">{s.done}/{s.lines} سطر</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-fg/10" dir="ltr">
                  <div className="h-full rounded-full bg-olive" style={{ width: `${(s.done / Math.max(1, s.lines)) * 100}%` }} />
                </div>
              </button>
            </li>
          ))}
          {!scripts && !error && <li className="text-muted"><Loader2 className="inline h-4 w-4 animate-spin" /> عم حمّل…</li>}
        </ul>
        <div className="mt-8 rounded-2xl border border-line/70 bg-panel/60 p-4 text-xs leading-relaxed text-muted">
          <div className="mb-1 font-medium text-fg">قبل ما تبلش</div>
          وصّل الـDJI بالموبايل، وحط الموبايل على وضع الطيران (وخليه موصول بالواي فاي). احكي الجملة واسكت، وأنا بوقف التسجيل لحالي بعد ثانية سكوت.
        </div>
      </div>
    );
  }

  const L = session.lines[line];
  const allDone = session.lines.every((l) => l.chosen);
  const listening = status === "arming" || status === "listening";
  const meter = Math.max(0, Math.min(1, (level + 70) / 64));
  const words: Word[] = result?.words ?? L.text.split(" ").map((w) => ({ text: w, ok: true }));
  const checked = !!result;

  return (
    <div className="flex min-h-[100dvh] flex-col gap-4 bg-bg px-4 pb-6 pt-5 text-fg" dir="rtl">
      {/* header */}
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={() => { stopListening(); setSession(null); api("/scripts").then(setScripts); }} className="grid h-10 w-10 place-items-center rounded-xl bg-panel" aria-label="رجوع">
          <ArrowRight className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <div className="truncate text-sm text-muted" dir="ltr">{session.script}</div>
          <div className="num font-display text-xl">سطر {line + 1} من {session.lines.length}</div>
        </div>
        <label className="flex items-center gap-1.5 text-xs text-muted">
          تلقائي
          <input type="checkbox" checked={auto} onChange={(e) => setAuto(e.target.checked)} className="h-4 w-4 accent-olive" />
        </label>
      </div>

      {/* progress dots */}
      <div className="flex flex-wrap justify-center gap-1.5">
        {session.lines.map((l, i) => (
          <button key={i} type="button" onClick={() => go(i)} aria-label={`سطر ${i + 1}`}
            className={cx("h-2.5 rounded-full transition-all", i === line ? "w-7" : "w-2.5",
              l.chosen ? "bg-olive" : l.takes.length ? "bg-red-400/80" : "bg-fg/20")} />
        ))}
      </div>

      {/* teleprompter */}
      <div className={cx("flex flex-1 flex-col justify-center rounded-3xl border-2 p-5 transition-colors",
        status === "pass" ? "border-olive bg-olive/10" : status === "fail" ? "border-red-400 bg-red-500/10" : status === "recording" ? "border-gold/70 bg-panel" : "border-line bg-panel")}>
        <p className="text-center text-[30px] font-medium leading-[1.75]">
          {words.map((w, i) => (
            <span key={i} className={cx(checked && (w.ok ? "text-olive" : w.state === "unclear" ? "rounded bg-gold/25 px-1 text-gold underline decoration-dotted decoration-2" : "rounded bg-red-500/25 px-1 text-red-300 underline decoration-2"))}>
              {w.text}{" "}
            </span>
          ))}
        </p>
        {result && !result.pass && (
          <p className="mt-4 text-center text-sm text-red-300">{result.reason || "في شي مو مضبوط"}</p>
        )}
        {result && result.words.some((w) => w.state === "unclear") && (
          <p className="mt-1 text-center text-xs text-gold">الأصفر = الكلمة انسمعت بس مو واضحة كفاية</p>
        )}
        {result && (
          <p className="mt-3 text-center text-xs text-muted">سمعت: «{result.heard}»</p>
        )}
      </div>

      {/* status + level */}
      <div className="grid gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className={cx("font-medium", status === "pass" && "text-olive", status === "fail" && "text-red-300", status === "recording" && "text-gold")}>
            {status === "checking" && <Loader2 className="ml-1 inline h-4 w-4 animate-spin" />}
            {status === "error" ? error : STATUS_TEXT[status]}
          </span>
          {clip && <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-xs text-red-300">الصوت عالي، نزّل الغين</span>}
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-fg/10" dir="ltr">
          <div className={cx("h-full rounded-full transition-[width] duration-75", clip ? "bg-red-400" : status === "recording" ? "bg-gold" : "bg-olive")} style={{ width: `${meter * 100}%` }} />
        </div>
      </div>

      {/* controls */}
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => go(line - 1)} disabled={line === 0} className="grid h-14 w-14 place-items-center rounded-2xl bg-panel disabled:opacity-30" aria-label="السطر السابق">
          <ChevronRight className="h-6 w-6" />
        </button>
        <button type="button" onClick={mainButton} disabled={status === "checking"}
          className={cx("relative grid h-24 w-24 place-items-center rounded-full text-white shadow-lift transition active:scale-95 disabled:opacity-60",
            status === "recording" ? "bg-crimson" : listening ? "bg-maroon" : "bg-maroon")}
          aria-label={status === "recording" ? "وقّف" : listening ? "إلغاء" : "سجّل"}>
          {(listening || status === "recording") && <span className="absolute inset-0 animate-ping rounded-full bg-maroon/40" />}
          {status === "recording" ? <Square className="h-8 w-8 fill-white" /> : status === "checking" ? <Loader2 className="h-9 w-9 animate-spin" /> : listening ? <X className="h-9 w-9" /> : status === "fail" ? <RotateCcw className="h-9 w-9" /> : <Mic className="h-10 w-10" />}
        </button>
        <button type="button" onClick={() => go(line + 1)} disabled={line === session.lines.length - 1} className="grid h-14 w-14 place-items-center rounded-2xl bg-panel disabled:opacity-30" aria-label="السطر التالي">
          <ChevronLeft className="h-6 w-6" />
        </button>
      </div>

      {/* takes of this line */}
      {L.takes.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {L.takes.map((t, i) => (
            <div key={t.file} className={cx("flex shrink-0 items-center gap-1.5 rounded-xl border px-2 py-1.5 text-xs", L.chosen === t.file ? "border-olive bg-olive/15" : "border-line bg-panel")}>
              <button type="button" disabled={listening || status === "recording"} onClick={() => new Audio(fileUrl(`recordings/takes/${session.script}/${t.file}`)).play()} className="grid h-7 w-7 place-items-center rounded-lg bg-fg/10" aria-label={`اسمع المحاولة ${i + 1}`}>
                <Play className="h-3.5 w-3.5" />
              </button>
              <span className="num">#{i + 1}</span>
              {t.pass ? <Check className="h-3.5 w-3.5 text-olive" /> : <X className="h-3.5 w-3.5 text-red-300" />}
              {L.chosen !== t.file && <button type="button" onClick={() => choose(t.file)} className="text-muted underline">اعتمدها</button>}
            </div>
          ))}
        </div>
      )}

      {/* finish */}
      {allDone && (
        <div className="rounded-2xl border border-olive/50 bg-olive/10 p-4">
          <div className="font-display text-lg">خلصت كل الأسطر 🎉</div>
          {!assembled ? (
            <button type="button" onClick={assemble} disabled={busy} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-olive py-3 font-medium text-ink disabled:opacity-60">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />} جمّع الصوت
            </button>
          ) : (
            <div className="mt-2 text-xs text-muted">
              <div dir="ltr" className="break-all">{assembled}</div>
              <audio controls src={fileUrl(assembled)} className="mt-2 w-full" />
              <div className="mt-2">انبعت للاستوديو على الكمبيوتر، وبينفتح هونيك لحاله: بدون تبتب، ومنضّف، وجاهز للتعديل.</div>
            </div>
          )}
        </div>
      )}

      {/* mic */}
      <div className="flex items-center gap-2 text-[11px] text-muted">
        <Mic className="h-3.5 w-3.5 shrink-0" />
        {devices.length > 1 ? (
          <select value={deviceId} onChange={(e) => changeMic(e.target.value)} className="min-w-0 flex-1 rounded-lg border border-line bg-panel px-2 py-1">
            <option value="">المايك الافتراضي</option>
            {devices.map((d) => <option key={d.deviceId} value={d.deviceId}>{d.label || d.deviceId.slice(0, 8)}</option>)}
          </select>
        ) : (
          <span className="truncate">{micLabel || "المايك بيتحدد أول ما تسجّل"}</span>
        )}
      </div>
    </div>
  );
}

function Center({ children }: { children: React.ReactNode }) {
  return <div className="grid min-h-screen place-items-center bg-bg p-8 text-center text-fg" dir="rtl">{children}</div>;
}
