export default function AboutBbaLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading BBA Curriculum Guide"
      className="min-h-screen bg-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Mosaic Image Strip Skeleton */}
        <div className="flex gap-4 overflow-hidden select-none">
          <div className="flex-none w-[280px] sm:w-[360px] h-[200px] sm:h-[260px] rounded-2xl bg-slate-100 animate-pulse" />
          <div className="flex-none w-[160px] sm:w-[200px] h-[200px] sm:h-[260px] rounded-2xl bg-slate-100 animate-pulse" />
          <div className="flex-none w-[200px] sm:w-[240px] h-[200px] sm:h-[260px] rounded-2xl bg-slate-100 animate-pulse hidden sm:block" />
        </div>

        {/* Editorial Heading Skeleton */}
        <div className="space-y-4 pt-4">
          <div className="h-10 sm:h-12 w-4/5 rounded-xl bg-slate-100 animate-pulse" />
          <div className="space-y-2 max-w-3xl">
            <div className="h-4 w-full rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-11/12 rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-4/5 rounded bg-slate-100 animate-pulse" />
          </div>
        </div>

        {/* Stat badges skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <div className="h-20 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-20 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-20 rounded-2xl bg-slate-100 animate-pulse" />
          <div className="h-20 rounded-2xl bg-slate-100 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
