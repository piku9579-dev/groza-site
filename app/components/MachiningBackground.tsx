const STATIC_SPARKS = [
  { left: "68%", top: "52%", size: "1px" },
  { left: "71%", top: "54%", size: "2px" },
  { left: "74%", top: "51%", size: "1px" },
  { left: "52%", top: "68%", size: "1px" },
  { left: "54%", top: "70%", size: "2px" },
  { left: "22%", top: "38%", size: "1px" },
  { left: "85%", top: "42%", size: "1px" },
  { left: "12%", top: "62%", size: "2px" },
] as const;

export default function MachiningBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Deep black gradient base */}
      <div className="premium-bg-gradient absolute inset-0" />

      {/* Brushed metal texture */}
      <div className="premium-brushed-metal absolute inset-0" />

      {/* CNC blueprint lines — 5% opacity */}
      <div className="premium-blueprint absolute inset-0" />

      {/* Static blueprint reference paths */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.05]"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 680 H600 Q760 680 760 520 H1200 Q1400 520 1400 640 H1920"
          stroke="#0066ff"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <path
          d="M0 360 H480 L620 500 H1080 Q1280 500 1280 320 H1920"
          stroke="#0066ff"
          strokeWidth="0.8"
          strokeDasharray="5 9"
        />
        <line x1="120" y1="0" x2="120" y2="1080" stroke="#0066ff" strokeWidth="0.5" opacity="0.6" />
        <line x1="1800" y1="0" x2="1800" y2="1080" stroke="#0066ff" strokeWidth="0.5" opacity="0.6" />
      </svg>

      {/* Very subtle static machining sparks — 3–4% opacity */}
      {STATIC_SPARKS.map((spark, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#0066ff]"
          style={{
            left: spark.left,
            top: spark.top,
            width: spark.size,
            height: spark.size,
            opacity: 0.04,
            boxShadow: "0 0 3px 1px rgba(0, 102, 255, 0.15)",
          }}
        />
      ))}

      {/* Soft static blue accent glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_28%_22%_at_12%_18%,rgba(0,102,255,0.07),transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_24%_20%_at_88%_78%,rgba(0,102,255,0.06),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_100%,rgba(0,102,255,0.04),transparent_70%)]" />

      {/* Dark industrial atmosphere scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/60 via-transparent to-[#050505]/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/40 via-transparent to-[#050505]/40" />
    </div>
  );
}
