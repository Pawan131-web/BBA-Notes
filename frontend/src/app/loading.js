export default function RootLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page"
      className="min-h-[75vh] w-full bg-white flex flex-col justify-start py-8 sm:py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full max-w-5xl mx-auto space-y-6">
        {/* Top breadcrumb / badge skeleton */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-md bg-slate-100 animate-pulse" />
          <div className="h-4 w-32 rounded bg-slate-100 animate-pulse" />
        </div>

        {/* Header / Hero Title skeleton */}
        <div className="space-y-3 pt-2">
          <div className="h-8 sm:h-10 w-3/4 rounded-xl bg-slate-100 animate-pulse" />
          <div className="h-4 sm:h-5 w-1/2 rounded-lg bg-slate-100/80 animate-pulse" />
        </div>

        {/* Feature Banner skeleton */}
        <div className="h-44 sm:h-64 w-full rounded-2xl sm:rounded-3xl bg-slate-100 animate-pulse" />

        {/* Content grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
          <div className="h-36 rounded-2xl bg-slate-100/90 animate-pulse" />
          <div className="h-36 rounded-2xl bg-slate-100/90 animate-pulse" />
          <div className="h-36 rounded-2xl bg-slate-100/90 animate-pulse hidden lg:block" />
        </div>
      </div>
    </div>
  );
}
