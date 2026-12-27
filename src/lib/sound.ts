let ctx: AudioContext | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType, gain = 0.08) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ac.currentTime + start);
  g.gain.setValueAtTime(0.0001, ac.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain, ac.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export function playFlip() {
  const ac = audio();
  if (!ac) return;
  const buffer = ac.createBuffer(1, ac.sampleRate * 0.35, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    const t = i / data.length;
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3) * 0.35 * Math.sin(t * Math.PI);
  }
  const src = ac.createBufferSource();
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 2600;
  const g = ac.createGain();
  g.gain.value = 0.5;
  src.buffer = buffer;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start();
}

export function playCorrect() {
  tone(880, 0, 0.14, "sine");
  tone(1318.5, 0.09, 0.22, "sine");
}

export function playWrong() {
  tone(196, 0, 0.18, "square", 0.05);
  tone(147, 0.12, 0.22, "square", 0.045);
}

export function playStars(n: number) {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  for (let i = 0; i <= n; i++) tone(notes[i] ?? 1046.5, i * 0.12, 0.25, "triangle", 0.07);
}

export function playCelebration() {
  const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
  const times = [0, 0.09, 0.18, 0.27, 0.42, 0.52, 0.64];
  fanfare.forEach((freq, i) => tone(freq, times[i] ?? i * 0.1, 0.34, "triangle", 0.085));
}
