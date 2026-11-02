// Voice studio engine: a pro voice-over chain built from Web Audio nodes.
// The same graph runs live (AudioContext, instant changes) and offline (OfflineAudioContext, export),
// so the exported WAV is exactly what Salah heard.

export type Num = { key: string; label: string; min: number; max: number; step: number; unit?: string; def: number };
export type ModuleSpec = { id: string; title: string; en: string; desc: string; on: boolean; params: Num[]; gr?: boolean };
export type Params = Record<string, Record<string, number | boolean>>;

const n = (key: string, label: string, min: number, max: number, step: number, def: number, unit = ""): Num => ({ key, label, min, max, step, def, unit });

export const MODULES: ModuleSpec[] = [
  { id: "input", title: "مستوى الدخول", en: "Input", desc: "قوة الصوت قبل كل الفلاتر. الكومبريسرات بتتأثر فيه.", on: true,
    params: [n("gain", "الغين", -18, 18, 0.5, 0, "dB")] },
  { id: "hpf", title: "قص البيس الواطي", en: "High-pass", desc: "بيشيل الطنين والهزّ تحت صوتك (مكيف، طاولة، ريح).", on: true,
    params: [n("freq", "التردد", 20, 300, 1, 80, "Hz")] },
  { id: "gate", title: "بوابة الضجة", en: "Noise gate", desc: "بتوطّي الغرفة والنفَس بين الجمل. لا تخليها قوية لا تقطع آخر الكلمات.", on: true,
    params: [n("threshold", "العتبة", -80, -20, 1, -50, "dB"), n("range", "قديش توطّي", -60, 0, 1, -14, "dB"),
      n("attack", "سرعة الفتح", 0.5, 20, 0.5, 2, "ms"), n("release", "سرعة السكّر", 30, 600, 10, 180, "ms")] },
  { id: "cut", title: "EQ تنظيف", en: "Corrective EQ", desc: "بيشيل طنين الصدر (200)، الصوت المكتوم (350)، والحدة المزعجة (2.8k).", on: true,
    params: [n("f1", "طنين الصدر", 100, 400, 5, 200, "Hz"), n("g1", "قص", -12, 6, 0.5, -3.5, "dB"),
      n("f2", "مكتوم", 250, 800, 5, 350, "Hz"), n("g2", "قص", -12, 6, 0.5, -2.5, "dB"),
      n("f3", "حدة", 1500, 5000, 50, 2800, "Hz"), n("g3", "قص", -12, 6, 0.5, 0, "dB")] },
  { id: "comp1", title: "كومبريسر أول", en: "Leveler", desc: "بيساوي بين الكلمات العالية والواطية.", on: true, gr: true,
    params: [n("threshold", "العتبة", -50, 0, 1, -24, "dB"), n("ratio", "النسبة", 1, 12, 0.1, 3, ":1"),
      n("attack", "Attack", 0.5, 60, 0.5, 6, "ms"), n("release", "Release", 20, 600, 5, 90, "ms"), n("makeup", "تعويض", -6, 18, 0.5, 4, "dB")] },
  { id: "deess", title: "De-esser", en: "Sibilance", desc: "بيخفف صفير السين والشين بس وقت يصفّروا.", on: true, gr: true,
    params: [n("freq", "من تردد", 3000, 10000, 100, 5500, "Hz"), n("threshold", "العتبة", -60, 0, 1, -32, "dB"), n("ratio", "القوة", 1, 20, 0.5, 5, ":1")] },
  { id: "tone", title: "EQ لون", en: "Tone EQ", desc: "قرب المايك (بيس)، دفا، وضوح، ولمعة.", on: true,
    params: [n("lowF", "قرب المايك", 60, 250, 5, 110, "Hz"), n("lowG", "", -6, 9, 0.5, 2.5, "dB"),
      n("warmF", "دفا", 100, 400, 5, 120, "Hz"), n("warmG", "", -6, 6, 0.5, 1, "dB"),
      n("presF", "وضوح", 1500, 7000, 50, 4500, "Hz"), n("presG", "", -6, 9, 0.5, 3, "dB"),
      n("airF", "لمعة", 6000, 16000, 100, 10000, "Hz"), n("airG", "", -6, 9, 0.5, 3, "dB")] },
  { id: "mb", title: "ملتي باند", en: "Multiband compressor", desc: "بيضبط البيس والنص والحدة كل وحدة لحالها. سر صوت الإذاعة.", on: true, gr: true,
    params: [n("x1", "فاصل البيس", 100, 600, 10, 250, "Hz"), n("x2", "فاصل الحدة", 2000, 8000, 100, 4000, "Hz"),
      n("ratio", "النسبة", 1, 10, 0.1, 3, ":1"),
      n("lowT", "عتبة البيس", -50, 0, 1, -26, "dB"), n("lowG", "مستوى البيس", -12, 12, 0.5, 2, "dB"),
      n("midT", "عتبة النص", -50, 0, 1, -22, "dB"), n("midG", "مستوى النص", -12, 12, 0.5, 2.5, "dB"),
      n("highT", "عتبة الحدة", -50, 0, 1, -30, "dB"), n("highG", "مستوى الحدة", -12, 12, 0.5, 3, "dB")] },
  { id: "exciter", title: "Exciter", en: "Harmonic exciter", desc: "لمعة وحضور بدون حدة. خليه خفيف.", on: true,
    params: [n("freq", "من تردد", 1500, 8000, 100, 3000, "Hz"), n("drive", "الدرايف", 0, 30, 1, 18, "dB"), n("mix", "الكمية", -40, 0, 0.5, -17, "dB")] },
  { id: "sat", title: "Saturation", en: "Tape warmth", desc: "دفا متل أجهزة الشريط القديمة، ممزوج تحت الصوت.", on: true,
    params: [n("drive", "الدرايف", 0, 30, 1, 12, "dB"), n("mix", "الكمية", -40, 0, 0.5, -22, "dB")] },
  { id: "space", title: "مساحة / Reverb", en: "Room & hall", desc: "صدى قاعة مخفي تحت الصوت. للإحساس السينمائي، خليه واطي كتير.", on: false,
    params: [n("size", "حجم القاعة", 0.3, 4, 0.1, 1.6, "s"), n("predelay", "Pre-delay", 0, 120, 1, 25, "ms"),
      n("tone", "نعومة", 2000, 12000, 100, 5500, "Hz"), n("mix", "الكمية", -50, 0, 0.5, -24, "dB")] },
  { id: "echo", title: "Echo", en: "Slap delay", desc: "صدى قصير للمؤثرات (مثلاً كلمة وحدة مهمة).", on: false,
    params: [n("time", "الوقت", 40, 600, 5, 180, "ms"), n("feedback", "التكرار", 0, 0.8, 0.01, 0.25), n("mix", "الكمية", -50, 0, 0.5, -20, "dB")] },
  { id: "limiter", title: "ليميتر", en: "Limiter", desc: "سقف أمان، ما بيخلي الصوت يتشوّه. الملف المصدَّر بيتضبط على -14 LUFS.", on: true, gr: true,
    params: [n("ceiling", "السقف", -12, 0, 0.5, -2, "dB"), n("release", "Release", 10, 300, 5, 60, "ms")] },
  { id: "output", title: "مستوى الخروج", en: "Output", desc: "للسماع بس. التصدير بيوحّد المستوى لحاله.", on: true,
    params: [n("gain", "الغين", -18, 12, 0.5, 0, "dB")] },
];

