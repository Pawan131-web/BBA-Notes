"use client";

/**
 * FrostedGlassOverlay
 * Crystalline frost feathers & icy mist creeping inward from the corners/edges
 * of liquid-glass containers, cards, and buttons, keeping the center clear.
 * Lightweight implementation (no per-instance SVG gradient defs) for fast mobile painting.
 * Use surface="light" on white/light cards so ice crystals stay crisp and visible.
 * Temporary seasonal effect (December).
 */
export function FrostedGlassOverlay({
  intensity = "medium",
  surface = "dark",
  className = "",
}) {
  const isStrong = intensity === "strong" || intensity === "heavy";
  const isHeavy = intensity === "heavy";
  const isLight = surface === "light";

  const mistStyle = isLight
    ? isStrong
      ? "radial-gradient(circle at 0% 100%, rgba(125,211,252,0.34) 0%, transparent 40%), radial-gradient(circle at 100% 0%, rgba(125,211,252,0.36) 0%, transparent 42%), radial-gradient(circle at 100% 100%, rgba(186,230,253,0.24) 0%, transparent 34%), radial-gradient(circle at 0% 0%, rgba(186,230,253,0.24) 0%, transparent 34%)"
      : "radial-gradient(circle at 0% 100%, rgba(147,197,253,0.28) 0%, transparent 36%), radial-gradient(circle at 100% 0%, rgba(147,197,253,0.30) 0%, transparent 38%)"
    : isHeavy
    ? "radial-gradient(circle at 0% 100%, rgba(224,242,254,0.48) 0%, transparent 48%), radial-gradient(circle at 100% 0%, rgba(224,242,254,0.52) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(186,230,253,0.38) 0%, transparent 42%), radial-gradient(circle at 0% 0%, rgba(186,230,253,0.38) 0%, transparent 42%)"
    : isStrong
    ? "radial-gradient(circle at 0% 100%, rgba(224,242,254,0.34) 0%, transparent 38%), radial-gradient(circle at 100% 0%, rgba(224,242,254,0.38) 0%, transparent 40%), radial-gradient(circle at 100% 100%, rgba(186,230,253,0.22) 0%, transparent 32%), radial-gradient(circle at 0% 0%, rgba(186,230,253,0.22) 0%, transparent 32%)"
    : "radial-gradient(circle at 0% 100%, rgba(224,242,254,0.26) 0%, transparent 36%), radial-gradient(circle at 100% 0%, rgba(224,242,254,0.28) 0%, transparent 38%)";

  const featherColor = isLight ? "#38bdf8" : "#e0f2fe";
  const speckleFill = isLight ? "#38bdf8" : "#e0f2fe";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] select-none z-10 ${className}`}
    >
      {/* Soft radial corner ice mist */}
      <div
        className={`absolute inset-0 ${
          isHeavy
            ? "shadow-[inset_0_0_22px_rgba(224,242,254,0.42)] border border-sky-100/45 rounded-[inherit]"
            : ""
        }`}
        style={{ background: mistStyle }}
      />

      {/* Top-Right Crystalline Ice Feathers */}
      <svg
        viewBox="0 0 120 80"
        className={`absolute top-0 right-0 w-24 sm:w-32 h-16 sm:h-20 ${
          isStrong ? "opacity-75" : "opacity-60"
        }`}
        fill="none"
      >
        <g stroke={featherColor} strokeLinecap="round">
          <path d="M120,0 L76,28 M102,11 L92,4 M94,16 L88,26" strokeWidth="1.1" strokeOpacity="0.65" />
          <path d="M120,10 L82,42 M104,24 L96,17 M96,30 L94,41" strokeWidth="0.9" strokeOpacity="0.5" />
          <path d="M110,0 L62,16 M92,6 L84,1 M80,10 L74,18" strokeWidth="0.85" strokeOpacity="0.45" />
          <path d="M120,26 L94,58 M108,41 L101,35 M102,48 L104,58" strokeWidth="0.8" strokeOpacity="0.4" />
          <path d="M95,0 L56,8 M78,3 L72,10" strokeWidth="0.7" strokeOpacity="0.35" />
        </g>
        <g fill={speckleFill}>
          <circle cx="108" cy="14" r="1" opacity="0.75" />
          <circle cx="96" cy="8" r="0.8" opacity="0.6" />
          <circle cx="112" cy="30" r="0.9" opacity="0.65" />
          <circle cx="86" cy="22" r="0.7" opacity="0.5" />
          <circle cx="100" cy="38" r="0.8" opacity="0.55" />
          <circle cx="74" cy="12" r="0.6" opacity="0.45" />
        </g>
      </svg>

      {/* Bottom-Left Crystalline Ice Feathers */}
      <svg
        viewBox="0 0 120 80"
        className={`absolute bottom-0 left-0 w-24 sm:w-32 h-16 sm:h-20 ${
          isStrong ? "opacity-75" : "opacity-60"
        }`}
        fill="none"
      >
        <g stroke={featherColor} strokeLinecap="round">
          <path d="M0,80 L44,52 M18,69 L28,76 M26,64 L32,54" strokeWidth="1.1" strokeOpacity="0.65" />
          <path d="M0,70 L38,38 M16,56 L24,63 M24,50 L26,39" strokeWidth="0.9" strokeOpacity="0.5" />
          <path d="M10,80 L58,64 M28,74 L36,79 M40,70 L46,62" strokeWidth="0.85" strokeOpacity="0.45" />
          <path d="M0,54 L26,22 M12,39 L19,45 M18,32 L16,22" strokeWidth="0.8" strokeOpacity="0.4" />
        </g>
        <g fill={speckleFill}>
          <circle cx="12" cy="66" r="1" opacity="0.75" />
          <circle cx="24" cy="72" r="0.8" opacity="0.6" />
          <circle cx="8" cy="50" r="0.9" opacity="0.65" />
          <circle cx="34" cy="58" r="0.7" opacity="0.5" />
          <circle cx="20" cy="42" r="0.8" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
}
