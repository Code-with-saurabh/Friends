/** Hand-drawn SVG decorations — all original paths, no external assets. */

export function Scribble({ variant = "underline", color }) {
  const stroke = color || undefined;
  if (variant === "underline") {
    return (
      <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M6 15 C 60 6, 120 22, 170 12 S 270 8, 294 16"
          style={stroke ? { stroke } : undefined}
        />
      </svg>
    );
  }
  if (variant === "circle") {
    return (
      <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M150 12 C 60 8, 14 44, 26 74 C 40 106, 150 116, 226 104 C 288 94, 296 56, 252 32 C 214 12, 132 8, 88 26"
          style={stroke ? { stroke } : undefined}
        />
      </svg>
    );
  }
  return null;
}

export function ArrowDoodle({ className = "", flip = false }) {
  return (
    <svg
      className={`doodle-arrow ${className}`}
      viewBox="0 0 120 80"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M8 12 C 40 8, 78 20, 96 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M96 54 L 78 48 M96 54 L 92 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarDoodle({ className = "" }) {
  return (
    <svg className={`doodle-star ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 3 L23.5 15.5 L36 17 L26 25 L29 37 L20 30 L11 37 L14 25 L4 17 L16.5 15.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Tape({ style, className = "" }) {
  return <span className={`tape ${className}`} style={style} aria-hidden="true" />;
}