export function defaults(): Params {
  const p: Params = {};
  for (const m of MODULES) {
    p[m.id] = { on: m.on };
    for (const x of m.params) p[m.id][x.key] = x.def;
  }
  return p;
}

const merge = (patch: Record<string, Record<string, number | boolean>>): Params => {
  const p = defaults();
  for (const id of Object.keys(patch)) p[id] = { ...p[id], ...patch[id] };
  return p;
};

/** Built-in starting points. "Pro" mirrors tools/studio_voice.py --preset pro (the one Salah liked, 2/11). */
export const BUILTIN: { name: string; note: string; params: Params }[] = [
  { name: "Pro (اللي عجبك)", note: "أقرب شي لـfinal-pro.wav. نضّف ضجة الغرفة 85% أول", params: defaults() },
  { name: "طبيعي نضيف", note: "أقل معالجة، صوتك متل ما هو", params: merge({
    gate: { range: -10 }, cut: { g1: -2.5, g2: -1.5 }, comp1: { threshold: -22, ratio: 2.5, makeup: 3 }, deess: { threshold: -30, ratio: 3 },
    tone: { lowG: 1, warmG: 1, presG: 1.5, airG: 1.5 }, mb: { on: false }, exciter: { on: false }, sat: { mix: -28 } }) },
  { name: "إذاعي حماسي", note: "قدّام وحاد وضغط أقوى", params: merge({
    comp1: { threshold: -28, ratio: 5, attack: 2, release: 60, makeup: 6 }, tone: { lowG: 1.5, presG: 4, airG: 4 },
    mb: { ratio: 4, highG: 4 }, exciter: { mix: -14 }, sat: { mix: -18 } }) },
  { name: "وثائقي ناعم", note: "دافي وسلس مع مساحة خفيفة", params: merge({
    cut: { g1: -1.5, g2: -3, g3: -2 }, comp1: { threshold: -27, ratio: 2.5, attack: 15, release: 160 },
    deess: { threshold: -36, ratio: 6 }, tone: { lowG: 3.5, warmG: 1.5, presF: 3200, presG: 1.5, airF: 12000, airG: 1.5 },
    exciter: { mix: -26 }, sat: { mix: -16 }, space: { on: true, mix: -24 } }) },
  { name: "بدون فلاتر", note: "الصوت الخام للمقارنة", params: merge(Object.fromEntries(MODULES.filter((m) => !["input", "output"].includes(m.id)).map((m) => [m.id, { on: false }]))) },
];

