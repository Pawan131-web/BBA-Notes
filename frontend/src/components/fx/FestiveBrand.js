"use client";

/**
 * FestiveBrand
 * Clean seasonal snow cap for the graduation-cap logo + frosted/shivering brand text.
 * Temporary seasonal effect (December).
 */
export function LogoSnowCap({ className = "" }) {
  return (
    <svg
      viewBox="0 0 44 16"
      aria-hidden="true"
      className={`pointer-events-none select-none w-7 h-3 sm:w-8 sm:h-3.5 overflow-visible drop-shadow-[0_1px_3px_rgba(15,23,42,0.35)] ${className}`}
    >
      <defs>
        <linearGradient id="logo-snow-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="75%" stopColor="#f0f9ff" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
      {/* Follows the angled diamond top of the graduation cap */}
      <path
        d="M3,9 C10,4 16,1.5 22,1 C28,1.5 34,4 41,9 C37,11 31,9.5 26,11.5 C22,13 18,12 13,10.5 C8,9.5 5,10.5 3,9 Z"
        fill="url(#logo-snow-grad)"
      />
    </svg>
  );
}

export function FrostedBrandName({ isHeroStyle = true }) {
  return (
    <span className="relative inline-flex items-center gap-1.5 select-none">
      <style>{`
        @keyframes coldShiver {
          0%, 88%, 100% { transform: translateX(0) rotate(0deg); }
          90% { transform: translateX(-0.8px) rotate(-0.35deg); }
          92% { transform: translateX(0.8px) rotate(0.35deg); }
          94% { transform: translateX(-0.6px) rotate(-0.25deg); }
          96% { transform: translateX(0.5px) rotate(0.25deg); }
          98% { transform: translateX(0) rotate(0deg); }
        }
        @keyframes snowflakeSpin {
          0%, 100% { opacity: 0.8; transform: scale(0.95) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.08) rotate(30deg); }
        }
      `}</style>

      <span className="relative inline-block animate-[coldShiver_5.5s_ease-in-out_infinite] motion-reduce:animate-none">
        {/* Soft snow-cap resting gently on top of "BBA" */}
        <svg
          viewBox="0 0 48 10"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[5px] left-0 w-9 h-2 overflow-visible"
        >
          <path
            d="M1,6 C7,1.5 14,5 22,2 C30,0 38,4.5 45,6 C41,7.5 34,6.5 27,7.5 C19,8.5 10,6.5 1,6 Z"
            fill={isHeroStyle ? "#ffffff" : "#e0f2fe"}
            opacity="0.95"
          />
        </svg>

        <span
          className={`font-bold text-[17px] sm:text-[19px] tracking-tight leading-none bg-clip-text text-transparent transition-colors duration-200 ${isHeroStyle
            ? "bg-gradient-to-b from-white via-sky-100 to-sky-200 drop-shadow-[0_1px_6px_rgba(125,211,252,0.3)]"
            : "bg-gradient-to-b from-slate-900 via-sky-800 to-sky-600"
            }`}
        >
          BBA{" "}
          <span
            className={
              isHeroStyle
                ? "bg-gradient-to-b from-white via-sky-50 to-sky-200 bg-clip-text text-transparent"
                : "bg-gradient-to-b from-slate-700 via-sky-700 to-sky-500 bg-clip-text text-transparent"
            }
          >
            Easy Notes
          </span>
        </span>
      </span>

      {/* Delicate 6-branch crystalline snowflake */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-4 h-4 shrink-0 animate-[snowflakeSpin_5s_ease-in-out_infinite] motion-reduce:animate-none"
        fill="none"
        stroke={isHeroStyle ? "#bae6fd" : "#0284c7"}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v20M4.93 7l14.14 10M19.07 7L4.93 17" />
        <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5" />
      </svg>
    </span>
  );
}
