// Noise gate / downward expander for the voice studio (runs in AudioWorklet, live and offline).
// Opens fast when the voice crosses the threshold, holds 60 ms, then closes to `range` dB.
class NovaGate extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: "threshold", defaultValue: -50, automationRate: "k-rate" },
      { name: "range", defaultValue: -30, automationRate: "k-rate" },
      { name: "attack", defaultValue: 2, automationRate: "k-rate" },
      { name: "release", defaultValue: 180, automationRate: "k-rate" },
    ];
  }

  constructor() {
    super();
    this.env = 0;
    this.g = 1;
    this.hold = 0;
  }

  process(inputs, outputs, p) {
    const inp = inputs[0];
    const out = outputs[0];
    if (!inp || !inp.length) return true;
    const thr = Math.pow(10, p.threshold[0] / 20);
    const floor = Math.pow(10, p.range[0] / 20);
    const a = Math.exp(-1 / (sampleRate * Math.max(p.attack[0], 0.1) / 1000));
    const r = Math.exp(-1 / (sampleRate * Math.max(p.release[0], 1) / 1000));
    const envR = Math.exp(-1 / (sampleRate * 0.02));
    const holdN = sampleRate * 0.06;
    for (let i = 0; i < inp[0].length; i++) {
      let x = 0;
      for (let c = 0; c < inp.length; c++) x = Math.max(x, Math.abs(inp[c][i]));
      this.env = x > this.env ? x : this.env * envR + x * (1 - envR);
      let target = floor;
      if (this.env > thr) {
        this.hold = holdN;
        target = 1;
      } else if (this.hold > 0) {
        this.hold--;
        target = 1;
      }
      this.g = target > this.g ? target + (this.g - target) * a : target + (this.g - target) * r;
      for (let c = 0; c < out.length; c++) out[c][i] = (inp[c] || inp[0])[i] * this.g;
    }
    return true;
  }
}

registerProcessor("nova-gate", NovaGate);
