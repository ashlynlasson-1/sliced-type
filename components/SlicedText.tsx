"use client";

import React from "react";

interface SlicedTextProps {
  text: string;
  slices: 1 | 2 | 5;
}

export default function SlicedText({ text, slices }: SlicedTextProps) {
  const sliceH = slices === 1 ? 0.38 : slices === 2 ? 0.26 : 0.144;
  const gap = slices === 5 ? 0.022 : 0.012;
  const totalH = sliceH * slices + gap * (slices - 1);

  return (
    <div
      style={{
        fontFamily: "'Helvetica Neue', 'Arial Black', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(52px, 16vw, 190px)",
        color: "white",
        whiteSpace: "nowrap",
        lineHeight: 1,
        userSelect: "none",
        letterSpacing: "-0.02em",
      }}
    >
      {/* Full word — always on top */}
      <div>{text}</div>

      {/* Echo stack */}
      <div style={{ position: "relative", height: `${totalH}em`, overflow: "hidden" }}>
        {Array.from({ length: slices }).map((_, i) => {
          const bandTop = i * (sliceH + gap);
          const clipTop = (bandTop / totalH) * 100;
          const clipBottom = ((bandTop + sliceH) / totalH) * 100;
          const opacity = Math.max(1 - i * (slices === 5 ? 0.13 : 0.08), 0.25);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                clipPath: `inset(${clipTop.toFixed(2)}% 0 ${(100 - clipBottom).toFixed(2)}% 0)`,
                opacity,
              }}
            >
              {/* Shifted up 1em so it aligns with the word above */}
              <div style={{ position: "absolute", top: "-1em", left: 0, lineHeight: 1 }}>
                {text}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
