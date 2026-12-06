import { questions } from "./questions.mjs";

export const FEVER_COMBO = 5;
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
  const correct = action.selected === pool[state.index % pool.length].answer;
  const combo = correct ? state.combo + 1 : 0;
  const points = correct ? (100 + Math.min(combo - 1, 9) * 20) * (combo >= FEVER_COMBO ? 2 : 1) : 0;
  return { ...state, selected: action.selected, combo, best: Math.max(state.best, combo), total: state.total + 1, correct: state.correct + Number(correct), score: state.score + points, lastPoints: points };
}
