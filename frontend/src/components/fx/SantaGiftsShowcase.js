"use client";

import { useState, useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

function cubicBezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  return uu * u * p0 + 3 * uu * t * p1 + 3 * u * tt * p2 + tt * t * p3;
}

function cubicBezierTangent(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return (
    3 * u * u * (p1 - p0) +
    6 * u * t * (p2 - p1) +
    3 * t * t * (p3 - p2)
  );
}

/**
 * SantaGiftsShowcase
 * Continuous, realistic swooping sleigh flight:
 * 1. Empty for 2s after landing on the site.
 * 2. Sculpted 2-reindeer team + ornate sleigh enter from top-left, swoop across the Hero
 *    with real suspension/tuck gallop physics, banking smoothly into the curve.
 * 3. Flares upward to brake over the Floating Notice Board, drops gifts & says "Merry Christmas!".
 * 4. Accelerates upward and away into the upper-right sky, leaving the gifts behind.
 * Temporary seasonal effect (December).
 */
export function SantaGiftsShowcase({ className = "" }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState("idle");

  const sleighWrapRef = useRef(null);
  const sleighBodyRef = useRef(null);
  const trailCanvasRef = useRef(null);

  // Two staggered reindeer refs for realistic team gallop
  const deer1Ref = useRef(null);
  const deer1HeadRef = useRef(null);
  const deer1F1 = useRef(null);
  const deer1F1Shin = useRef(null);
  const deer1F2 = useRef(null);
  const deer1F2Shin = useRef(null);
  const deer1B1 = useRef(null);
  const deer1B1Shin = useRef(null);
  const deer1B2 = useRef(null);
  const deer1B2Shin = useRef(null);

  const deer2Ref = useRef(null);
  const deer2F1 = useRef(null);
  const deer2B1 = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    const particles = [];

    const DELAY_MS = 2000;
    const FLY_IN_MS = 3800;
    const DELIVER_MS = 2500;
    const FLY_OUT_MS = 1800;

    const resizeTrail = () => {
      const c = trailCanvasRef.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.floor(window.innerWidth * dpr);
      c.height = Math.floor(window.innerHeight * dpr);
      const ctx = c.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeTrail();
    window.addEventListener("resize", resizeTrail);

    const getDockTarget = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      return {
        x: Math.max(w - (w < 640 ? 235 : 295), w * 0.48),
        y: h - (w < 640 ? 124 : 138),
      };
    };

    const driveGallop = (sec, intensity = 1) => {
      const stride = sec * 13.0;

      // Realistic suspension/tuck gallop: body lifts at full extension, dips at tuck
      const bob1 = Math.sin(stride) * 2.8 * intensity;
      const pitch1 = Math.cos(stride) * 4.5 * intensity;
      const headPitch1 = Math.sin(stride - 0.6) * 5.0 * intensity;

      if (deer1Ref.current) {
        deer1Ref.current.setAttribute(
          "transform",
          `translate(0, ${bob1.toFixed(2)}) rotate(${pitch1.toFixed(2)} 195 45)`
        );
      }
      if (deer1HeadRef.current) {
        deer1HeadRef.current.setAttribute(
          "transform",
          `rotate(${headPitch1.toFixed(2)} 214 36)`
        );
      }

      // Facing RIGHT: front legs reach forward (+angle), hind legs kick back (-angle)
      const setFront = (upper, shin, offset) => {
        const s = stride + offset;
        const hip = (Math.sin(s) * 42 + 6) * intensity;
        // Knee bends sharply when tucked back, straightens when reaching forward
        const knee = Math.max(-5, Math.cos(s + 0.4) * 52) * intensity;
        if (upper) upper.setAttribute("transform", `rotate(${hip.toFixed(1)})`);
        if (shin) shin.setAttribute("transform", `rotate(${knee.toFixed(1)})`);
      };

      const setBack = (upper, shin, offset) => {
        const s = stride + offset;
        const hip = (-Math.sin(s) * 42 - 8) * intensity;
        const knee = Math.min(6, -Math.cos(s + 0.3) * 46) * intensity;
        if (upper) upper.setAttribute("transform", `rotate(${hip.toFixed(1)})`);
        if (shin) shin.setAttribute("transform", `rotate(${knee.toFixed(1)})`);
      };

      setFront(deer1F1.current, deer1F1Shin.current, 0);
      setFront(deer1F2.current, deer1F2Shin.current, 0.75);
      setBack(deer1B1.current, deer1B1Shin.current, Math.PI + 0.2);
      setBack(deer1B2.current, deer1B2Shin.current, Math.PI + 0.95);

      // Wingman reindeer slightly out of phase for natural herd feel
      const s2 = stride + 1.4;
      if (deer2Ref.current) {
        deer2Ref.current.setAttribute(
          "transform",
          `translate(0, ${(Math.sin(s2) * 2.4 * intensity).toFixed(2)}) rotate(${(
            Math.cos(s2) *
            3.8 *
            intensity
          ).toFixed(2)} 155 42)`
        );
      }
      if (deer2F1.current) {
        deer2F1.current.setAttribute(
          "transform",
          `rotate(${((Math.sin(s2) * 40 + 6) * intensity).toFixed(1)})`
        );
      }
      if (deer2B1.current) {
        deer2B1.current.setAttribute(
          "transform",
          `rotate(${((-Math.sin(s2 + Math.PI) * 40 - 6) * intensity).toFixed(1)})`
        );
      }

      // Sleigh lags slightly behind reindeer bob for realistic suspension feel
      if (sleighBodyRef.current) {
        const sleighBob = Math.sin(stride - 0.9) * 2.0 * intensity;
        const sleighPitch = Math.cos(stride - 0.9) * 2.2 * intensity;
        sleighBodyRef.current.setAttribute(
          "transform",
          `translate(0, ${sleighBob.toFixed(2)}) rotate(${sleighPitch.toFixed(2)} 65 55)`
        );
      }
    };

    const updateTrail = (dt, spawnX, spawnY, shouldSpawn) => {
      const c = trailCanvasRef.current;
      if (!c) return;
      const ctx = c.getContext("2d");
      if (!ctx) return;

      if (shouldSpawn) {
        for (let i = 0; i < 3; i++) {
          particles.push({
            x: spawnX + (Math.random() - 0.5) * 18,
            y: spawnY + (Math.random() - 0.5) * 14,
            vx: -25 - Math.random() * 35,
            vy: 8 + Math.random() * 22,
            life: 0.7 + Math.random() * 0.55,
            maxLife: 1.25,
            r: 1.4 + Math.random() * 2.2,
            gold: Math.random() > 0.3,
          });
        }
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.gold ? "#fde047" : "#e0f2fe";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now - startTime;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dock = getDockTarget();

      if (elapsed < DELAY_MS) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const tSinceStart = elapsed - DELAY_MS;

      if (tSinceStart < FLY_IN_MS) {
        setPhase((p) => (p === "arriving" ? p : "arriving"));
        const rawT = tSinceStart / FLY_IN_MS;
        // Smooth deceleration as it approaches the Notice Board
        const t = 1 - Math.pow(1 - rawT, 2.4);

        // Continuous swoop from top-left across the Hero down to the Notice Board (zero flipping!)
        const p0x = -260, p0y = h * 0.14;
        const p1x = w * 0.25, p1y = h * 0.04;
        const p2x = w * 0.42, p2y = h * 0.68;
        const p3x = dock.x, p3y = dock.y;

        const x = cubicBezier(p0x, p1x, p2x, p3x, t);
        const y = cubicBezier(p0y, p1y, p2y, p3y, t);
        const dx = cubicBezierTangent(p0x, p1x, p2x, p3x, t);
        const dy = cubicBezierTangent(p0y, p1y, p2y, p3y, t);

        // Bank into the dive, then flare nose upward smoothly in the last 25% to brake!
        const pathAngle = Math.atan2(dy, Math.max(120, dx)) * (180 / Math.PI);
        const flare = rawT > 0.72 ? -((rawT - 0.72) / 0.28) * 10 : 0;
        const tiltDeg = Math.max(-18, Math.min(20, pathAngle * 0.65 + flare));
        const scale = 0.78 + 0.22 * t;

        if (sleighWrapRef.current) {
          sleighWrapRef.current.style.opacity = String(Math.min(1, rawT * 4));
          sleighWrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${tiltDeg.toFixed(
            2
          )}deg)`;
        }

        const gallopIntensity = rawT > 0.8 ? 1 - (rawT - 0.8) * 3 : 1;
        driveGallop(elapsed / 1000, Math.max(0.35, gallopIntensity));
        updateTrail(dt, x + 22, y + 62, rawT < 0.92);
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (tSinceStart < FLY_IN_MS + DELIVER_MS) {
        setPhase((p) => (p === "delivering" ? p : "delivering"));
        const ht = (tSinceStart - FLY_IN_MS) / 1000;
        const bobY = Math.sin(ht * 3.2) * 3.5;
        if (sleighWrapRef.current) {
          sleighWrapRef.current.style.opacity = "1";
          sleighWrapRef.current.style.transform = `translate3d(${dock.x}px, ${
            dock.y + bobY
          }px, 0) scale(1) rotate(-3deg)`;
        }
        driveGallop(elapsed / 1000, 0.35);
        updateTrail(dt, dock.x + 22, dock.y + 62, false);
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (tSinceStart < FLY_IN_MS + DELIVER_MS + FLY_OUT_MS) {
        setPhase((p) => (p === "leaving" ? p : "leaving"));
        const rawT = (tSinceStart - FLY_IN_MS - DELIVER_MS) / FLY_OUT_MS;
        const t = rawT * rawT; // smooth acceleration upward & right into the sky

        const p0x = dock.x, p0y = dock.y;
        const p1x = dock.x + 90, p1y = dock.y - h * 0.15;
        const p2x = w + 120, p2y = h * 0.25;
        const p3x = w + 320, p3y = -110;

        const x = cubicBezier(p0x, p1x, p2x, p3x, t);
        const y = cubicBezier(p0y, p1y, p2y, p3y, t);
        const scale = 1 - 0.25 * t;

        if (sleighWrapRef.current) {
          sleighWrapRef.current.style.opacity = String(
            Math.max(0, 1 - Math.max(0, rawT - 0.65) * 3)
          );
          sleighWrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(-18deg)`;
        }
        driveGallop(elapsed / 1000, 1.15);
        updateTrail(dt, x + 22, y + 62, rawT < 0.85);
        rafId = requestAnimationFrame(tick);
        return;
      }

      updateTrail(dt, 0, 0, false);
      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      setPhase("delivered");
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeTrail);
    };
  }, [prefersReducedMotion]);

  const effectivePhase = prefersReducedMotion ? "delivered" : phase;
  if (effectivePhase === "idle") return null;

  const showGifts =
    effectivePhase === "delivering" ||
    effectivePhase === "leaving" ||
    effectivePhase === "delivered";
  const showSleigh =
    effectivePhase === "arriving" ||
    effectivePhase === "delivering" ||
    effectivePhase === "leaving";

  return (
    <>
      {/* ==================== FULL-VIEWPORT STARDUST TRAIL + SCULPTED SLEIGH ==================== */}
      {showSleigh && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none"
        >
          <canvas
            ref={trailCanvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          <div
            ref={sleighWrapRef}
            style={{ opacity: 0, willChange: "transform, opacity" }}
            className="absolute top-0 left-0 w-[230px] sm:w-[270px] h-[82px] sm:h-[96px]"
          >
            <svg
              viewBox="0 0 265 92"
              className="w-full h-full overflow-visible drop-shadow-[0_10px_18px_rgba(15,23,42,0.38)]"
            >
              <defs>
                <linearGradient id="sleigh-crimson" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="60%" stopColor="#b91c1c" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </linearGradient>
                <linearGradient id="deer-coat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a16207" />
                  <stop offset="55%" stopColor="#78350f" />
                  <stop offset="100%" stopColor="#451a03" />
                </linearGradient>
              </defs>

              {/* ==================== SLEIGH & SANTA (LEFT, FACING RIGHT) ==================== */}
              <g ref={sleighBodyRef}>
                {/* Ornate Gold Runners */}
                <path
                  d="M22,72 L106,72 C116,72 121,64 114,59"
                  stroke="#facc15"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <path d="M40,72 L40,63 M86,72 L86,63" stroke="#facc15" strokeWidth="2.6" />

                {/* Sleigh Body */}
                <path
                  d="M26,42 C24,58 34,65 54,65 L96,65 C106,65 112,55 110,43 C101,47 88,48 76,48 L44,48 C34,48 29,45 26,42 Z"
                  fill="url(#sleigh-crimson)"
                  stroke="#7f1d1d"
                  strokeWidth="1.4"
                />
                {/* Gold Trim & Toy Bag */}
                <path d="M27,42 L109,43" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M32,46 C30,32 42,26 52,32 C56,35 55,44 52,48 Z" fill="#16a34a" stroke="#14532d" strokeWidth="1" />

                {/* Santa leaning forward with reins */}
                <g>
                  <path d="M58,48 C58,34 66,28 77,28 C86,28 92,35 90,48 Z" fill="#dc2626" />
                  {/* Forward arm holding reins */}
                  <path d="M84,36 L98,34" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
                  <circle cx="99" cy="34" r="3" fill="#ffffff" />
                  {/* Head */}
                  <circle cx="77" cy="22" r="8" fill="#fde6d2" />
                  {/* Flowing beard */}
                  <path d="M68,24 C66,32 76,35 84,28 C82,24 75,23 68,24 Z" fill="#ffffff" />
                  {/* Hat */}
                  <path d="M66,17 C70,6 81,5 86,15 C80,16 74,16 66,17 Z" fill="#dc2626" />
                  <rect x="67" y="15" width="19" height="3.8" rx="1.9" fill="#ffffff" />
                  <circle cx="65" cy="12" r="2.6" fill="#ffffff" />
                </g>

                {/* Golden Reins to Reindeer */}
                <path d="M99,34 Q146,45 204,36" stroke="#fde047" strokeWidth="1.2" fill="none" strokeDasharray="3 2" />
              </g>

              {/* ==================== WINGMAN REINDEER (BACKGROUND) ==================== */}
              <g ref={deer2Ref} opacity="0.82">
                <g transform="translate(142, 47)">
                  <g ref={deer2B1}>
                    <path d="M0,0 L-4,12 L-10,20" stroke="#451a03" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                  </g>
                </g>
                <g transform="translate(172, 46)">
                  <g ref={deer2F1}>
                    <path d="M0,0 L4,11 L9,19" stroke="#451a03" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                  </g>
                </g>
                <path
                  d="M138,42 C142,35 162,34 176,38 C182,40 183,47 174,49 C160,51 142,50 138,42 Z"
                  fill="#78350f"
                />
                <path d="M172,39 L180,25 L191,27 C193,28 192,32 188,33 L177,36" fill="#78350f" />
                <path d="M179,25 L176,14 M178,19 L172,17 M182,25 L186,15" stroke="#b45309" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </g>

              {/* ==================== LEAD RUDOLPH (FOREGROUND, SCULPTED) ==================== */}
              <g ref={deer1Ref}>
                {/* Far legs */}
                <g transform="translate(177, 49)">
                  <g ref={deer1B2}>
                    <path d="M-2,0 L2,0 L-2,11 L-5,11 Z" fill="#451a03" />
                    <g transform="translate(-3.5, 11)" ref={deer1B2Shin}>
                      <path d="M-1.5,0 L1.5,0 L-3,10 L-5,10 Z" fill="#451a03" />
                    </g>
                  </g>
                </g>
                <g transform="translate(208, 48)">
                  <g ref={deer1F2}>
                    <path d="M-2,0 L2,0 L4,11 L1,11 Z" fill="#451a03" />
                    <g transform="translate(2.5, 11)" ref={deer1F2Shin}>
                      <path d="M-1.5,0 L1.5,0 L4,10 L2,10 Z" fill="#451a03" />
                    </g>
                  </g>
                </g>

                {/* Sculpted Torso, Haunches & Tail */}
                <path
                  d="M172,44 C174,36 196,35 212,39 C218,41 218,49 209,51 C194,53 175,52 172,44 Z"
                  fill="url(#deer-coat)"
                />
                <path d="M172,41 L165,37 L171,45 Z" fill="#fef3c7" />

                {/* Near legs (muscular tapered silhouette) */}
                <g transform="translate(180, 49)">
                  <g ref={deer1B1}>
                    <path d="M-3,0 L3,0 L-1,12 L-5,12 Z" fill="#78350f" />
                    <g transform="translate(-3, 12)" ref={deer1B1Shin}>
                      <path d="M-1.8,0 L1.8,0 L-3,10 L-5.5,10 Z" fill="#451a03" />
                    </g>
                  </g>
                </g>
                <g transform="translate(205, 48)">
                  <g ref={deer1F1}>
                    <path d="M-2.5,0 L2.5,0 L4,12 L0,12 Z" fill="#92400e" />
                    <g transform="translate(2, 12)" ref={deer1F1Shin}>
                      <path d="M-1.8,0 L1.8,0 L5,10 L2.5,10 Z" fill="#78350f" />
                    </g>
                  </g>
                </g>

                {/* Head, Neck, Antlers & Glowing Red Nose */}
                <g ref={deer1HeadRef}>
                  <path
                    d="M207,41 L215,25 L228,27 C231,28 230,33 226,34 L214,38 Z"
                    fill="url(#deer-coat)"
                  />
                  {/* Glowing Rudolph Nose */}
                  <circle cx="229" cy="29.5" r="5.5" fill="#ef4444" opacity="0.3" />
                  <circle cx="229" cy="29.5" r="2.8" fill="#ef4444" />
                  {/* Antlers */}
                  <path
                    d="M216,25 L213,13 M215,19 L209,16 M218,24 L224,13 M221,18 L227,16"
                    stroke="#d97706"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              </g>
            </svg>
          </div>
        </div>
      )}

      {/* ==================== DELIVERED GIFTS ON NOTICE BOARD ==================== */}
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none w-[150px] sm:w-[166px] h-[46px] sm:h-[52px] ${className}`}
      >
        <style>{`
          @keyframes giftsDrop {
            0% { opacity: 0; transform: translateY(-18px) scale(0.65); }
            65% { opacity: 1; transform: translateY(2px) scale(1.06); }
            100% { opacity: 1; transform: translateY(0px) scale(1); }
          }
          @keyframes merryPop {
            0% { opacity: 0; transform: translate(-50%, 6px) scale(0.85); }
            15% { opacity: 1; transform: translate(-50%, 0px) scale(1); }
            85% { opacity: 1; transform: translate(-50%, 0px) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -4px) scale(0.95); }
          }
          @keyframes giftSparkle {
            0%, 100% { opacity: 0.45; transform: scale(0.85); }
            50% { opacity: 1; transform: scale(1.15); }
          }
        `}</style>

        {effectivePhase === "delivering" && (
          <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-red-600 text-white text-[11px] font-bold px-3 py-1 shadow-lg border border-amber-300/80 animate-[merryPop_2.5s_ease-in-out_forwards]">
            Merry Christmas! 🎄🎁
          </div>
        )}

        {showGifts && (
          <svg
            viewBox="0 0 180 54"
            className="w-full h-full overflow-visible drop-shadow-[0_3px_6px_rgba(15,23,42,0.25)] animate-[giftsDrop_650ms_cubic-bezier(0.34,1.56,0.64,1)_forwards] motion-reduce:animate-none"
          >
            <ellipse cx="90" cy="49" rx="72" ry="4" fill="#64748b" opacity="0.28" />
            <path
              d="M16,47 C12,33 18,21 28,19 C36,17 43,25 41,47 Z"
              fill="#b91c1c"
              stroke="#7f1d1d"
              strokeWidth="1.2"
            />
            <path d="M23,19 L27,12 L33,19 Z" fill="#dc2626" />
            <path d="M22,20 Q28,22 33,20" stroke="#facc15" strokeWidth="2" fill="none" strokeLinecap="round" />

            <rect x="44" y="23" width="26" height="24" rx="2.5" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" />
            <rect x="54.5" y="23" width="5" height="24" fill="#ef4444" />
            <rect x="44" y="32.5" width="26" height="5" fill="#ef4444" />
            <path d="M57,23 C51,17 46,20 54,23 M57,23 C63,17 68,20 60,23" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" />

            <rect x="51" y="8" width="16" height="15" rx="2" fill="#f59e0b" stroke="#92400e" strokeWidth="1.1" />
            <rect x="57" y="8" width="4" height="15" fill="#ffffff" />
            <rect x="51" y="13.5" width="16" height="4" fill="#ffffff" />
            <path d="M59,8 C55,4 52,6 57,8 M59,8 C63,4 66,6 61,8" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

            <rect x="76" y="21" width="28" height="26" rx="2.5" fill="#e11d48" stroke="#881337" strokeWidth="1.2" />
            <rect x="87.5" y="21" width="5" height="26" fill="#fde047" />
            <rect x="76" y="31.5" width="28" height="5" fill="#fde047" />
            <path d="M90,21 C84,15 79,18 87,21 M90,21 C96,15 101,18 93,21" fill="none" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />

            <rect x="108" y="27" width="22" height="20" rx="2" fill="#0284c7" stroke="#0c4a6e" strokeWidth="1.1" />
            <rect x="117" y="27" width="4" height="20" fill="#ffffff" />
            <rect x="108" y="35" width="22" height="4" fill="#ffffff" />
            <path d="M119,27 C115,22 111,25 117,27 M119,27 C123,22 127,25 121,27" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

            <circle cx="38" cy="10" r="1.8" fill="#fde047" className="animate-[giftSparkle_2.6s_ease-in-out_infinite]" />
            <circle cx="132" cy="18" r="1.6" fill="#bae6fd" className="animate-[giftSparkle_3.1s_ease-in-out_infinite_0.6s]" />
          </svg>
        )}
      </div>
    </>
  );
}
