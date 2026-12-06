import { createDochuunSamples } from "./dochuun.mjs";

let audioContext;
const correctBuffers = new Map();

export function playAnswerSound(correct, combo) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioContext ||= new AudioContext();
    const context = audioContext;
    void context.resume().catch(() => {});
    const start = context.currentTime;
    const volume = context.createGain();
    volume.gain.value = correct ? 0.7 : 0.085;
    volume.connect(context.destination);
    if (correct) {
      const power = combo >= 5 ? 2 : combo >= 3 ? 1 : 0;
      const key = `${context.sampleRate}-${power}`;
      let buffer = correctBuffers.get(key);
      if (!buffer) {
        const samples = createDochuunSamples(context.sampleRate, power);
        buffer = context.createBuffer(1, samples.length, context.sampleRate);
        buffer.copyToChannel(samples, 0);
        correctBuffers.set(key, buffer);
      }
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(volume);
      source.start(context.currentTime);
    } else {
      const buffer = context.createBuffer(1, context.sampleRate * 0.5, context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length);
      const noise = context.createBufferSource();
      noise.buffer = buffer;
      const lowpass = context.createBiquadFilter();
      lowpass.type = "lowpass";
      lowpass.frequency.setValueAtTime(1800, start);
      lowpass.frequency.exponentialRampToValueAtTime(80, start + 0.45);
      noise.connect(lowpass).connect(volume);
      noise.start(start);
      const bass = context.createOscillator();
      const gain = context.createGain();
      bass.frequency.setValueAtTime(150, start);
      bass.frequency.exponentialRampToValueAtTime(35, start + 0.45);
      gain.gain.setValueAtTime(0.8, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      bass.connect(gain).connect(volume);
      bass.start(start);
      bass.stop(start + 0.5);
    }
    setTimeout(() => volume.disconnect(), 1300);
  } catch {
    // Audio support never blocks answering or advancing the quiz.
  }
}
