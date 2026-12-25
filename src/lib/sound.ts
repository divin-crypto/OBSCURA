let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let on = false;

function build() {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 520;
  filter.connect(master);
  master.connect(ctx.destination);
  [55, 82.4, 110.3, 164.9, 220.2].forEach((f, i) => {
    const o = ctx!.createOscillator();
    o.type = i % 2 ? "sine" : "triangle";
    o.frequency.value = f;
    o.detune.value = (i - 2) * 6;
    const g = ctx!.createGain();
    g.gain.value = 0.16 / (i + 1);
    const lfo = ctx!.createOscillator();
    lfo.frequency.value = 0.04 + i * 0.03;
    const lg = ctx!.createGain();
    lg.gain.value = 0.06 / (i + 1);
    lfo.connect(lg).connect(g.gain);
    o.connect(g).connect(filter);
    o.start();
    lfo.start();
  });
}

/** Ambient drone — always off by default, never required */
export function toggleSound() {
  if (!ctx) build();
  on = !on;
  ctx!.resume();
  master!.gain.setTargetAtTime(on ? 0.6 : 0, ctx!.currentTime, 0.7);
  return on;
}
