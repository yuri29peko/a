import { questions } from "./questions.mjs";

export const FEVER_COMBO = 5;
// App-specific difficulty tiers, not official TOEIC score classifications.
export const DIFFICULTIES = {
  1: { label: "初級", points: 1000 },
  2: { label: "中級", points: 3000 },
  3: { label: "上級", points: 6000 },
};
export const getDifficulty = (question) => DIFFICULTIES[question.difficulty] || DIFFICULTIES[1];
export function getAnswerPoints(question, combo) {
  const base = getDifficulty(question).points;
  return Math.round(base * (1 + Math.min(Math.max(combo - 1, 0), 9) * 0.2)) * (combo >= FEVER_COMBO ? 2 : 1);
}
export const initialState = { mode: "all", index: 0, selected: null, combo: 0, best: 0, total: 0, correct: 0, score: 0, lastPoints: 0 };
export const getQuestions = (mode) => mode === "all" ? questions : questions.filter((question) => question.type === mode);

export function gameReducer(state, action) {
  if (action.type === "mode") {
    if (!["all", "word", "grammar"].includes(action.mode) || action.mode === state.mode) return state;
    return { ...state, mode: action.mode, index: 0, selected: null, combo: 0, lastPoints: 0 };
  }
  if (action.type === "next") {
    if (state.selected === null) return state;
    return { ...state, index: state.index + 1, selected: null, lastPoints: 0 };
  }
  if (action.type !== "answer" || state.selected !== null || !Number.isInteger(action.selected) || action.selected < 0 || action.selected > 3) return state;
  const pool = getQuestions(state.mode);
  const question = pool[state.index % pool.length];
  const correct = action.selected === question.answer;
  const combo = correct ? state.combo + 1 : 0;
  const points = correct ? getAnswerPoints(question, combo) : 0;
  return { ...state, selected: action.selected, combo, best: Math.max(state.best, combo), total: state.total + 1, correct: state.correct + Number(correct), score: state.score + points, lastPoints: points };
}
