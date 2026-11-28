"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { PU_GENERAL_SYLLABUS, PU_FINANCE_SYLLABUS } from "@/data/puSyllabusData";
import { BookOpen, Sparkles, ArrowRight, CheckCircle2, Search, Filter } from "lucide-react";

export default function PuSyllabusView({ selectedSemester, searchQuery = "" }) {
  const [activeProgram, setActiveProgram] = useState("general"); // 'general' | 'finance'

  const activeCatalog = activeProgram === "general" ? PU_GENERAL_SYLLABUS : PU_FINANCE_SYLLABUS;

  // Filter by semester if selected
  const filteredBySemester = useMemo(() => {
    if (!selectedSemester) return activeCatalog;
    return activeCatalog.filter((sem) => String(sem.semester) === String(selectedSemester));
  }, [activeCatalog, selectedSemester]);

  // Filter by search query if present
  const filteredData = useMemo(() => {
    const q = (searchQuery || "").trim().toLowerCase();
    if (!q) return filteredBySemester;

    return filteredBySemester
      .map((sem) => {
        const matchingCourses = sem.courses.filter(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q) ||
            c.type.toLowerCase().includes(q)
        );
        if (matchingCourses.length === 0 && !sem.name.toLowerCase().includes(q)) {
          return null;
        }
        return {
          ...sem,
          courses: matchingCourses.length > 0 ? matchingCourses : sem.courses,
        };
      })
      .filter(Boolean);
  }, [filteredBySemester, searchQuery]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* ========================================================================= */}
      {/* 1. EDITORIAL NOTICE & LIBRARY LINK BANNER                                 */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#12264F] to-[#1E3A75] text-white p-6 sm:p-7 shadow-lg border border-blue-900/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow/20 text-yellow text-xs font-bold border border-yellow/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pokhara University BBA Curriculum</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Official Course Structure & Syllabus Outline
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Full unit-by-unit detailed syllabus breakdowns for Pokhara University are currently in preparation.
              Below is the official 8-semester course framework. You can explore available Pokhara University study notes, lecture slides, and past materials in our Library.
            </p>
          </div>

          <div className="shrink-0 flex items-center">
            <Link
              href="/notes?university=pokhara-university"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow hover:bg-[#e0a726] text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-[1.02] active:scale-95"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explore PU Notes in Library</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Subtle Decorative Pattern */}
        <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/5 pointer-events-none blur-xl" />
      </div>

      {/* ========================================================================= */}
      {/* 2. PROGRAM SELECTION TABS (General BBA vs Finance)                        */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200/80">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200/80 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setActiveProgram("general")}
            className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeProgram === "general"
                ? "bg-[#12264F] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            BBA General (Regular) · 126 Cr.
          </button>
          <button
            type="button"
            onClick={() => setActiveProgram("finance")}
            className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeProgram === "finance"
                ? "bg-[#12264F] text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
            }`}
          >
            BBA Finance (Specialization)
          </button>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Showing <span className="font-bold text-slate-900">{filteredData.length}</span> of 8 semesters
          {selectedSemester ? ` (Filtered: Semester ${selectedSemester})` : ""}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. SEMESTER-BY-SEMESTER WRITTEN SYLLABUS CARDS                           */}
      {/* ========================================================================= */}
      {filteredData.length === 0 ? (
        <div className="p-10 rounded-2xl border border-slate-200 bg-white text-center">
          <p className="text-sm font-semibold text-slate-600">
            No courses match the current filter or search query.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredData.map((sem) => (
            <div
              key={sem.semester}
              className="rounded-2xl border border-slate-200/90 bg-white shadow-xs overflow-hidden transition-all hover:shadow-md hover:border-slate-300"
            >
              {/* Semester Card Header */}
              <div className="px-5 py-4 bg-slate-50/80 border-b border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#12264F] text-white text-xs font-black flex items-center justify-center">
                    {sem.semester}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {sem.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-medium">
                      Pokhara University Faculty of Management Studies
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    {sem.totalCredits} Credit Hours
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {sem.courses.length} Courses
                  </span>
                </div>
              </div>

              {/* Course Outline Table / List */}
              <div className="divide-y divide-slate-100">
                {sem.courses.map((course, idx) => {
                  const isPracticum = course.type.toLowerCase().includes("practicum");
                  const isFinanceSpecial = course.type.toLowerCase().includes("finance");
                  const isProject = course.type.toLowerCase().includes("project") || course.type.toLowerCase().includes("internship");

                  return (
                    <div
                      key={course.code + idx}
                      className="px-5 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-slate-50/50 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3">
                        {/* Course Code Mono Badge */}
                        <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800 font-mono text-xs font-bold tracking-tight shrink-0">
                          {course.code}
                        </span>

                        {/* Course Name */}
                        <div>
                          <p className="text-sm font-bold text-slate-900 leading-snug">
                            {course.name}
                          </p>
                        </div>
                      </div>

                      {/* Course Metadata (Credits & Type) */}
                      <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
                        {/* Course Type Badge */}
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            isFinanceSpecial
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : isPracticum
                              ? "bg-cyan-50 text-cyan-800 border-cyan-200"
                              : isProject
                              ? "bg-purple-50 text-purple-800 border-purple-200"
                              : "bg-slate-100 text-slate-600 border-slate-200"
                          }`}
                        >
                          {course.type}
                        </span>

                        {/* Credit Badge */}
                        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200">
                          {course.credits} Cr.
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