// ---------- helpers ----------
const lin = (db: number) => Math.pow(10, db / 20);

/** Chromium adds automatic make-up gain to every DynamicsCompressorNode; undo it so levels stay predictable. */
const autoMakeupDb = (threshold: number, ratio: number) => -0.6 * (threshold + (0 - threshold) / ratio);

function satCurve(driveDb: number) {
  const k = lin(driveDb);
  const c = new Float32Array(2048);
  for (let i = 0; i < c.length; i++) {
    const x = (i / (c.length - 1)) * 2 - 1;
    c[i] = Math.tanh(k * x) / Math.tanh(k);
  }
  return c;
}

function hallIR(ctx: BaseAudioContext, seconds: number) {
  const len = Math.max(1, Math.round(ctx.sampleRate * seconds));
  const b = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = b.getChannelData(0);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  for (let i = 0; i < len; i++) d[i] = rnd() * Math.pow(1 - i / len, 3.2);
  return b;
}

type Ctx = BaseAudioContext;

function lr4(ctx: Ctx, type: BiquadFilterType, freq: number) {
  const a = ctx.createBiquadFilter();
  const b = ctx.createBiquadFilter();
  // Web Audio low/high-pass Q is in dB: Butterworth (0.707) = -3.01 dB. A linear 0.707 here resonates and bumps the crossovers.
  for (const f of [a, b]) { f.type = type; f.Q.value = 20 * Math.log10(Math.SQRT1_2); f.frequency.value = freq; }
  a.connect(b);
  return { in: a as AudioNode, out: b as AudioNode, set: (f: number) => { a.frequency.value = f; b.frequency.value = f; } };
}

/** A switchable slot: input → (processing) → wet, input → dry; on/off crossfades. Parallel slots keep dry at 1. */
function slot(ctx: Ctx, parallel = false) {
  const input = ctx.createGain();
  const output = ctx.createGain();
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  input.connect(dry).connect(output);
  wet.connect(output);
  return {
    input, output, wet,
    set(on: boolean, live: boolean) {
      const t = ctx.currentTime;
      const put = (g: AudioParam, v: number) => (live ? g.setTargetAtTime(v, t, 0.015) : (g.value = v));
      put(wet.gain, on ? 1 : 0);
      put(dry.gain, parallel ? 1 : on ? 0 : 1);
    },
  };
}

