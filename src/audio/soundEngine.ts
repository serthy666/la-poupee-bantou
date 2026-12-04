// Web Audio API Sound Engine inspired by CIAO Energy's tactile 3D soundscape
// Synthesizes a warm Afro-luxury ambient drone, mechanical shelf rotation ticks,
// cinematic penumbra whooshes, and delicate kalimba/crystal chimes — zero external audio dependencies.

class BantouSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private enabled = false;
  private lastTickTime = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private startAmbientDrone() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.droneOscs.length > 0) return;

    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.085;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 460;
    filter.Q.value = 1.4;

    // Gentle LFO breathing on the warm ambient filter (luxury spa / CIAO-inspired atmosphere)
    this.lfo = ctx.createOscillator();
    this.lfo.type = 'sine';
    this.lfo.frequency.value = 0.14;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    this.lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    this.lfo.start();

    // Warm Afro pentatonic chord pad (D2, A2, D3, F#3, A3 — soothing & hypnotic)
    const freqs = [73.42, 110.0, 146.83, 220.0, 293.66];
    const gains = [0.28, 0.22, 0.16, 0.09, 0.05];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx < 2 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 2) * 3.5;

      const oscGain = ctx.createGain();
      oscGain.gain.value = gains[idx];

      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      this.droneOscs.push(osc);
    });

    filter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  public enable() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.enabled = true;
    this.startAmbientDrone();
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.65, now, 0.28);
    this.playChime(1);
  }

  public disable() {
    this.enabled = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
  }

  // Crisp tactile wood/kalimba mechanical tick as each product rotates into center (like CIAO Energy!)
  public playShelfTick() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    if (now - this.lastTickTime < 0.055) return;
    this.lastTickTime = now;

    // Short wooden marimba/click transient
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.045);

    filter.type = 'bandpass';
    filter.frequency.value = 980;
    filter.Q.value = 2.2;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.065);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.075);
  }

  // Cinematic bass whoosh when clicking a product into Spotlight / Penumbra Inspection Mode
  public playSpotlightWhoosh(direction: 'in' | 'out' = 'in') {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const dur = 0.55;

    // 1. Filtered airy whoosh (white noise sweep)
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.Q.value = 1.6;
    if (direction === 'in') {
      bandpass.frequency.setValueAtTime(140, now);
      bandpass.frequency.exponentialRampToValueAtTime(1450, now + dur * 0.45);
      bandpass.frequency.exponentialRampToValueAtTime(220, now + dur);
    } else {
      bandpass.frequency.setValueAtTime(980, now);
      bandpass.frequency.exponentialRampToValueAtTime(180, now + dur);
    }

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.18, now + dur * 0.25);
    nGain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    noise.connect(bandpass);
    bandpass.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + dur + 0.02);

    // 2. Warm cinematic sub-bass pulse
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(direction === 'in' ? 112 : 84, now);
    sub.frequency.exponentialRampToValueAtTime(direction === 'in' ? 46 : 55, now + 0.48);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.28, now + 0.04);
    subGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.52);

    sub.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.55);
  }

  // Luminous kalimba/glass harmonic when switching illuminated composition bands in Penumbra Mode
  public playChime(bandIndex = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    // Warm Afro pentatonic scale (D4, E4, F#4, A4, B4, D5)
    const notes = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
    const freq = notes[bandIndex % notes.length];

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const hGain = ctx.createGain();
    hGain.gain.value = 0.25;

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.6);
    harmonic.stop(now + 0.6);
  }
}

export const soundEngine = new BantouSoundEngine();
