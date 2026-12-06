import { questions } from "./questions.mjs";

export const GAME_MS = 100_000;
export const ROUND_FACTORS = [1, 2, 2.4, 3, 3.4, 4];
// Difficulty scoring from upstream is retained with the new probabilistic rush engine.
export const DIFFICULTIES = {1:{label:"初級",points:1000},2:{label:"中級",points:3000},3:{label:"上級",points:6000}};
export const getDifficulty = (question) => DIFFICULTIES[question?.difficulty] || DIFFICULTIES[1];
export const getComboFactor = (combo) => 1 + Math.min(Math.max(combo - 1,0),9) * .2;
export function getAnswerPoints(question,combo,round=0,special=null) {
  return Math.round(getDifficulty(question).points * getComboFactor(combo) * ROUND_FACTORS[round] * (SPECIALS[special]?.multiplier || 1));
}

export const CONTINUE_CHANCES = [0, 0, 0, 0.5, 0.6, 0.75];
export const SPECIALS = {
  silver: { label: "銀", multiplier: 2, chance: 15 },
  gold: { label: "金", multiplier: 5, chance: 8 },
  rainbow: { label: "虹", multiplier: 10, chance: 3 },
};
export const getQuestions = (mode) => mode === "all" ? questions : questions.filter((q) => q.type === mode);
export const entranceChance = (combo) => combo >= 10 ? 1 : combo > 3 ? combo / 10 : 0;
export const pickSpecial = (roll) => roll < .03 ? "rainbow" : roll < .11 ? "gold" : roll < .26 ? "silver" : null;
export const initialState = {
  phase: "idle", mode: "word", seed: 1, deck: [], cursor: 0, question: null,
  index: 0, selected: null, combo: 0, best: 0, total: 0, correct: 0, score: 0,
  lastPoints: 0, lastCorrect: false, remainingMs: GAME_MS, questionMs: 5000, questionLimit: 5000,
  round: 0, roundCount: 0, roundCorrect: 0, roundsWon: 0, special: null,
  event: null, blackout: false, character: 0, history: [], previousPhase: null,
};

// All randomness is seeded and stored: reducers remain deterministic, including in Strict Mode.
function random(s) {
  let x = s.seed | 0;
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
  s.seed = x >>> 0 || 1;
  return (x >>> 0) / 4294967296;
}
function shuffle(items, s) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random(s) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function prepareQuestion(state) {
  if (state.remainingMs <= 0) return { ...state, phase: "finished" };
  const s = { ...state, selected: null, lastPoints: 0, event: null };
  const pool = getQuestions(s.mode);
  if (s.cursor >= s.deck.length) {
    s.deck = shuffle(pool.map((_, i) => i), s);
    s.cursor = 0;
    if (pool[s.deck[0]].id === s.question?.id) [s.deck[0], s.deck[1]] = [s.deck[1], s.deck[0]];
  }
  const original = pool[s.deck[s.cursor++]];
  const order = shuffle([0, 1, 2, 3], s);
  s.question = { ...original, options: order.map((i) => original.options[i]), answer: order.indexOf(original.answer) };
  s.special = pickSpecial(random(s));
  s.character = (s.character + 1 + Math.floor(random(s) * 2)) % 3;
  s.questionMs = s.round ? 3000 : 5000;
  s.questionLimit = s.questionMs;
  s.phase = s.special ? "cutin" : "playing";
  return s;
}
function answerQuestion(state, selected) {
  const s = { ...state };
  const wasFever = s.round > 0;
  const correct = selected === s.question.answer;
  const combo = correct ? s.combo + 1 : 0;
  s.selected = selected;
  s.lastCorrect = correct;
  s.lastPoints = correct ? getAnswerPoints(s.question,combo,s.round,s.special) : 0;
  s.score += s.lastPoints;
  s.total++;
  s.correct += Number(correct);
  s.combo = combo;
  s.best = Math.max(s.best, combo);
  s.blackout = !correct;
  s.event = null;
  s.history = [...s.history, { question: s.question, selected, correct, points: s.lastPoints, special: s.special }];
  if (s.round) {
    s.roundCount++;
    s.roundCorrect += Number(correct);
    if (s.roundCount === 5) {
      const chance = CONTINUE_CHANCES[s.roundCorrect];
      const continued = random(s) < chance;
      s.event = { type: continued ? "continue" : "end", chance, correct: s.roundCorrect };
      s.round = continued ? Math.min(5, s.round + 1) : 0;
      s.roundsWon += Number(continued);
      s.roundCount = 0; s.roundCorrect = 0;
    }
  }
  if (correct && !s.round && (s.special || (!wasFever && random(s) < entranceChance(combo)))) {
    s.round = 1;
    s.roundCount = 0; s.roundCorrect = 0;
    s.event = { type: "enter", chance: s.special ? 1 : entranceChance(combo) };
  }
  s.phase = "result";
  return s;
}
export function gameReducer(state, action) {
  if (action.type === "start") {
    const mode = ["word", "grammar", "all"].includes(action.mode) ? action.mode : state.mode;
    return prepareQuestion({ ...initialState, mode, seed: (action.seed >>> 0) || 1 });
  }
  if (action.type === "home" && state.phase === "finished") return { ...initialState, mode: state.mode };
  if (action.type === "mode" && state.phase === "idle" && ["word", "grammar", "all"].includes(action.mode)) return { ...state, mode: action.mode };
  if (action.type === "pause" && ["playing", "cutin", "result", "transition"].includes(state.phase)) return { ...state, previousPhase: state.phase, phase: "paused" };
  if (action.type === "resume" && state.phase === "paused") return { ...state, phase: state.previousPhase, previousPhase: null };
  if (action.type === "ready" && state.phase === "cutin") return { ...state, phase: "playing" };
  if (action.type === "next" && state.phase === "result") {
    if (state.remainingMs <= 0) return { ...state, phase: "finished" };
    if (state.event) return { ...state, phase: "transition" };
    return prepareQuestion({ ...state, index: state.index + 1 });
  }
  if (action.type === "ready" && state.phase === "transition") return prepareQuestion({ ...state, index: state.index + 1 });
  if (state.phase !== "playing") return state;
  if (action.type === "tick") {
    const delta = Number.isFinite(action.ms) ? Math.max(0, action.ms) : 0;
    const elapsed = Math.min(delta, state.questionMs, state.remainingMs);
    const s = { ...state, remainingMs: Math.max(0, state.remainingMs - elapsed), questionMs: Math.max(0, state.questionMs - elapsed) };
    // A missed question is resolved once even when both clocks reach zero together.
    if (s.questionMs <= 0 || s.remainingMs <= 0) return answerQuestion(s, -1);
    return s;
  }
  if (action.type === "answer" && Number.isInteger(action.selected) && action.selected >= 0 && action.selected < 4) return answerQuestion(state, action.selected);
  return state;
}