export type Engine = {
  input: AudioNode;
  output: AudioNode;
  update: (p: Params) => void;
  reductions: () => Record<string, number>;
  eqNodes: BiquadFilterNode[];
};

export function buildEngine(ctx: Ctx, initial: Params, live: boolean, hasGate: boolean): Engine {
  const set = (param: AudioParam, v: number) => (live ? param.setTargetAtTime(v, ctx.currentTime, 0.02) : (param.value = v));
  const comp = () => ctx.createDynamicsCompressor();

  // input / output
  const inGain = ctx.createGain();
  inGain.channelCount = 1;
  inGain.channelCountMode = "explicit";
  inGain.channelInterpretation = "speakers";
  const outGain = ctx.createGain();

  // hpf (24 dB/oct)
  const sHpf = slot(ctx);
  const hpf = lr4(ctx, "highpass", 80);
  sHpf.input.connect(hpf.in); hpf.out.connect(sHpf.wet);

  // gate
  const sGate = slot(ctx);
  const gate = hasGate ? new AudioWorkletNode(ctx, "nova-gate", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] }) : null;
  if (gate) { sGate.input.connect(gate).connect(sGate.wet); } else sGate.input.connect(sGate.wet);

  // corrective EQ
  const sCut = slot(ctx);
  const cut = [0, 1, 2].map(() => { const f = ctx.createBiquadFilter(); f.type = "peaking"; return f; });
  sCut.input.connect(cut[0]).connect(cut[1]).connect(cut[2]).connect(sCut.wet);

  // leveler
  const sC1 = slot(ctx);
  const c1 = comp();
  const c1Make = ctx.createGain();
  sC1.input.connect(c1).connect(c1Make).connect(sC1.wet);

  // de-esser: split-band, compress only the top
  const sDe = slot(ctx);
  const deLow = lr4(ctx, "lowpass", 5500);
  const deHigh = lr4(ctx, "highpass", 5500);
  const deComp = comp();
  const deMake = ctx.createGain();
  // the compressor has a fixed 6 ms look-ahead; delay the untouched band too or the two bands comb-filter
  const deAlign = ctx.createDelay(0.05);
  deAlign.delayTime.value = 0.006;
  sDe.input.connect(deLow.in); deLow.out.connect(deAlign).connect(sDe.wet);
  sDe.input.connect(deHigh.in); deHigh.out.connect(deComp).connect(deMake).connect(sDe.wet);

  // tone EQ
  const sTone = slot(ctx);
  const tone = (["lowshelf", "peaking", "peaking", "highshelf"] as BiquadFilterType[]).map((t) => { const f = ctx.createBiquadFilter(); f.type = t; return f; });
  tone[1].Q.value = 0.9; tone[2].Q.value = 1.0;
  sTone.input.connect(tone[0]).connect(tone[1]).connect(tone[2]).connect(tone[3]).connect(sTone.wet);

  // multiband
  const sMb = slot(ctx);
  const mbL1 = lr4(ctx, "lowpass", 250), mbH1 = lr4(ctx, "highpass", 250);
  const mbL2 = lr4(ctx, "lowpass", 4000), mbH2 = lr4(ctx, "highpass", 4000);
  const bands = [comp(), comp(), comp()];
  const bandGain = [ctx.createGain(), ctx.createGain(), ctx.createGain()];
  sMb.input.connect(mbL1.in); mbL1.out.connect(bands[0]).connect(bandGain[0]).connect(sMb.wet);
  sMb.input.connect(mbH1.in); mbH1.out.connect(mbL2.in); mbH1.out.connect(mbH2.in);
  mbL2.out.connect(bands[1]).connect(bandGain[1]).connect(sMb.wet);
  mbH2.out.connect(bands[2]).connect(bandGain[2]).connect(sMb.wet);

  // exciter (parallel)
  const sEx = slot(ctx, true);
  const exHp = lr4(ctx, "highpass", 3000);
  const exShape = ctx.createWaveShaper(); exShape.oversample = "4x";
  const exPost = ctx.createBiquadFilter(); exPost.type = "highpass";
  const exMix = ctx.createGain();
  sEx.input.connect(exHp.in); exHp.out.connect(exShape).connect(exPost).connect(exMix).connect(sEx.wet);

  // saturation (parallel)
  const sSat = slot(ctx, true);
  const satShape = ctx.createWaveShaper(); satShape.oversample = "4x";
  const satMix = ctx.createGain();
  sSat.input.connect(satShape).connect(satMix).connect(sSat.wet);

  // space (parallel)
  const sSp = slot(ctx, true);
  const spPre = ctx.createDelay(0.5);
  const spConv = ctx.createConvolver();
  const spHp = ctx.createBiquadFilter(); spHp.type = "highpass"; spHp.frequency.value = 300;
  const spLp = ctx.createBiquadFilter(); spLp.type = "lowpass";
  const spMix = ctx.createGain();
  sSp.input.connect(spPre).connect(spConv).connect(spHp).connect(spLp).connect(spMix).connect(sSp.wet);

  // echo (parallel)
  const sEc = slot(ctx, true);
  const ecDelay = ctx.createDelay(1);
  const ecFb = ctx.createGain();
  const ecLp = ctx.createBiquadFilter(); ecLp.type = "lowpass"; ecLp.frequency.value = 4000;
  const ecMix = ctx.createGain();
  sEc.input.connect(ecDelay).connect(ecLp).connect(ecMix).connect(sEc.wet);
  ecLp.connect(ecFb).connect(ecDelay);

  // limiter
  const sLim = slot(ctx);
  const lim = comp();
  const limMake = ctx.createGain();
  sLim.input.connect(lim).connect(limMake).connect(sLim.wet);

  // chain
  inGain.connect(sHpf.input);
  const chain = [sHpf, sGate, sCut, sC1, sDe, sTone, sMb, sEx, sSat, sSp, sEc, sLim];
  for (let i = 0; i < chain.length - 1; i++) chain[i].output.connect(chain[i + 1].input);
  sLim.output.connect(outGain);

  let lastSat = NaN, lastEx = NaN, lastSize = NaN;
  const update = (p: Params) => {
    const v = (id: string, k: string) => p[id][k] as number;
    const on = (id: string) => Boolean(p[id].on);
    set(inGain.gain, lin(v("input", "gain")));
    set(outGain.gain, lin(v("output", "gain")));

    sHpf.set(on("hpf"), live); hpf.set(v("hpf", "freq"));
    sGate.set(on("gate") && !!gate, live);
    if (gate) {
      for (const k of ["threshold", "range", "attack", "release"]) set(gate.parameters.get(k)!, v("gate", k));
    }
    sCut.set(on("cut"), live);
    cut.forEach((f, i) => { set(f.frequency, v("cut", `f${i + 1}`)); set(f.gain, v("cut", `g${i + 1}`)); f.Q.value = [1.1, 1.3, 1.5][i]; });

    sC1.set(on("comp1"), live);
    c1.threshold.value = v("comp1", "threshold"); c1.ratio.value = v("comp1", "ratio"); c1.knee.value = 4;
    c1.attack.value = v("comp1", "attack") / 1000; c1.release.value = v("comp1", "release") / 1000;
    set(c1Make.gain, lin(v("comp1", "makeup") - autoMakeupDb(v("comp1", "threshold"), v("comp1", "ratio"))));

    sDe.set(on("deess"), live);
    deLow.set(v("deess", "freq")); deHigh.set(v("deess", "freq"));
    deComp.threshold.value = v("deess", "threshold"); deComp.ratio.value = v("deess", "ratio"); deComp.knee.value = 3;
    deComp.attack.value = 0.001; deComp.release.value = 0.05;
    set(deMake.gain, lin(-autoMakeupDb(v("deess", "threshold"), v("deess", "ratio"))));

    sTone.set(on("tone"), live);
    const tk = [["lowF", "lowG"], ["warmF", "warmG"], ["presF", "presG"], ["airF", "airG"]];
    tone.forEach((f, i) => { set(f.frequency, v("tone", tk[i][0])); set(f.gain, v("tone", tk[i][1])); });

    sMb.set(on("mb"), live);
    mbL1.set(v("mb", "x1")); mbH1.set(v("mb", "x1")); mbL2.set(v("mb", "x2")); mbH2.set(v("mb", "x2"));
    (["low", "mid", "high"] as const).forEach((b, i) => {
      const c = bands[i];
      c.threshold.value = v("mb", `${b}T`); c.ratio.value = v("mb", "ratio"); c.knee.value = 4;
      c.attack.value = [0.012, 0.005, 0.002][i]; c.release.value = [0.14, 0.08, 0.05][i];
      set(bandGain[i].gain, lin(v("mb", `${b}G`) - autoMakeupDb(v("mb", `${b}T`), v("mb", "ratio"))));
    });

    sEx.set(on("exciter"), live);
    exHp.set(v("exciter", "freq")); exPost.frequency.value = v("exciter", "freq");
    if (v("exciter", "drive") !== lastEx) { lastEx = v("exciter", "drive"); exShape.curve = satCurve(lastEx); }
    set(exMix.gain, lin(v("exciter", "mix")));

    sSat.set(on("sat"), live);
    if (v("sat", "drive") !== lastSat) { lastSat = v("sat", "drive"); satShape.curve = satCurve(lastSat); }
    set(satMix.gain, lin(v("sat", "mix")));

    sSp.set(on("space"), live);
    if (v("space", "size") !== lastSize) { lastSize = v("space", "size"); spConv.buffer = hallIR(ctx, lastSize); }
    set(spPre.delayTime, v("space", "predelay") / 1000);
    set(spLp.frequency, v("space", "tone"));
    set(spMix.gain, lin(v("space", "mix")));

    sEc.set(on("echo"), live);
    set(ecDelay.delayTime, v("echo", "time") / 1000);
    set(ecFb.gain, v("echo", "feedback"));
    set(ecMix.gain, lin(v("echo", "mix")));

    sLim.set(on("limiter"), live);
    lim.threshold.value = v("limiter", "ceiling"); lim.ratio.value = 20; lim.knee.value = 0;
    lim.attack.value = 0.001; lim.release.value = v("limiter", "release") / 1000;
    set(limMake.gain, lin(-autoMakeupDb(v("limiter", "ceiling"), 20)));
  };
  update(initial);

  return {
    input: inGain,
    output: outGain,
    update,
    reductions: () => ({ comp1: c1.reduction, deess: deComp.reduction, mb: Math.min(...bands.map((b) => b.reduction)), limiter: lim.reduction }),
    eqNodes: [...cut, ...tone],
  };
}

