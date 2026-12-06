import { useId } from "react";

// Layered vector numerals stay crisp as the total grows, including on Retina screens.
export default function ScoreNumber({ value, className = "" }) {
  const id = `score-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const number = String(value);
  const width = Math.min(500, number.length * 137);
  const text = { x: 300, y: 180, textAnchor: "middle", textLength: width, lengthAdjust: "spacingAndGlyphs", paintOrder: "stroke fill", strokeLinejoin: "round" };
  return <svg className={`score-number ${className}`} viewBox="0 0 600 230" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffdf"/><stop offset=".12" stopColor="#fff9b0"/><stop offset=".3" stopColor="#ffdb35"/><stop offset=".49" stopColor="#a34d00"/><stop offset=".52" stopColor="#fff6b5"/><stop offset=".64" stopColor="#ffc830"/><stop offset=".86" stopColor="#ed8a00"/><stop offset="1" stopColor="#713000"/>
      </linearGradient>
      <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffadb"/><stop offset=".35" stopColor="#c58d22"/><stop offset=".5" stopColor="#fff4a0"/><stop offset="1" stopColor="#713308"/></linearGradient>
    </defs>
    <g className="score-number-face">
      <text {...text} transform="translate(4 9)" fill="#140000" stroke="#140000" strokeWidth="26">{number}</text>
      <text {...text} transform="translate(3 6)" fill="#5e0901" stroke="#8b1002" strokeWidth="22">{number}</text>
      <text {...text} fill="#dc9b23" stroke={`url(#${id}-rim)`} strokeWidth="15">{number}</text>
      <text {...text} fill="#552700" stroke="#632001" strokeWidth="8">{number}</text>
      <text {...text} fill={`url(#${id}-gold)`} stroke="#fff2ac" strokeWidth="2">{number}</text>
    </g>
  </svg>;
}
