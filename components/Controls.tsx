"use client";

interface ControlsProps {
  text: string;
  setText: (v: string) => void;
  slices: 1 | 2 | 5;
  setSlices: (v: 1 | 2 | 5) => void;
}

export default function Controls({ text, setText, slices, setSlices }: ControlsProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
      }}
    >
      {/* Text input */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type anything..."
        style={{
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: "4px",
          color: "white",
          fontSize: "18px",
          letterSpacing: "0.04em",
          padding: "10px 16px",
          outline: "none",
          textAlign: "center",
          width: "280px",
          fontFamily: "inherit",
        }}
      />

      {/* Slice count selector */}
      <div style={{ display: "flex", gap: "8px" }}>
        {([1, 2, 5] as const).map((n) => (
          <button
            key={n}
            onClick={() => setSlices(n)}
            style={{
              background: slices === n ? "white" : "transparent",
              border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: "4px",
              color: slices === n ? "black" : "white",
              cursor: "pointer",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "8px 18px",
              transition: "all 0.15s ease",
              textTransform: "uppercase",
            }}
          >
            {n} {n === 1 ? "slice" : "slices"}
          </button>
        ))}
      </div>
    </div>
  );
}