export async function loadGate(ctx: BaseAudioContext) {
  try {
    await ctx.audioWorklet.addModule("/worklets/gate.js");
    return true;
  } catch {
    return false;
  }
}

/** Render the chain offline at 48 kHz mono and return a 32-bit float WAV (the server makes the 24-bit -14 LUFS master). */
export async function renderWav(buffer: AudioBuffer, p: Params): Promise<Blob> {
  const sr = 48000;
  const tail = p.space.on || p.echo.on ? 2 : 0.3;
  const ctx = new OfflineAudioContext(1, Math.ceil((buffer.duration + tail) * sr), sr);
  const gate = await loadGate(ctx);
  const eng = buildEngine(ctx, p, false, gate);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(eng.input);
  eng.output.connect(ctx.destination);
  src.start();
  const out = await ctx.startRendering();
  return encodeWav(out.getChannelData(0), sr);
}

function encodeWav(data: Float32Array, sr: number) {
  const buf = new ArrayBuffer(44 + data.length * 4);
  const dv = new DataView(buf);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  str(0, "RIFF"); dv.setUint32(4, 36 + data.length * 4, true); str(8, "WAVE");
  str(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 3, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sr, true); dv.setUint32(28, sr * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 32, true);
  str(36, "data"); dv.setUint32(40, data.length * 4, true);
  new Float32Array(buf, 44).set(data);
  return new Blob([buf], { type: "audio/wav" });
}
