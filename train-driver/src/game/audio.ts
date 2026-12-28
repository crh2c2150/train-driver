export class TrainAudio {
  private context?: AudioContext;
  private master?: GainNode;
  private engineGain?: GainNode;
  private engineOsc?: OscillatorNode;
  private windGain?: GainNode;
  private windFilter?: BiquadFilterNode;
  private muted = false;

  async start(): Promise<void> {
    if (!this.context) this.createGraph();
    if (this.context?.state === "suspended") await this.context.resume();
  }

  private createGraph(): void {
    const AudioContextClass = window.AudioContext;
    this.context = new AudioContextClass();
    const ctx = this.context;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.42;
    this.master.connect(ctx.destination);

    this.engineOsc = ctx.createOscillator();
    this.engineOsc.type = "sawtooth";
    this.engineOsc.frequency.value = 42;
    const engineFilter = ctx.createBiquadFilter();
    engineFilter.type = "lowpass";
    engineFilter.frequency.value = 180;
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0.025;
    this.engineOsc.connect(engineFilter).connect(this.engineGain).connect(this.master);
    this.engineOsc.start();

    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = "bandpass";
    this.windFilter.frequency.value = 500;
    this.windFilter.Q.value = 0.45;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    noise.connect(this.windFilter).connect(this.windGain).connect(this.master);
    noise.start();
  }

  update(speedKmh: number, throttle: number): void {
    if (!this.context) return;
    const now = this.context.currentTime;
    const speed = speedKmh / 3.6;
    this.engineOsc?.frequency.setTargetAtTime(38 + throttle * 4.5 + speed * 0.7, now, 0.12);
    this.engineGain?.gain.setTargetAtTime(0.018 + throttle * 0.005, now, 0.1);
    this.windGain?.gain.setTargetAtTime(Math.min(0.2, speed * 0.0045), now, 0.15);
    this.windFilter?.frequency.setTargetAtTime(280 + speed * 35, now, 0.2);
  }

  horn(): void {
    if (!this.context || !this.master) return;
    const ctx = this.context;
    const hornGain = ctx.createGain();
    hornGain.gain.setValueAtTime(0, ctx.currentTime);
    hornGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.07);
    hornGain.gain.setValueAtTime(0.5, ctx.currentTime + 0.72);
    hornGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.25);
    hornGain.connect(this.master);
    [220, 277.18].forEach((frequency) => {
      const oscillator = ctx.createOscillator();
      oscillator.type = "sawtooth";
      oscillator.frequency.value = frequency;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1050;
      oscillator.connect(filter).connect(hornGain);
      oscillator.start();
      oscillator.stop(ctx.currentTime + 1.3);
    });
  }

  brake(): void {
    if (!this.context || !this.master) return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(1550, this.context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(620, this.context.currentTime + 0.65);
    gain.gain.setValueAtTime(0.06, this.context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.7);
    oscillator.connect(gain).connect(this.master);
    oscillator.start();
    oscillator.stop(this.context.currentTime + 0.75);
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.context.currentTime, 0.05);
    }
    return this.muted;
  }

  dispose(): void {
    void this.context?.close();
    this.context = undefined;
  }
}
