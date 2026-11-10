// Synthesised sound for the Treehouse model (no audio files): an A/C hum, murmuring voices and a spoken guard.
// Everything is positional: each source sits in the room and the listener is the camera.
export type Speaker = { id: number; pos: [number, number, number]; plan: [number, number]; vol: number; muffled?: boolean };
export type Listener = { pos: [number, number, number]; fwd: [number, number, number]; plan: [number, number] };

type Voice = {
  src: AudioBufferSourceNode; bp1: BiquadFilterNode; bp2: BiquadFilterNode; env: GainNode;
  low: BiquadFilterNode; zone: GainNode; pan: PannerNode; used: boolean;
};

// places: 0 corridor and lobby, 1 Clubhouse, 2 the glass room (Hideout, Den, Nest), 3 kitchen
const zoneOf = (p: [number, number]) => (p[1] < 197 ? 0 : p[0] < 410 && p[1] < 447 ? 3 : p[1] >= 447 ? 2 : 1);
const between = (a: number, b: number, open: boolean) => {
  const k = [a, b].sort().join("");
  if (k === "01") return open ? 0.12 : 0.03; // corridor and Clubhouse: only through the entrance door
  if (k === "12") return 0.4; // Clubhouse and glass room: past the fin wall and plant wall
  if (k === "13") return 0.5;
  return 0.05;
};

export class TreehouseAudio {
  ctx: AudioContext | null = null;
  on = false;
  private master: GainNode | null = null;
  private voices: Voice[] = [];
  private hums: { pan: PannerNode; gain: GainNode }[] = [];
  private timer = 0;

