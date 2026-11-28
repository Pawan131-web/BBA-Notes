export default function UniversitiesLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading universities"
      className="min-h-screen bg-white py-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="h-10 w-72 mx-auto rounded-xl bg-slate-100 animate-pulse" />
          <div className="h-4 w-96 max-w-full mx-auto rounded bg-slate-100/80 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="h-72 rounded-3xl bg-slate-100 animate-pulse" />
          <div className="h-72 rounded-3xl bg-slate-100 animate-pulse" />
          <div className="h-72 rounded-3xl bg-slate-100 animate-pulse hidden lg:block" />
        </div>
      </div>
    </div>
  );
}
