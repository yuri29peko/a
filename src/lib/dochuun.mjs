export const DOCHUUN_DURATION = 0.88;

// Original layered impact / metallic pitch sweep. No recorded machine audio.
export function createDochuunSamples(sampleRate, power = 0) {
  const length = Math.ceil(sampleRate * DOCHUUN_DURATION);
  const dry = new Float32Array(length);
  const output = new Float32Array(length);
  const pitch = 1 + Math.min(Math.max(power, 0), 2) * 0.065;
  let phase = 0;
  let noiseLow = 0;
  let seed = 17391;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    const noise = seed / 2147483648;
    noiseLow += 0.16 * (noise - noiseLow);
    const transient = (noise - noiseLow) * Math.exp(-t * 75) * 0.42;
    const bassPhase = Math.PI * 2 * (43 * t + (180 / 30) * (1 - Math.exp(-30 * t)));
    const impact = Math.tanh(Math.sin(bassPhase) * 1.7) * Math.exp(-t * 20) * 0.58;

    const zapTime = Math.max(0, t - 0.027);
    let frequency;
    if (zapTime < 0.065) frequency = 750 + 3350 * Math.pow(zapTime / 0.065, 0.65);
    else if (zapTime < 0.2) frequency = 4100 * Math.pow(1120 / 4100, (zapTime - 0.065) / 0.135);
    else frequency = 1120 * Math.pow(570 / 1120, Math.min((zapTime - 0.2) / 0.6, 1));
    phase += (Math.PI * 2 * frequency * pitch) / sampleRate;
    const attack = t < 0.027 ? 0 : Math.min(zapTime / 0.004, 1);
    const tail = zapTime < 0.12 ? 1 : Math.exp(-(zapTime - 0.12) * 6.4);
    const modulation = Math.sin(phase * 2.43) * 0.7 * Math.exp(-zapTime * 4.8);
    const metallic = Math.sin(phase + modulation) + Math.sin(phase * 2.01) * 0.27 + Math.sin(phase * 3.003) * 0.1;
    const sweep = metallic * attack * tail * 0.33;

    const ringTime = Math.max(0, t - 0.095);
    const ringAttack = t < 0.095 ? 0 : Math.min(ringTime / 0.008, 1);
    const ring = (
      Math.sin(Math.PI * 2 * 1430 * pitch * ringTime) +
      Math.sin(Math.PI * 2 * 2027 * pitch * ringTime) * 0.6 +
      Math.sin(Math.PI * 2 * 2871 * pitch * ringTime) * 0.25
    ) * ringAttack * Math.exp(-ringTime * 8) * 0.12;
    const air = (noise - noiseLow) * attack * Math.exp(-zapTime * 12) * 0.06;
    dry[i] = impact + transient + sweep + ring + air;
  }

  const firstEcho = Math.round(sampleRate * 0.047);
  const secondEcho = Math.round(sampleRate * 0.103);
  for (let i = 0; i < length; i++) {
    const signal = dry[i] + (i >= firstEcho ? dry[i - firstEcho] * 0.18 : 0) + (i >= secondEcho ? dry[i - secondEcho] * 0.09 : 0);
    const fadeIn = Math.min(i / (sampleRate * 0.0015), 1);
    const fadeOut = Math.min((length - 1 - i) / (sampleRate * 0.035), 1);
    output[i] = Math.tanh(signal * 1.45) * 0.76 * fadeIn * Math.max(fadeOut, 0);
  }
  return output;
}