  private make() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    this.master = ctx.createGain();
    this.master.gain.value = 0.45;
    this.master.connect(comp).connect(ctx.destination);
    // noise buffer shared by every voice
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099046; b1 = 0.963 * b1 + w * 0.2965164; b2 = 0.57 * b2 + w * 1.0526913; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
    const panner = () => {
      const p = ctx.createPanner();
      p.panningModel = "HRTF"; p.distanceModel = "inverse"; p.refDistance = 1.6; p.rolloffFactor = 1.5; p.maxDistance = 60;
      return p;
    };
    // the A/C is only heard close by: full level beside the unit, fading to nothing about 6 m away
    const nearPanner = () => {
      const p = ctx.createPanner();
      p.panningModel = "HRTF"; p.distanceModel = "linear"; p.refDistance = 0.7; p.rolloffFactor = 1; p.maxDistance = 4.5;
      return p;
    };
    // voices: noise through two moving band-pass filters, with a syllable-like envelope
    for (let i = 0; i < 8; i++) {
      const src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true; src.loopStart = Math.random() * 1.5;
      const bp1 = ctx.createBiquadFilter(); bp1.type = "bandpass"; bp1.frequency.value = 600; bp1.Q.value = 2.2;
      const bp2 = ctx.createBiquadFilter(); bp2.type = "bandpass"; bp2.frequency.value = 1700; bp2.Q.value = 2.5;
      const env = ctx.createGain(); env.gain.value = 0;
      const low = ctx.createBiquadFilter(); low.type = "lowpass"; low.frequency.value = 6000;
      const zone = ctx.createGain(); zone.gain.value = 0;
      const pan = panner();
      src.connect(bp1); src.connect(bp2);
      bp1.connect(env); bp2.connect(env);
      env.connect(low).connect(zone).connect(pan).connect(this.master);
      src.start(0, Math.random());
      this.voices.push({ src, bp1, bp2, env, low, zone, pan, used: false });
    }
    // A/C hum: a low drone with a slow wobble; one unit each in the Clubhouse corner, the kitchen and the Hideout
    for (let u = 0; u < 3; u++) {
      const hg = ctx.createGain(); hg.gain.value = 0;
      const hp = nearPanner();
      const o1 = ctx.createOscillator(); o1.type = "sawtooth"; o1.frequency.value = 96 + u * 3;
      const o2 = ctx.createOscillator(); o2.type = "triangle"; o2.frequency.value = 192.7 + u * 5;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520;
      const wob = ctx.createOscillator(); wob.frequency.value = 0.35 + u * 0.07;
      const wg = ctx.createGain(); wg.gain.value = 14;
      wob.connect(wg).connect(lp.frequency);
      const og = ctx.createGain(); og.gain.value = 0.5;
      o1.connect(og); o2.connect(og); og.connect(lp).connect(hg).connect(hp).connect(this.master);
      o1.start(); o2.start(); wob.start();
      this.hums.push({ pan: hp, gain: hg });
    }
    // syllable rhythm: every voice gets a new random mouth shape ~8 times a second
    this.timer = window.setInterval(() => {
      if (!this.on) return;
      const t = ctx.currentTime;
      for (const v of this.voices) {
        if (!v.used) continue;
        const open = Math.random() < 0.28 ? 0.04 : 0.55 + Math.random() * 0.45;
        v.env.gain.setTargetAtTime(open, t, 0.035);
        v.bp1.frequency.setTargetAtTime(380 + Math.random() * 560, t, 0.05);
        v.bp2.frequency.setTargetAtTime(1100 + Math.random() * 1500, t, 0.05);
      }
    }, 125);
  }

  async setOn(on: boolean) {
    this.on = on;
    if (on) {
      this.make();
      try { await this.ctx?.resume(); } catch {}
    } else {
      try { await this.ctx?.suspend(); } catch {}
      if (this.speech) this.speech.gain.value = 0;
    }
  }

  private place(p: PannerNode, pos: [number, number, number]) {
    if (p.positionX) { p.positionX.value = pos[0]; p.positionY.value = pos[1]; p.positionZ.value = pos[2]; }
    else (p as unknown as { setPosition: (x: number, y: number, z: number) => void }).setPosition(pos[0], pos[1], pos[2]);
  }

  // called every frame while the sound is on
  update(l: Listener, speakers: Speaker[], acs: [number, number, number][], entranceOpen: boolean) {
    const ctx = this.ctx;
    if (!ctx || !this.on) return;
    const L = ctx.listener;
    if (L.positionX) {
      L.positionX.value = l.pos[0]; L.positionY.value = l.pos[1]; L.positionZ.value = l.pos[2];
      L.forwardX.value = l.fwd[0]; L.forwardY.value = l.fwd[1]; L.forwardZ.value = l.fwd[2];
      L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0;
    } else {
      (L as unknown as { setPosition: (x: number, y: number, z: number) => void }).setPosition(l.pos[0], l.pos[1], l.pos[2]);
      (L as unknown as { setOrientation: (...a: number[]) => void }).setOrientation(l.fwd[0], l.fwd[1], l.fwd[2], 0, 1, 0);
    }
    const t = ctx.currentTime;
    this.hums.forEach((h, i) => {
      const pos = acs[i];
      if (pos) this.place(h.pan, pos);
      h.gain.gain.setTargetAtTime(pos ? 0.12 : 0, t, 0.3);
    });
    this.voices.forEach((v, i) => {
      const s = speakers[i];
      v.used = !!s;
      if (!s) { v.zone.gain.setTargetAtTime(0, t, 0.15); return; }
      this.place(v.pan, s.pos);
      // walls and doors between the voice and the listener: the corridor is shut off by the frosted glass and the entrance door
      const a = zoneOf(s.plan), b = zoneOf(l.plan);
      const att = a === b ? 1 : between(a, b, entranceOpen);
      const f = att * s.vol * 0.3;
      v.zone.gain.setTargetAtTime(f, t, 0.2);
      v.low.frequency.setTargetAtTime(s.muffled || att < 0.6 ? 800 : 6000, t, 0.2);
    });
  }

  // the guard "talks" in Animal Crossing style: a run of short soft blips, one per letter, while the words show as subtitles
  private speech: GainNode | null = null;
  mumble(text: string, base = 118) {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    if (this.speech) { this.speech.gain.cancelScheduledValues(0); this.speech.gain.value = 0; }
    const out = ctx.createGain();
    out.gain.value = 0.5;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1500;
    out.connect(lp).connect(this.master);
    this.speech = out;
    let t = ctx.currentTime + 0.05;
    for (const ch of text) {
      if (/[.,!?]/.test(ch)) { t += 0.22; continue; }
      if (ch === " ") { t += 0.06; continue; }
      const k = ch.toLowerCase().charCodeAt(0) % 13;
      const f = base * Math.pow(2, k / 12 + (/[aeiou]/i.test(ch) ? 0.25 : 0)) * (1 + (Math.random() - 0.5) * 0.04);
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.linearRampToValueAtTime(f * 1.06, t + 0.07);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(1, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.01, t + 0.085);
      o.connect(g).connect(out);
      o.start(t); o.stop(t + 0.1);
      t += 0.075;
    }
  }

  dispose() {
    window.clearInterval(this.timer);
    void this.ctx?.close();
    this.ctx = null;
  }
}
