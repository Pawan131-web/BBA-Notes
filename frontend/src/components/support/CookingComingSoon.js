"use client";

import React, { useEffect, useRef } from "react";
import { FrostedGlassOverlay } from "@/components/fx";

function FrozenFriesFrame() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = "/support/loading-fries-transparent.webp";
    img.onload = () => {
      canvas.width = img.naturalWidth || 190;
      canvas.height = img.naturalHeight || 310;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={190}
      height={310}
      aria-label="Frozen fries mascot"
      className="w-24 sm:w-28 md:w-32 h-auto select-none pointer-events-none brightness-95 saturate-[0.65] hue-rotate-[185deg] drop-shadow-[0_0_18px_rgba(125,211,252,0.5)]"
    />
  );
}

/**
 * CookingComingSoon
 * Pixel-accurate, art-directed dark-aesthetic adaptation of "This site is cooking":
 * - Deep midnight slate backdrop (#0A0F1D / #0B132B) with luminous aurora glow (rose & cyan).
 * - Animated chips mascot "cooking" above the headline.
 * - Floating blurred 3D glowing teal star on the bottom-left.
 * - Floating blurred 3D glowing coral pointer on the bottom-right.
 * - Elegant serif typography "This site is cooking." (luminous white + coral) with hand-drawn coral doodle underline.
 * - "Because let's be honest: your project can't sit on 'coming soon'."
 * - "Meanwhile, let's connect:" with social media icons.
 */
