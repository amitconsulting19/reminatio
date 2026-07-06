type Props = { size?: number; wordmark?: boolean; className?: string };

export function AuxLogo({ size = 28, wordmark = true, className = "" }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="grid place-items-center rounded-[8px] border border-p200 bg-gradient-to-br from-p800 to-p900"
        style={{ width: size, height: size }}
      >
        <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3 L20 8 V16 L12 21 L4 16 V8 Z"
            stroke="var(--cream)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M12 8 V16 M8 10 V14 M16 10 V14" stroke="var(--p400)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
      {wordmark && (
        <div className="flex flex-col leading-none">
          <span
            className="text-cream"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.1rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontWeight: 500,
            }}
          >
            Auxilium
          </span>
          <span
            className="text-p400 mt-1"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.56rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
            }}
          >
            One Brain
          </span>
        </div>
      )}
    </div>
  );
}
