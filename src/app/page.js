"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import Image from "next/image";
import PachinkoLettering from "./pachinko-lettering";
import { initialState, gameReducer, getQuestions, FEVER_COMBO } from "@/lib/game.mjs";
import { playAnswerSound } from "@/lib/sound";

const letters = ["A", "B", "C", "D"];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const imageFormat = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? "webp" : "png";
const particles = Array.from({ length: 16 }, (_, i) => ({
  x: `${Math.cos((i / 16) * Math.PI * 2) * (120 + (i % 3) * 35)}px`,
  y: `${Math.sin((i / 16) * Math.PI * 2) * (120 + (i % 3) * 35)}px`,
  r: `${i * 47}deg`,
}));

function SoundIcon({ enabled }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z" />{enabled ? <path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" /> : <path d="m16 9 6 6m0-6-6 6" />}</svg>;
}

export default function Home() {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [sound, setSound] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  const pointer = useRef(null);
  const wheel = useRef(0);
  const answerLock = useRef(false);
  const questions = getQuestions(state.mode);
  const question = questions[state.index % questions.length];
  const answered = state.selected !== null;
  const correct = state.selected === question.answer;
  const fever = state.combo >= FEVER_COMBO;

  const next = () => {
    if (!answered) return;
    setShowExplanation(false);
    answerLock.current = false;
    wheel.current = 0;
    dispatch({ type: "next" });
  };

  const answer = (index) => {
    if (answered || answerLock.current) return;
    answerLock.current = true;
    const isCorrect = index === question.answer;
    if (sound) playAnswerSound(isCorrect, isCorrect ? state.combo + 1 : 0);
    dispatch({ type: "answer", selected: index });
  };

  useEffect(() => {
    const handleKey = (event) => {
      if (event.target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
      if (/^[1-4]$/.test(event.key)) answer(Number(event.key) - 1);
      if (["ArrowUp", "ArrowRight", " "].includes(event.key) && answered) {
        if (event.key === " " && event.target instanceof HTMLButtonElement) return;
        event.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const changeMode = (mode) => {
    setShowExplanation(false);
    answerLock.current = false;
    wheel.current = 0;
    dispatch({ type: "mode", mode });
  };

  return (
    <main className={`arcade ${fever ? "is-fever" : ""}`}>
      <section className="machine" aria-label="DOPA! パチンコ型TOEICクイズ">
        <Image className="machine-photo" src={`${basePath}/assets/pachinko-cabinet-v2.${imageFormat}`} alt="" fill sizes="(max-width: 520px) 100vw, 500px" preload />
        <header className="machine-marquee"><h1 className="pachinko-title" aria-label="無双英語"><Image className="title-logo" src={`${basePath}/assets/musou-eigo-logo-v1.${imageFormat}`} alt="" fill sizes="(max-width: 520px) 56vw, 280px" preload /></h1></header>

        <details className="machine-settings">
          <summary aria-label="出題設定">出題</summary>
          <nav className="mode-tabs" aria-label="問題の種類">{[["all", "ミックス"], ["word", "英単語"], ["grammar", "穴埋め"]].map(([mode, label]) => <button key={mode} onClick={(event) => {changeMode(mode); event.currentTarget.closest("details").open = false;}} aria-pressed={state.mode === mode} className={state.mode === mode ? "selected" : ""}>{label}</button>)}</nav>
        </details>

        <section className={`machine-display ${answered ? correct ? "correct-screen" : "wrong-screen" : ""}`}
          onPointerDown={(event) => { pointer.current = { x: event.clientX, y: event.clientY }; }}
          onPointerUp={(event) => { const start = pointer.current; pointer.current = null; if (start && start.y - event.clientY > 45 && start.y - event.clientY > Math.abs(start.x - event.clientX)) next(); }}
          onPointerCancel={() => { pointer.current = null; }}
          onWheel={(event) => { if (!answered) return; wheel.current += event.deltaY; if (wheel.current > 90) next(); }}
          aria-label="問題カード">
          <div className="screen-status"><span>{question.type === "word" ? "英単語" : "短文穴埋め"}</span><span className={fever ? "fever-label" : "question-number"}>{fever ? "確変中" : `${String((state.index % questions.length) + 1).padStart(2, "0")} / ${questions.length}`}</span></div>
          <div className="screen-question" key={`${state.mode}-${state.index}`}>
            <p className="question-prompt">{question.type === "word" ? "この単語の意味は？" : "空欄に入る言葉は？"}</p>
            {question.type === "word" ? <h2 className="word" lang="en">{question.word}</h2> : <h2 className="sentence" lang="en">{question.sentence.split("____").map((part, index) => <span key={index}>{index > 0 && <span className="blank">?</span>}{part}</span>)}</h2>}
          </div>
          <div className={`feedback ${answered ? correct ? "win-feedback" : "lose-feedback" : ""}`} aria-live="polite" aria-atomic="true">
            {answered && <><div className="feedback-title"><strong>{correct ? `${state.combo} 連撃! 正解` : "不正解!"}</strong><span>{correct ? `+${state.lastPoints} pt` : "コンボリセット"}</span></div><button className="explanation-toggle" onClick={() => setShowExplanation(!showExplanation)} aria-expanded={showExplanation}>{showExplanation ? "解説を閉じる" : "解説を見る"}</button>{showExplanation && <p className="explanation">{question.explanation}</p>}</>}
          </div>
          {answered && <div key={`fx-${state.mode}-${state.index}`} className={`answer-effects ${correct ? "success-effects" : "explosion-effects"}`} aria-hidden="true"><div className="shockwave"/><div className="effect-word"><PachinkoLettering>{correct ? (fever ? "確変!!" : `${state.combo} 連撃!!`) : "爆発!!"}</PachinkoLettering></div>{particles.map((particle, index) => <i key={index} style={{"--x":particle.x,"--y":particle.y,"--r":particle.r,"--delay":`${index % 4 * 18}ms`}}/>)}</div>}
        </section>

        <div className="answer-console" aria-label="操作盤の4択">
          {question.options.map((option,index) => {
            const isRight=answered && index === question.answer;
            const isWrong=answered && index === state.selected && !correct;
            return <button key={`${question.id}-${index}`} disabled={answered} onClick={() => answer(index)} className={`physical-choice ${isRight ? "right-answer" : ""} ${isWrong ? "wrong-answer" : ""}`} aria-label={`${letters[index]} ${option}`}><span className="choice-letter">{isRight ? "✓" : isWrong ? "×" : letters[index]}</span><span className="choice-text" lang={question.type === "grammar" ? "en" : "ja"}>{option}</span></button>;
          })}
        </div>
        <button className={`next-button ${answered ? "ready" : ""}`} disabled={!answered} onClick={next} aria-label="スワイプして次の問題 タップでもOK"><small>{answered ? "上スワイプ / タップ" : "下の4択で回答"}</small><strong>{answered ? "次へ" : "待機"}</strong></button>
        <button className={`sound-button ${sound ? "active" : ""}`} onClick={() => setSound(!sound)} aria-label={sound ? "効果音をオフにする" : "効果音をオンにする"} aria-pressed={sound}><SoundIcon enabled={sound}/></button>
        <div className="machine-credit">DOPA! <span>TOEIC学習 · 非公式</span></div>
      </section>
    </main>
  );
}
