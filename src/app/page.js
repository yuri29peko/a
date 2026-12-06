"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { initialState, gameReducer, getQuestions, FEVER_COMBO } from "@/lib/game.mjs";
import { playAnswerSound } from "@/lib/sound";

const letters = ["A", "B", "C", "D"];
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
    answerLock.current = false;
    wheel.current = 0;
    dispatch({ type: "mode", mode });
  };

  return (
    <main className={`arcade ${fever ? "is-fever" : ""}`}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <header className="topbar">
        <a href="/" className="brand" aria-label="DOPA! ホーム">DOPA<span>!</span><i>ENGLISH ARCADE</i></a>
        <div className="top-actions"><span className="session-tag">TOEIC TRAINING</span><button className={`sound-button ${sound ? "active" : ""}`} onClick={() => setSound(!sound)} aria-label={sound ? "効果音をオフにする" : "効果音をオンにする"} aria-pressed={sound}><SoundIcon enabled={sound} /><span>SOUND {sound ? "ON" : "OFF"}</span></button></div>
      </header>

      <section className="play-area" aria-label="TOEICクイズ">
        <aside className="intro-panel">
          <p className="eyebrow"><span /> LESS SCROLL. MORE SCORE.</p>
          <h1>その正解、<br /><em>ブチ上がれ。</em></h1>
          <p className="intro-copy">1問、タップ。正解、コンボ。<br />スワイプするたび、英語が積み上がる。</p>
          <div className={`combo-machine ${fever ? "charged" : ""}`}>
            <span className="machine-label">COMBO CHARGE</span>
            <div className="charge-cells" aria-label={`確変まで ${Math.min(state.combo, FEVER_COMBO)} / ${FEVER_COMBO}`}>
              {Array.from({ length: FEVER_COMBO }, (_, i) => <span className={state.combo > i ? "lit" : ""} key={i}><b>★</b></span>)}
            </div>
            <div className="machine-bottom"><strong>{fever ? "確変突入中!!" : `${FEVER_COMBO} COMBOで確変`}</strong><span className={fever ? "go-lamp lit" : "go-lamp"}>GO!</span></div>
          </div>
          <div className="desktop-hint"><span>01</span> 選んで答える <span>02</span> 上にスワイプ</div>
        </aside>

        <div className="game-column">
          <div className="scoreboard">
            <div className={`combo-score ${fever ? "hot" : ""}`}><span>COMBO</span><strong key={`combo-${state.combo}-${state.total}`}>{String(state.combo).padStart(2, "0")}<small>連続</small></strong></div>
            <div><span>SCORE</span><strong>{state.score.toLocaleString()}<small>pt</small></strong></div>
            <div><span>BEST COMBO</span><strong>{String(state.best).padStart(2, "0")}<small>連続</small></strong></div>
          </div>
          <div className="mode-tabs" aria-label="問題の種類">
            {[["all", "ミックス"], ["word", "英単語"], ["grammar", "穴埋め"]].map(([mode, label]) => <button key={mode} onClick={() => changeMode(mode)} aria-pressed={state.mode === mode} className={state.mode === mode ? "selected" : ""}>{label}</button>)}
            <span className="question-counter">{String((state.index % questions.length) + 1).padStart(2, "0")} <i>/ {questions.length}</i></span>
          </div>

          <section className={`quiz-cabinet ${answered ? correct ? "correct-cabinet" : "wrong-cabinet" : ""}`}
            onPointerDown={(event) => { pointer.current = { x: event.clientX, y: event.clientY }; }}
            onPointerUp={(event) => { const start = pointer.current; pointer.current = null; if (start && start.y - event.clientY > 55 && start.y - event.clientY > Math.abs(start.x - event.clientX)) next(); }}
            onPointerCancel={() => { pointer.current = null; }}
            onWheel={(event) => { if (!answered) return; wheel.current += event.deltaY; if (wheel.current > 90) next(); }}
            aria-label="問題カード">
            <div className="cabinet-top"><span className="question-category"><span className="category-star">✦</span> {question.type === "word" ? "WORD CHALLENGE" : "FILL THE BLANK"}</span><span className={`mode-light ${fever ? "fever-light" : ""}`}>{fever ? "確変 MODE" : "READY TO HIT"}</span></div>
            <div className="question-content" key={`${state.mode}-${state.index}`}>
              <p className="question-prompt">{question.type === "word" ? "この単語の意味は？" : "空欄に入る言葉は？"}</p>
              {question.type === "word" ? <><h2 className="word" lang="en">{question.word}</h2><p className="word-example" lang="en">{question.sentence}</p></> : <h2 className="sentence" lang="en">{question.sentence.split("____").map((part, index) => <span key={index}>{index > 0 && <span className="blank">?</span>}{part}</span>)}</h2>}
              <div className="answer-grid" aria-label="回答の選択肢">
                {question.options.map((option, index) => {
                  const isRight = answered && index === question.answer;
                  const isWrong = answered && index === state.selected && !correct;
                  return <button key={`${question.id}-${index}`} disabled={answered} onClick={() => answer(index)} className={`answer-button ${isRight ? "right-answer" : ""} ${isWrong ? "wrong-answer" : ""}`} aria-label={`${letters[index]} ${option}`}><span className="answer-letter">{isRight ? "✓" : isWrong ? "×" : letters[index]}</span><span lang={question.type === "grammar" ? "en" : "ja"}>{option}</span></button>;
                })}
              </div>
              <div className={`feedback ${answered ? correct ? "win-feedback" : "lose-feedback" : ""}`} aria-live="polite" aria-atomic="true">
                {answered ? <><div className="feedback-title"><strong>{correct ? (fever ? "大正解!! FEVER!" : "NICE! 正解") : "ドカーン！次で取り返せ。"}</strong><span>{correct ? `+${state.lastPoints} pt` : "COMBO RESET"}</span></div><p>{question.explanation}</p></> : <><span className="ready-spark">✦</span><p>直感を信じて、タップ。</p><span className="keyboard-note">PCは 1–4 キーでも回答</span></>}
              </div>
            </div>
            {answered && <div key={`fx-${state.mode}-${state.index}`} className={`answer-effects ${correct ? "success-effects" : "explosion-effects"}`} aria-hidden="true"><div className="shockwave" /><div className="effect-word">{correct ? (fever ? "確変!!" : `${state.combo} COMBO!`) : "BOOM!"}</div>{particles.map((particle, index) => <i key={index} style={{ "--x": particle.x, "--y": particle.y, "--r": particle.r, "--delay": `${index % 4 * 18}ms` }} />)}</div>}
            <div className="cabinet-bottom"><span>{state.total === 0 ? "LET’S GET STARTED" : `${state.correct} 正解 / ${state.total} 問回答`}</span><span>PLAY. LEARN. REPEAT.</span></div>
          </section>
          <button className={`next-button ${answered ? "ready" : ""}`} disabled={!answered} onClick={next}><span className="swipe-mark" aria-hidden="true">⌃</span><span>{answered ? "スワイプして次の問題" : "答えたら、スワイプで次へ"}</span><small>{answered ? "タップでもOK" : "YOUR PACE. YOUR GAME."}</small></button>
        </div>
      </section>
      <footer className="footer"><span>DOPA! <i>MAKE EVERY ANSWER A HIT.</i></span><span>自主制作のTOEIC学習クイズ · 非公式</span></footer>
    </main>
  );
}
