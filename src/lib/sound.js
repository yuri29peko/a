let audioContext;

export function playAnswerSound(correct, combo) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioContext ||= new AudioContext();
    const context = audioContext;
    void context.resume().catch(() => {});
    const start = context.currentTime;
    const volume = context.createGain();
    volume.gain.value = 0.085;
    volume.connect(context.destination);
    if (correct) {
      const chirp = context.createOscillator();
      const envelope = context.createGain();
      chirp.type = "sawtooth";
      chirp.frequency.setValueAtTime(440 + Math.min(combo, 10) * 40, start);
      chirp.frequency.exponentialRampToValueAtTime(combo >= 5 ? 2400 : 1600, start + 0.23);
      chirp.frequency.exponentialRampToValueAtTime(800, start + 0.6);
      envelope.gain.setValueAtTime(0.01, start);
      envelope.gain.linearRampToValueAtTime(0.35, start + 0.025);
      envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.65);
      chirp.connect(envelope).connect(volume);
      chirp.start(start);
      chirp.stop(start + 0.7);
      [659.25, 830.61, 987.77, 1318.51].forEach((frequency, i) => {
        const tone = context.createOscillator();
        const gain = context.createGain();
        tone.type = "sine";
        tone.frequency.value = frequency;
        gain.gain.setValueAtTime(0, start);
        gain.gain.setValueAtTime(0.48, start + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, start + i * 0.07 + 0.35);
        tone.connect(gain).connect(volume);
        tone.start(start + i * 0.07);
        tone.stop(start + i * 0.07 + 0.4);
      });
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
    setTimeout(() => volume.disconnect(), 1000);
  } catch {
    // Audio support never blocks answering or advancing the quiz.
  }
}
