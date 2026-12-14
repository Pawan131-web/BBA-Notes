"use client";

import React from "react";
import Link from "next/link";
import BuildingAnimation from "./BuildingAnimation";
import { SnowCap, FrostedGlassOverlay } from "@/components/fx";

/**
 * CommunityClient
 * Temporary December winter edition:
 * Rich winter-twilight snowed-in construction site with distant snowy peaks,
 * deep rolling snowdrifts, and a frosted glass signboard.
 */
export default function CommunityClient() {
  return (
    <div className="relative w-full text-white flex flex-col justify-center min-h-[calc(100vh-140px)] py-12 sm:py-16 px-4 sm:px-8 lg:px-12 overflow-hidden select-none">
      {/* Crystalline corner frost across the winter twilight sky */}
      <FrostedGlassOverlay intensity="strong" />

      {/* Distant Snow-Capped Mountains & Deep Rolling Snowdrifts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-44 sm:h-56 z-0"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="w-full h-full block"
        >
          {/* Distant twilight mountain silhouettes */}
          <path
            d="M0,150 L180,68 L340,132 L540,48 L760,126 L980,54 L1200,122 L1360,72 L1440,110 L1440,220 L0,220 Z"
            fill="#1e3a5f"
            opacity="0.65"
          />
          {/* Mid snowbank */}
          <path
            d="M0,145 C200,98 410,165 650,122 C890,82 1100,152 1310,115 C1380,104 1415,118 1440,130 L1440,220 L0,220 Z"
            fill="#bfdbfe"
            opacity="0.45"
          />
          {/* Deep foreground snow */}
          <path
            d="M0,164 C210,118 430,182 690,142 C920,106 1130,174 1330,136 C1385,126 1420,138 1440,152 L1440,220 L0,220 Z"
            fill="#f1f5f9"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center my-auto">
        {/* Left Column: Frosted Glass Winter Signboard (5 cols) */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden bg-[#0c1e38]/75 backdrop-blur-xl border border-sky-200/45 p-6 sm:p-8 shadow-[0_24px_60px_rgba(2,6,23,0.55),inset_0_1px_2px_rgba(255,255,255,0.35)] text-center lg:text-left space-y-5">
            <SnowCap variant="card" className="z-20" />
            <FrostedGlassOverlay intensity="strong" className="z-10" />

            {/* Tag */}
            <div className="relative z-20 pt-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-sky-400/15 text-sky-200 border border-sky-300/35">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-300 animate-pulse" />
                BBA Community • Snowed In ❄️
              </span>
            </div>

            {/* Heading */}
            <h1 className="relative z-20 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
              A space built for BBA students.
            </h1>

            {/* Short Description */}
            <p className="relative z-20 text-base sm:text-lg text-sky-100/85 leading-relaxed font-normal max-w-lg mx-auto lg:mx-0">
              A dedicated place for BBA students across Nepal to ask questions, discuss semester coursework, share helpful notes, and learn together.
            </p>

            {/* Winter struggle status & notes link */}
            <div className="relative z-20 pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 text-sm">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-100 bg-white/10 px-3.5 py-2 rounded-xl border border-white/20 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400" />
                </span>
                Crew braving the blizzard! 🥶🔥
              </span>

              <Link
                href="/notes"
                className="winter-frost-solid-btn inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-transform hover:scale-105"
              >
                Browse study notes &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Action Building Animation in Deep Snow (7 cols) */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end w-full">
          <BuildingAnimation className="w-full" />
        </div>
      </div>
    </div>
  );
}
