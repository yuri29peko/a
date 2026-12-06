import test from "node:test";
import assert from "node:assert/strict";
import { gameReducer, initialState, getQuestions, getAnswerPoints, getDifficulty, FEVER_COMBO } from "../src/lib/game.mjs";

function correctAnswer(state) {
  const pool = getQuestions(state.mode);
  return gameReducer(state, { type: "answer", selected: pool[state.index % pool.length].answer });
}

test("answers score once, stay on the question, and advance only on request", () => {
  const result = correctAnswer(initialState);
  assert.equal(result.combo, 1);
  assert.equal(result.score, 1000);
  assert.equal(result.index, 0);
  assert.deepEqual(correctAnswer(result), result);
  assert.deepEqual(gameReducer(initialState, { type: "next" }), initialState);
  const next = gameReducer(result, { type: "next" });
  assert.equal(next.index, 1);
  assert.equal(next.selected, null);
  assert.equal(next.combo, 1);
});

test("five consecutive correct answers enter fever; a mistake resets combo but keeps best and score", () => {
  let state = initialState;
  for (let i = 0; i < FEVER_COMBO; i++) {
    state = correctAnswer(state);
    if (i < FEVER_COMBO - 1) state = gameReducer(state, { type: "next" });
  }
  assert.equal(state.combo, FEVER_COMBO);
  assert.equal(state.lastPoints, 3600);
  state = gameReducer(state, { type: "next" });
  const score = state.score;
  const question = getQuestions(state.mode)[state.index];
  state = gameReducer(state, { type: "answer", selected: (question.answer + 1) % 4 });
  assert.equal(state.combo, 0);
  assert.equal(state.best, FEVER_COMBO);
  assert.equal(state.score, score);
  assert.equal(state.correct, FEVER_COMBO);
  assert.equal(state.total, FEVER_COMBO + 1);
});

test("both categories are playable, mode changes reset combo, and the question bank loops", () => {
  assert.equal(getQuestions("all").length, 28);
  for (const mode of ["word", "grammar"]) {
    const pool = getQuestions(mode);
    assert.equal(pool.length, mode === "word" ? 16 : 12);
    assert.ok(pool.every((question) => question.type === mode && question.options.length === 4));
    let state = gameReducer(correctAnswer(initialState), { type: "mode", mode });
    assert.equal(state.combo, 0);
    assert.equal(state.selected, null);
    for (let i = 0; i <= pool.length; i++) state = gameReducer(correctAnswer(state), { type: "next" });
    assert.equal(state.total, pool.length + 2);
  }
});

test("harder questions award more points at the same combo, including fever", () => {
  const pool = getQuestions("all");
  for (const question of pool) assert.ok([1, 2, 3].includes(question.difficulty));
  for (const combo of [1, 3, 5, 10, 20]) {
    const scores = [1, 2, 3].map(difficulty => getAnswerPoints({ difficulty }, combo));
    assert.ok(scores[0] < scores[1] && scores[1] < scores[2]);
    assert.ok(scores.every(Number.isSafeInteger));
  }
  assert.equal(getDifficulty(pool.find(q => q.word === "remuneration")).points, 6000);
  assert.equal(getAnswerPoints({ difficulty: 3 }, 1), 6000);
  assert.equal(getAnswerPoints({ difficulty: 3 }, 5), 21600);
});

test("the reducer uses each question's difficulty and preserves the total across next and mode changes", () => {
  for (const difficulty of [1, 2, 3]) {
    const index = getQuestions("all").findIndex(q => q.difficulty === difficulty);
    const question = getQuestions("all")[index];
    let state = correctAnswer({ ...initialState, index });
    assert.equal(state.lastPoints, getDifficulty(question).points);
    assert.equal(state.score, state.lastPoints);
    assert.equal(correctAnswer(state), state);
    const score = state.score;
    state = gameReducer(state, { type: "next" });
    assert.equal(state.score, score);
    assert.equal(state.lastPoints, 0);
    state = gameReducer(state, { type: "mode", mode: "word" });
    assert.equal(state.score, score);
  }
});
