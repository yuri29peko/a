export const DOCHUUN_DURATION = 0.88;

function lowpass(sampleRate, frequency, q) {
  const omega = Math.PI * 2 * frequency / sampleRate;
  const cosine = Math.cos(omega);
  const alpha = Math.sin(omega) / (2 * q);
  const norm = 1 / (1 + alpha);
  const b0 = (1 - cosine) * 0.5 * norm;
  const b1 = (1 - cosine) * norm;
  const a1 = -2 * cosine * norm;
  const a2 = (1 - alpha) * norm;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return (input) => {
    const output = b0 * input + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2;
    x2 = x1; x1 = input; y2 = y1; y1 = output;
    return output;
  };
}

// Band-limited sawtooth: keep the metallic edge without folding sharp harmonics.
function saw(phase, step) {
  let correction = 0;
  if (phase < step) {
    const x = phase / step;
    correction = x + x - x * x - 1;
  } else if (phase > 1 - step) {
    const x = (phase - 1) / step;
    correction = x * x + x + x + 1;
  }
  return 2 * phase - 1 - correction;
}

// Original pachinko-style alert: immediate pitch strike, rising unison, tube grit.
export function createDochuunSamples(sampleRate, power = 0) {
  const length = Math.ceil(sampleRate * DOCHUUN_DURATION);
  const dry = new Float32Array(length);
  const output = new Float32Array(length);
  const level = Math.min(Math.max(power, 0), 2);
  const pitch = Math.pow(2, level * 0.8 / 12);
  const phases = [0, .13, .28, .39, .51, .64, .77, .9];
  const detunes = [-.17, -.12, -.07, -.025, .025, .07, .12, .17]
    .map((semitones) => Math.pow(2, semitones / 12));
  const toneA = lowpass(sampleRate, 2850 + level * 180, 1.15);
  const toneB = lowpass(sampleRate, 4200 + level * 150, .8);
  const cabinet = lowpass(sampleRate, 6000, .7);
  const highpassDecay = Math.exp(-Math.PI * 2 * 190 / sampleRate);
  let previousInput = 0, previousOutput = 0;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const strike = 46 * Math.exp(-t / .008);
    const rise = 23 * (1 - Math.exp(-t / .055));
    const vibrato = Math.sin(Math.PI * 2 * 31 * t) * .11 * Math.min(t / .1, 1);
    const frequency = 349.23 * pitch * Math.pow(2, (strike + rise + vibrato) / 12);
    let unison = 0;
    for (let voice = 0; voice < phases.length; voice++) {
      const step = Math.min(frequency * detunes[voice] / sampleRate, .4);
      phases[voice] = (phases[voice] + step) % 1;
      unison += saw(phases[voice], step);
    }
    const filtered = toneB(toneA(unison / phases.length));
    const driven = Math.tanh(filtered * (5.2 + level * .35));
    const highpassed = highpassDecay * (previousOutput + driven - previousInput);
    previousInput = driven;
    previousOutput = highpassed;
    const attack = Math.min(t / .0008, 1);
    const body = .62 + .38 * Math.exp(-t / .055);
    const release = t <= .19 ? 1 : Math.exp(-(t - .19) * 10.8);
    dry[i] = cabinet(highpassed) * attack * body * release * .78;
  }

  const reflectionA = Math.round(sampleRate * .023);
  const reflectionB = Math.round(sampleRate * .061);
  for (let i = 0; i < length; i++) {
    const signal = dry[i] + (i >= reflectionA ? dry[i - reflectionA] * .22 : 0)
      + (i >= reflectionB ? dry[i - reflectionB] * .1 : 0);
    const fade = Math.max(0, Math.min((length - 1 - i) / (sampleRate * .035), 1));
    output[i] = Math.tanh(signal * 1.55) * .76 * fade;
  }
  return output;
}
