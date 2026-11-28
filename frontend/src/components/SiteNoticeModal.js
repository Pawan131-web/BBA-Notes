"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, AlertCircle, Mail, ArrowRight } from "lucide-react";

const STORAGE_KEY = "bba_beta_notice_dismissed";

export default function SiteNoticeModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const dismissed = sessionStorage.getItem(STORAGE_KEY);
      if (!dismissed) {
        // Small delay so page renders first, preventing jarring popup flash
        const t = setTimeout(() => setIsOpen(true), 400);
        return () => clearTimeout(t);
      }
    } catch {
      // If sessionStorage fails (e.g. private mode restrictions), fallback gracefully
      setIsOpen(true);
    }
  }, []);

  const handleDismiss = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignored
    }
    setIsOpen(false);
  }, []);

  // Listen for Escape key to close modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleDismiss]);

  if (!isMounted || !isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-notice-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
    >
      {/* Translucent Soft Backdrop */}
      <div
        onClick={handleDismiss}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Clean White Card Modal (About Us Aesthetic) */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden z-10 transition-all transform animate-in zoom-in-95 duration-200 my-auto">
        
        {/* Close "✕" Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close notice and continue to site"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top Feature Image Banner */}
        <div className="relative h-36 sm:h-44 w-full bg-slate-900 overflow-hidden">
          <Image
            src="/images/creator/creator-workspace.jpg"
            alt="BBA Easy Notes Platform"
            fill
            priority
            className="object-cover object-center opacity-85"
            sizes="(max-width: 640px) 100vw, 512px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

          {/* Development Status Badge */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-200 border border-amber-400/30 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Under Active Development · Beta
            </span>
            <span className="text-[11px] text-white/70 font-medium">BBA Easy Notes</span>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-4 text-slate-800">
          <div>
            <h2
              id="site-notice-title"
              className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2"
            >
              <span>Welcome to BBA Easy Notes!</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              We are actively building, updating, and polishing the platform to bring you the best possible BBA study hub in Nepal.
            </p>
          </div>

          {/* Simple Warning / Notice Box */}
          <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 p-3.5 space-y-1.5 text-xs text-amber-950">
            <div className="flex items-center gap-2 font-bold text-amber-900 text-xs">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Please Note (Pardon Our Dust)</span>
            </div>
            <p className="leading-relaxed pl-6 text-[12px] text-amber-900/90">
              You can freely browse all available <strong>chapter notes, syllabus outlines, and past exam papers</strong>. However, because new content is being uploaded daily, you may encounter occasional bugs, formatting quirks, or sections that are still being written. Please bear with us patiently!
            </p>
          </div>

          {/* Help Us Improve / Feedback Message */}
          <div className="text-xs text-slate-600 leading-relaxed">
            <p>
              Spot something wrong, an inaccurate formula, or a broken page? Please report it to our team so we can correct it right away:
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
              <a
                href="mailto:contact.us@bbaeasynotes.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>contact.us@bbaeasynotes.com</span>
              </a>
              <a
                href="mailto:bbaeasynotess@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>bbaeasynotess@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
            <Link
              href="/about-us"
              onClick={handleDismiss}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors order-2 sm:order-1"
            >
              Read our mission &rarr;
            </Link>

            <button
              type="button"
              onClick={handleDismiss}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-98 text-white text-xs sm:text-sm font-bold transition-all shadow-sm cursor-pointer order-1 sm:order-2"
            >
              <span>Continue to Site</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
