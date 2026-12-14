"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const SPRITE_SIZE = 32;

function createFlakeSprite(isDark) {
  const offscreen = document.createElement("canvas");
  offscreen.width = SPRITE_SIZE;
  offscreen.height = SPRITE_SIZE;
  const octx = offscreen.getContext("2d");
  if (!octx) return offscreen;

  const half = SPRITE_SIZE / 2;
  const grad = octx.createRadialGradient(half, half, 0, half, half, half);

  if (isDark) {
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.45, "rgba(235, 244, 255, 0.8)");
    grad.addColorStop(0.76, "rgba(210, 228, 255, 0.28)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  } else {
    // Crisp white core with cool icy-blue halo so flakes read clearly on both white cards and dark hero sections
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.46, "rgba(198, 224, 252, 0.8)");
    grad.addColorStop(0.76, "rgba(148, 185, 228, 0.34)");
    grad.addColorStop(1, "rgba(148, 185, 228, 0)");
  }

  octx.fillStyle = grad;
  octx.beginPath();
  octx.arc(half, half, half, 0, Math.PI * 2);
  octx.fill();

  return offscreen;
}

function isDarkThemeActive() {
  const root = document.documentElement;
  return (
    root.getAttribute("data-theme") === "dark" ||
    root.classList.contains("dark")
  );
}

function spawnFlake(width, height, randomY = false) {
  const depthRoll = Math.random();
  // 0 = far, 1 = mid, 2 = near
  const layer = depthRoll < 0.45 ? 0 : depthRoll < 0.83 ? 1 : 2;

  const radius =
    layer === 0
      ? 1.7 + Math.random() * 1.3
      : layer === 1
      ? 2.9 + Math.random() * 1.9
      : 5.0 + Math.random() * 2.5;

  // Pixels per second (delta-time normalized for 60Hz/120Hz/144Hz consistency)
  const speedY =
    layer === 0
      ? 24 + Math.random() * 14
      : layer === 1
      ? 42 + Math.random() * 20
      : 66 + Math.random() * 26;

  const alpha =
    layer === 0
      ? 0.38 + Math.random() * 0.22
      : layer === 1
      ? 0.62 + Math.random() * 0.24
      : 0.78 + Math.random() * 0.18;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius * 2 - Math.random() * 40,
    radius,
    speedY,
    driftX: (Math.random() - 0.5) * 10,
    swayAmp: layer === 0 ? 8 : layer === 1 ? 15 : 22,
    swayFreq: 0.7 + Math.random() * 1.1,
    phase: Math.random() * Math.PI * 2,
    alpha,
    windFactor: layer === 0 ? 0.55 : layer === 1 ? 0.9 : 1.25,
  };
}

/**
 * Snowfall
 * Realistic, delta-time-synchronized 3-layer canvas snowfall overlay.
 * Temporary seasonal effect (December).
 */
export function Snowfall() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let flakes = [];
    let sprite = createFlakeSprite(isDarkThemeActive());
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const getTargetCount = (w) => {
      if (w < 640) return 42;
      if (w < 1024) return 75;
      return Math.min(120, Math.round(w / 13));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.5 : 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () =>
          spawnFlake(width, height, true)
        );
      } else if (flakes.length < target) {
        while (flakes.length < target) {
          flakes.push(spawnFlake(width, height, true));
        }
      } else if (flakes.length > target) {
        flakes.length = target;
      }
    };

    const renderFrame = (now) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      // Clamp dt to prevent big jumps after tab switches or frame stalls
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      // Gentle multi-frequency global wind breeze (px/sec)
      const globalWind =
        Math.sin(elapsed * 0.24) * 14 + Math.sin(elapsed * 0.57) * 6;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq * dt;
        f.y += f.speedY * dt;
        f.x +=
          (f.driftX +
            Math.sin(f.phase) * f.swayAmp +
            globalWind * f.windFactor) *
          dt;

        if (f.y > height + f.radius * 2) {
          flakes[i] = spawnFlake(width, height, false);
          continue;
        }
        if (f.x > width + f.radius * 2) {
          f.x = -f.radius * 2;
        } else if (f.x < -f.radius * 2) {
          f.x = width + f.radius * 2;
        }

        const diameter = f.radius * 2;
        ctx.globalAlpha = f.alpha;
        ctx.drawImage(
          sprite,
          f.x - f.radius,
          f.y - f.radius,
          diameter,
          diameter
        );
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(renderFrame);
    };

    const themeObserver = new MutationObserver(() => {
      sprite = createFlakeSprite(isDarkThemeActive());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    const handleVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
        if (!rafId) {
          rafId = requestAnimationFrame(renderFrame);
        }
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      themeObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
