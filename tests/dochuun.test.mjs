import test from "node:test";
import assert from "node:assert/strict";
import { createDochuunSamples, DOCHUUN_DURATION } from "../src/lib/dochuun.mjs";

function rms(samples, start, end) {
  let sum = 0;
  for (let i = start; i < end; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / (end - start));
}

test("correct sound has a strong attack, finite unclipped samples, and a quiet ending at common device sample rates", () => {
  for (const sampleRate of [44100, 48000]) {
    const samples = createDochuunSamples(sampleRate);
    assert.equal(samples.length, Math.ceil(sampleRate * DOCHUUN_DURATION));
    let peak = 0;
    for (const sample of samples) {
      assert.ok(Number.isFinite(sample));
      peak = Math.max(peak, Math.abs(sample));
    }
    assert.ok(peak > 0.4 && peak < 0.8);
    assert.equal(Math.abs(samples[0]), 0);
    assert.equal(Math.abs(samples.at(-1)), 0);
    const attack = rms(samples, 0, Math.round(sampleRate * 0.18));
    const tail = rms(samples, samples.length - Math.round(sampleRate * 0.1), samples.length);
    assert.ok(tail < attack * 0.08);
  }
});

test("fever sound changes timbre without extending the feedback duration", () => {
  const normal = createDochuunSamples(48000, 0);
  const fever = createDochuunSamples(48000, 2);
  assert.equal(fever.length, normal.length);
  assert.notDeepEqual(fever, normal);
});
