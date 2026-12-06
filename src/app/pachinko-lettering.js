import { useId } from "react";

export default function PachinkoLettering({ children }) {
  const goldId = `letter-gold-${useId().replace(/:/g, "")}`;
  const textProps = {
    x: 210,
    y: 80,
    textAnchor: "middle",
    textLength: 370,
    lengthAdjust: "spacingAndGlyphs",
    strokeLinejoin: "round",
    paintOrder: "stroke fill",
  };

  return (
    <svg className="pachinko-lettering" viewBox="0 0 420 110" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8cb" />
          <stop offset=".2" stopColor="#fff092" />
          <stop offset=".43" stopColor="#eaa623" />
          <stop offset=".49" stopColor="#9e4a06" />
          <stop offset=".54" stopColor="#fff1a1" />
          <stop offset=".78" stopColor="#ffc346" />
          <stop offset="1" stopColor="#c16b0f" />
        </linearGradient>
      </defs>
      <text {...textProps} fill="none" stroke="#290008" strokeWidth="18">{children}</text>
      <text {...textProps} fill={`url(#${goldId})`} stroke="#c9001d" strokeWidth="11">{children}</text>
    </svg>
  );
}
