"use client";

import { useId } from "react";

/**
 * SnowCap
 * Soft, organic collected-snow edge overlay for cards, pills, caps, and docks.
 * Use tone="frost" on light/white surfaces so the snow ridge reads clearly.
 * Temporary seasonal effect (December).
 */
export function SnowCap({ variant = "card", tone = "snow", className = "" }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `snowcap-grad-${uid}`;
  const isFrost = tone === "frost";

  const topStop = isFrost ? "#f0f9ff" : "#ffffff";
  const midStop = isFrost ? "#bae6fd" : "#f1f7ff";
  const botStop = isFrost ? "#7dd3fc" : "#dbeafe";
  const underFill = isFrost ? "#60a5fa" : "#bfdbfe";
  const underOpacity = isFrost ? "0.65" : "0.7";
  const strokeColor = isFrost ? "#60a5fa" : "none";
  const strokeWidth = isFrost ? "0.8" : "0";

  if (variant === "pill") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[7px] inset-x-7 sm:inset-x-10 h-[14px] z-20 select-none ${className}`}
      >
        <svg
          viewBox="0 0 600 22"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible drop-shadow-[0_2px_4px_rgba(15,23,42,0.28)]"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={topStop} />
              <stop offset="70%" stopColor={midStop} />
              <stop offset="100%" stopColor={botStop} />
            </linearGradient>
          </defs>
          <path
            d="M0,14 C55,6 115,12 175,7 C235,2 290,11 355,6 C420,1 485,10 545,6 C575,4 590,10 600,14 L600,17 C555,15 510,20 465,16 C410,12 365,19 310,15 C250,11 195,18 135,14 C80,11 35,17 0,15 Z"
            fill={underFill}
            opacity={underOpacity}
          />
          <path
            d="M0,12 C52,4 112,10 175,5 C235,0 292,9 355,4 C420,0 485,8 545,4 C575,2 590,8 600,12 C565,14 525,12 485,15 C440,18 395,11 345,14 C290,17 245,10 190,14 C135,18 85,11 35,14 C18,15 8,13 0,12 Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      </div>
    );
  }

  if (variant === "dock") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[8px] inset-x-3 h-[14px] z-50 select-none ${className}`}
      >
        <svg
          viewBox="0 0 320 22"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible drop-shadow-[0_2px_5px_rgba(37,99,235,0.22)]"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={topStop} />
              <stop offset="68%" stopColor={midStop} />
              <stop offset="100%" stopColor={botStop} />
            </linearGradient>
          </defs>
          <path
            d="M0,14 C40,7 78,12 118,6 C160,1 205,11 248,6 C280,2 302,9 320,14 L320,17 C285,15 255,20 220,16 C180,12 145,19 105,15 C65,11 32,17 0,15 Z"
            fill={underFill}
            opacity={underOpacity}
          />
          <path
            d="M0,12 C40,5 78,10 118,4 C160,0 205,9 248,4 C280,1 302,7 320,12 C292,14 265,11 235,14 C198,18 165,11 128,15 C90,18 55,11 20,14 C10,15 4,13 0,12 Z"
            fill={`url(#${gradId})`}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
        </svg>
      </div>
    );
  }

  if (variant === "cap") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[1.5%] left-1/2 -translate-x-1/2 w-[42%] h-[20px] z-20 select-none ${className}`}
      >
        <svg
          viewBox="0 0 200 28"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible drop-shadow-[0_3px_5px_rgba(15,23,42,0.28)]"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={topStop} />
              <stop offset="70%" stopColor={midStop} />
              <stop offset="100%" stopColor={botStop} />
            </linearGradient>
          </defs>
          <path
            d="M4,18 C32,7 64,13 100,6 C136,2 168,12 196,18 L194,22 C164,20 132,26 100,21 C68,17 36,24 6,21 Z"
            fill={underFill}
            opacity={underOpacity}
          />
          <path
            d="M4,16 C32,5 64,11 100,4 C136,0 168,10 196,16 C170,19 140,15 112,18 C82,21 52,14 22,18 C12,19 7,17 4,16 Z"
            fill={`url(#${gradId})`}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />
        </svg>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 inset-x-0 h-[44px] sm:h-[58px] lg:h-[70px] z-20 select-none ${className}`}
      >
        <svg
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="w-full h-full block drop-shadow-[0_-4px_14px_rgba(191,219,254,0.22)]"
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#f1f7ff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </linearGradient>
          </defs>
          <path
            d="M0,52 C140,28 280,58 440,36 C600,14 740,52 920,30 C1080,10 1260,48 1440,26 L1440,90 L0,90 Z"
            fill="#93c5fd"
            opacity="0.28"
          />
          <path
            d="M0,62 C180,34 320,68 510,44 C700,22 860,64 1060,40 C1230,20 1350,52 1440,38 L1440,90 L0,90 Z"
            fill="#dbeafe"
            opacity="0.72"
          />
          <path
            d="M0,70 C150,48 310,76 490,56 C670,38 820,74 1020,52 C1190,34 1320,66 1440,50 L1440,90 L0,90 Z"
            fill={`url(#${gradId})`}
          />
        </svg>
      </div>
    );
  }

  // Default: "card" — sits flush inside the top edge of rounded cards
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 inset-x-0 h-[18px] z-20 select-none ${className}`}
    >
      <svg
        viewBox="0 0 400 24"
        preserveAspectRatio="none"
        className={`w-full h-full block ${
          isFrost
            ? "drop-shadow-[0_2px_5px_rgba(37,99,235,0.22)]"
            : "drop-shadow-[0_2px_5px_rgba(15,23,42,0.32)]"
        }`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topStop} />
            <stop offset="65%" stopColor={midStop} />
            <stop offset="100%" stopColor={botStop} />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L400,0 L400,11 C365,17 332,9 295,14 C258,19 225,8 188,13 C150,18 118,8 80,14 C45,19 20,10 0,12 Z"
          fill={underFill}
          opacity={isFrost ? "0.7" : "0.6"}
        />
        <path
          d="M0,0 L400,0 L400,8 C365,14 334,6 296,11 C258,16 226,5 188,10 C150,15 118,5 80,11 C46,16 20,7 0,9 Z"
          fill={`url(#${gradId})`}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />
      </svg>
    </div>
  );
}
