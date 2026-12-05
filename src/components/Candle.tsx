type CandleProps = {
  /** Whether the candle is burning. A snuffed candle shows a thin trail of smoke. */
  lit?: boolean;
  className?: string;
};

/**
 * A single hand-drawn candle. Used for the seven candles of a run
 * and as the mark of the manor.
 */
export function Candle({ lit = true, className }: CandleProps) {
  return (
    <svg
      viewBox="0 0 60 120"
      className={className}
      // The glow is blurred past the viewBox, so it must not be clipped.
      style={{ overflow: "visible" }}
      role="img"
      aria-label={lit ? "A burning candle" : "A snuffed candle"}
    >
      {lit ? (
        <>
          <circle
            cx="30"
            cy="34"
            r="28"
            fill="var(--manor-candle)"
            className="animate-glow"
            style={{ filter: "blur(12px)" }}
          />
          <g
            className="animate-flicker"
            style={{ transformOrigin: "30px 50px" }}
          >
            <path
              d="M30 8 C40 24 42 36 30 50 C18 36 20 24 30 8Z"
              fill="var(--manor-candle)"
            />
            <path
              d="M30 24 C35 32 36 40 30 48 C24 40 25 32 30 24Z"
              fill="var(--manor-parchment)"
            />
          </g>
        </>
      ) : (
        <path
          d="M30 46 C26 38 34 32 30 24 C27 18 32 14 30 8"
          fill="none"
          stroke="var(--manor-text-muted)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.45"
        />
      )}
      <path
        d="M30 50 V58"
        stroke="var(--manor-bg-deep)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 58 H40 V104 H20Z"
        fill="var(--manor-parchment)"
        stroke="var(--manor-parchment-edge)"
        strokeWidth="1.5"
      />
      <path
        d="M24 58 C24 68 21 70 22 78"
        fill="none"
        stroke="var(--manor-parchment-mid)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M12 104 H48 L44 114 H16Z"
        fill="var(--manor-border)"
        stroke="var(--manor-parchment-edge)"
        strokeWidth="1.5"
      />
    </svg>
  );
}