export default function CookingComingSoon() {
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] flex flex-col justify-center items-center overflow-hidden font-sans select-none px-4 py-12 sm:py-16 bg-[#071224] text-slate-100">
      {/* Temporary December Crystalline Corner Frost */}
      <FrostedGlassOverlay intensity="heavy" />

      {/* 1. Deep Atmospheric Frozen Winter Canvas */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-[#061020] via-[#091930] to-[#0f2744]" />

      {/* Top-Left Glowing Glacial Ice Aurora */}
      <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-gradient-to-br from-[#38BDF8]/25 via-[#0284C7]/14 to-transparent blur-3xl -z-10 pointer-events-none" />

      {/* Top-Right Glowing Sky Cyan / Frost Aurora */}
      <div className="absolute -top-20 -right-20 w-[540px] h-[540px] rounded-full bg-gradient-to-bl from-[#7DD3FC]/25 via-[#0EA5E9]/14 to-transparent blur-3xl -z-10 pointer-events-none" />

      {/* Bottom-Left Glowing Deep Cyan Aurora */}
      <div className="absolute -bottom-24 -left-20 w-[560px] h-[560px] rounded-full bg-gradient-to-tr from-[#38BDF8]/22 via-[#0369A1]/15 to-transparent blur-3xl -z-10 pointer-events-none" />

      {/* Bottom-Right Glowing Ice Blue Aurora */}
      <div className="absolute -bottom-24 -right-24 w-[560px] h-[560px] rounded-full bg-gradient-to-tl from-[#BAE6FD]/20 via-[#0284C7]/15 to-transparent blur-3xl -z-10 pointer-events-none" />

      {/* Subtle Central Ambient Frost Glow */}
      <div className="absolute inset-0 [background:radial-gradient(circle_at_center,rgba(125,211,252,0.09)_0%,rgba(56,189,248,0.04)_40%,transparent_75%)] -z-10 pointer-events-none" />

      {/* 2. Floating Blurred 3D Foreground Elements */}
      {/* Bottom-Left Blurred 3D Spiked Star in Glowing Deep Teal */}
      <div className="absolute bottom-6 sm:bottom-10 left-2 sm:left-10 -z-10 pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          className="w-44 h-44 sm:w-60 sm:h-60 text-[#14B8A6] fill-current transform -rotate-12 transition-transform duration-1000 ease-in-out hover:rotate-0"
          style={{
            filter: "blur(22px) drop-shadow(0 0 35px rgba(20,184,166,0.45))",
          }}
          aria-hidden="true"
        >
          {/* 12-point spiked star */}
          <polygon points="50,2 62,34 96,22 74,48 98,72 64,64 50,98 36,64 2,72 26,48 4,22 38,34" />
        </svg>
      </div>

      {/* Bottom-Right Blurred 3D Pointer Cursor in Glowing Ice Blue */}
      <div className="absolute bottom-8 sm:bottom-12 right-2 sm:right-12 -z-10 pointer-events-none">
        <svg
          viewBox="0 0 100 100"
          className="w-40 h-40 sm:w-56 sm:h-56 text-[#38BDF8] fill-current transform -rotate-12 transition-transform duration-1000 ease-in-out hover:rotate-0"
          style={{
            filter: "blur(20px) drop-shadow(0 0 35px rgba(56,189,248,0.45))",
          }}
          aria-hidden="true"
        >
          {/* 3D Pointer Cursor Arrow */}
          <path d="M15,10 L82,56 L50,60 L64,92 L46,98 L32,66 L16,80 Z" />
        </svg>
      </div>

      {/* 3. Main Center Content Container */}
      <div className="relative z-10 w-full max-w-2xl flex flex-col items-center text-center px-4">
        {/* Frozen Chips Mascot (literally frozen solid—stopped moving with snow on top!) */}
        <div className="mb-5 sm:mb-7 flex items-center justify-center relative">
          <div className="absolute inset-0 w-32 h-32 bg-sky-400/25 rounded-full blur-xl -z-10 pointer-events-none" />
          <div className="relative inline-flex items-center justify-center">
            {/* Static frozen canvas snapshot (100% still!) with icy frost tint */}
            <FrozenFriesFrame />
          </div>
        </div>

        {/* Main Title: "This site is [cooking.] freezing." */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white font-['Playfair_Display',serif] leading-tight sm:leading-none">
          <span>This site is </span>
          <span className="relative inline-block text-slate-400/70 line-through decoration-[#38BDF8] decoration-4 mx-1.5 font-['Playfair_Display',serif]">
            cooking.
          </span>{" "}
          <span className="relative inline-block text-[#7DD3FC] font-['Playfair_Display',serif] drop-shadow-[0_0_18px_rgba(56,189,248,0.45)]">
            freezing.
            {/* Hand-drawn icy underline beneath "freezing." */}
            <svg
              className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-3 sm:h-4 text-[#7DD3FC] overflow-visible pointer-events-none"
              viewBox="0 0 160 16"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 4 8 C 45 16, 115 16, 156 8"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subhead Paragraphs */}
        <div className="mt-6 sm:mt-8 space-y-1 text-xs sm:text-sm md:text-base text-sky-100/85 font-medium leading-relaxed max-w-lg">
          <p className="text-sky-200 font-semibold">Can&apos;t cook in this freezing cold! 🥶❄️</p>
          <p>Trying to warm up the kitchen behind the scenes—stay cozy!</p>
        </div>

        {/* 4. Supporting Quote */}
        <div className="mt-10 sm:mt-14 text-center text-xs sm:text-sm text-sky-100/85 font-medium leading-relaxed">
          <p>Because let&apos;s be honest:</p>
          <p className="font-semibold text-white mt-0.5">
            your fries can&apos;t sit frozen on &ldquo;coming soon&rdquo;.
          </p>

          {/* Small Ice Blue Accent Dash */}
          <div className="w-8 h-0.5 bg-[#38BDF8] rounded-full mx-auto mt-4 mb-5 shadow-[0_0_8px_rgba(56,189,248,0.65)]" />
        </div>

        {/* 5. Social Connect Footer */}
        <div className="flex items-center justify-center gap-3 text-xs sm:text-sm font-semibold text-slate-300">
          <span className="text-slate-400">Meanwhile, let&apos;s connect:</span>

          <div className="flex items-center gap-2 text-slate-200">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/bbaeasynotes/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="p-1.5 rounded-lg hover:text-[#FA7268] hover:bg-white/10 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/bba.easy.notes/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="p-1.5 rounded-lg hover:text-[#FA7268] hover:bg-white/10 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@BBAEasyNotes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="p-1.5 rounded-lg hover:text-[#FA7268] hover:bg-white/10 transition-all hover:scale-110 active:scale-95 cursor-pointer"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* Telegram (Kept in design, not linked to anywhere) */}
            <span
              aria-label="Telegram (Coming soon)"
              title="Telegram (Coming soon)"
              className="p-1.5 rounded-lg text-slate-500 cursor-default select-none opacity-80"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
