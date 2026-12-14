"use client";

import { useState, useRef, useEffect, useId } from "react";

const GREETINGS = ["Stay cozy! ❄️", "Happy Holidays!", "Ace your BBA! 📚"];

/**
 * Snowman
 * Sleek, 3D-shaded interactive seasonal SVG snowman.
 * Features cursor-tracking eyes, blinking, breeze-swaying scarf,
 * hover wave, and a click bounce + mini snow-puff burst.
 * Temporary seasonal effect (December).
 */
export function Snowman({ size = "md", className = "" }) {
  const uid = useId().replace(/:/g, "");
  const bodyGradId = `sm-body-${uid}`;
  const hatGradId = `sm-hat-${uid}`;
  const scarfGradId = `sm-scarf-${uid}`;

  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [bouncing, setBouncing] = useState(false);
  const [greeting, setGreeting] = useState("");
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const bounceTimerRef = useRef(null);
  const greetTimerRef = useRef(null);

  const sizeClasses =
    size === "sm"
      ? "w-14 h-[62px] sm:w-16 sm:h-[70px]"
      : size === "lg"
      ? "w-24 h-[106px] sm:w-28 sm:h-[122px]"
      : "w-16 h-[72px]";

  useEffect(() => {
    const canHover =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches;

    let lastX = 0;
    let lastY = 0;
    let rafPending = false;
    let latestEvent = null;

    const updateEyes = () => {
      rafPending = false;
      const e = latestEvent;
      const el = containerRef.current;
      if (!e || !el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.28;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      let nextX = 0;
      let nextY = 0;
      if (dist <= 280) {
        const maxShift = 1.5;
        const scale = Math.min(1, dist / 90);
        const angle = Math.atan2(dy, dx);
        nextX = Math.round(Math.cos(angle) * maxShift * scale * 10) / 10;
        nextY = Math.round(Math.sin(angle) * maxShift * scale * 10) / 10;
      }

      if (nextX !== lastX || nextY !== lastY) {
        lastX = nextX;
        lastY = nextY;
        setEyeOffset({ x: nextX, y: nextY });
      }
    };

    const handleMouseMove = (e) => {
      latestEvent = e;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateEyes);
      }
    };

    if (canHover) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }
    return () => {
      if (canHover) {
        window.removeEventListener("mousemove", handleMouseMove);
      }
      if (bounceTimerRef.current) clearTimeout(bounceTimerRef.current);
      if (greetTimerRef.current) clearTimeout(greetTimerRef.current);
    };
  }, []);

  const handleClick = (e) => {
    e.stopPropagation();
    setBouncing(false);
    requestAnimationFrame(() => setBouncing(true));
    if (bounceTimerRef.current) clearTimeout(bounceTimerRef.current);
    bounceTimerRef.current = setTimeout(() => setBouncing(false), 650);

    const msg = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    setGreeting(msg);
    if (greetTimerRef.current) clearTimeout(greetTimerRef.current);
    greetTimerRef.current = setTimeout(() => setGreeting(""), 1900);
  };

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive seasonal snowman"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick(e);
        }
      }}
      className={`pointer-events-auto cursor-pointer select-none group ${sizeClasses} ${className}`}
    >
      {/* Mini floating speech bubble on click */}
      {greeting && (
        <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900/90 text-white text-[10px] font-semibold px-2.5 py-0.5 shadow-md border border-white/20 backdrop-blur-sm animate-[smPopIn_220ms_ease-out]">
          {greeting}
        </div>
      )}

      <svg
        viewBox="0 0 100 110"
        className={`w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(15,23,42,0.3)] transition-transform duration-300 ${
          bouncing
            ? "animate-[smJump_600ms_cubic-bezier(0.34,1.56,0.64,1)]"
            : hovered
            ? "-translate-y-1 scale-[1.06]"
            : "animate-[smIdle_4.6s_ease-in-out_infinite]"
        } motion-reduce:animate-none`}
      >
        <style>{`
          @keyframes smIdle {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-2.5px) rotate(0.9deg); }
          }
          @keyframes smJump {
            0% { transform: translateY(0) scale(1); }
            30% { transform: translateY(-10px) scale(1.08, 0.96); }
            65% { transform: translateY(1px) scale(0.97, 1.03); }
            100% { transform: translateY(0) scale(1); }
          }
          @keyframes smScarf {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(4.5deg); }
          }
          @keyframes smWave {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(-16deg); }
          }
          @keyframes smBlink {
            0%, 92%, 100% { transform: scaleY(1); }
            96% { transform: scaleY(0.1); }
          }
          @keyframes smPopIn {
            0% { opacity: 0; transform: translate(-50%, 4px) scale(0.9); }
            100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
          }
          @keyframes smSparkle {
            0% { opacity: 0; transform: translateY(4px) scale(0.5); }
            40% { opacity: 1; transform: translateY(-4px) scale(1.1); }
            100% { opacity: 0; transform: translateY(-12px) scale(0.4); }
          }
        `}</style>

        <defs>
          <radialGradient id={bodyGradId} cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#f1f7ff" />
            <stop offset="100%" stopColor="#cbdcf3" />
          </radialGradient>
          <linearGradient id={hatGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient id={scarfGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="50" cy="102" rx="25" ry="4.5" fill="#64748b" opacity="0.28" />

        {/* Left twig arm */}
        <path
          d="M34,54 L16,44 M22,47 L18,40"
          stroke="#78350f"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Right twig arm (waves on hover) */}
        <g
          style={{ transformOrigin: "66px 54px" }}
          className={
            hovered
              ? "animate-[smWave_0.75s_ease-in-out_infinite] motion-reduce:animate-none"
              : ""
          }
        >
          <path
            d="M66,54 L84,42 M77,46 L81,39"
            stroke="#78350f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Bottom snowball */}
        <circle
          cx="50"
          cy="80"
          r="21.5"
          fill={`url(#${bodyGradId})`}
          stroke="#bfdbfe"
          strokeWidth="1"
        />

        {/* Middle snowball */}
        <circle
          cx="50"
          cy="52"
          r="15.5"
          fill={`url(#${bodyGradId})`}
          stroke="#bfdbfe"
          strokeWidth="1"
        />

        {/* Glossy coal buttons */}
        <circle cx="50" cy="49" r="1.9" fill="#0f172a" />
        <circle cx="49.4" cy="48.4" r="0.55" fill="#ffffff" opacity="0.7" />
        <circle cx="50" cy="56" r="1.9" fill="#0f172a" />
        <circle cx="49.4" cy="55.4" r="0.55" fill="#ffffff" opacity="0.7" />

        {/* Head */}
        <circle
          cx="50"
          cy="29"
          r="12"
          fill={`url(#${bodyGradId})`}
          stroke="#bfdbfe"
          strokeWidth="1"
        />

        {/* Rosy cheeks */}
        <ellipse cx="42.2" cy="31.2" rx="2.3" ry="1.3" fill="#fb7185" opacity="0.45" />
        <ellipse cx="57.8" cy="31.2" rx="2.3" ry="1.3" fill="#fb7185" opacity="0.45" />

        {/* Scarf tail (gentle breeze sway) */}
        <g
          style={{ transformOrigin: "56px 40px" }}
          className="animate-[smScarf_3.2s_ease-in-out_infinite] motion-reduce:animate-none"
        >
          <path
            d="M54,39 L61,54 L53.5,55.5 L50,40 Z"
            fill={`url(#${scarfGradId})`}
          />
          <line
            x1="54.5"
            y1="52"
            x2="59.5"
            y2="51"
            stroke="#fecdd3"
            strokeWidth="1.1"
            opacity="0.75"
          />
        </g>

        {/* Scarf collar */}
        <path
          d="M37.5,38 Q50,43 62.5,38 L60.5,43 Q50,47.5 39.5,43 Z"
          fill={`url(#${scarfGradId})`}
        />

        {/* Eyes with cursor tracking + natural blink */}
        <g
          style={{ transformOrigin: "50px 26.5px" }}
          className="animate-[smBlink_4.8s_ease-in-out_infinite] motion-reduce:animate-none"
        >
          <circle
            cx={45.5 + eyeOffset.x}
            cy={26.5 + eyeOffset.y}
            r="2.1"
            fill="#0f172a"
          />
          <circle
            cx={44.8 + eyeOffset.x * 0.65}
            cy={25.8 + eyeOffset.y * 0.65}
            r="0.7"
            fill="#ffffff"
          />

          <circle
            cx={54.5 + eyeOffset.x}
            cy={26.5 + eyeOffset.y}
            r="2.1"
            fill="#0f172a"
          />
          <circle
            cx={53.8 + eyeOffset.x * 0.65}
            cy={25.8 + eyeOffset.y * 0.65}
            r="0.7"
            fill="#ffffff"
          />
        </g>

        {/* Carrot nose */}
        <polygon points="50,28.2 61.5,30.2 50,32" fill="#f97316" />
        <line
          x1="52"
          y1="29.4"
          x2="56"
          y2="30"
          stroke="#fdba74"
          strokeWidth="0.7"
          strokeLinecap="round"
        />

        {/* Smile (wider when hovered or bouncing) */}
        <path
          d={
            hovered || bouncing
              ? "M44.5,33 Q50,37 55.5,33"
              : "M45.5,33.5 Q50,36.2 54.5,33.5"
          }
          fill="none"
          stroke="#1e293b"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        {/* Sleek Cozy Beanie */}
        <path d="M38.5,21.5 Q50,7.5 61.5,21.5 Z" fill={`url(#${hatGradId})`} />
        <rect
          x="36.5"
          y="19.5"
          width="27"
          height="4.6"
          rx="2.3"
          fill="#f8fafc"
          stroke="#cbd5e1"
          strokeWidth="0.8"
        />
        <circle
          cx="50"
          cy="9.5"
          r="3.2"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="0.8"
        />

        {/* Mini snow-puff sparkles on click */}
        {bouncing && (
          <g className="pointer-events-none">
            <circle
              cx="22"
              cy="28"
              r="2.2"
              fill="#ffffff"
              className="animate-[smSparkle_600ms_ease-out_forwards]"
            />
            <circle
              cx="78"
              cy="24"
              r="2.4"
              fill="#e0f2fe"
              className="animate-[smSparkle_600ms_ease-out_forwards]"
            />
            <circle
              cx="50"
              cy="4"
              r="1.8"
              fill="#ffffff"
              className="animate-[smSparkle_600ms_ease-out_forwards]"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
