let ctx: AudioContext | null = null;

function context(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, duration: number, gain: number, delay = 0, type: OscillatorType = 'sine') {
  const ac = context();
  if (!ac) return;
  const start = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

export function tick() {
  tone(760, 0.07, 0.028, 0, 'triangle');
}

export function tock() {
  tone(520, 0.1, 0.026, 0, 'triangle');
}

export function endChord() {
  [392, 523.25, 659.25].forEach((f, i) => tone(f, 0.6, 0.018, i * 0.05));
}

export function primeAudio() {
  context();
}
