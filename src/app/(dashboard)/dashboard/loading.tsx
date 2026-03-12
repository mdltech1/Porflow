export default function DashboardLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-7 w-48 bg-white/5 rounded-xl" />
          <div className="h-4 w-64 bg-white/3 rounded-lg" />
        </div>
        <div className="h-9 w-36 bg-white/5 rounded-xl" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white/3 border border-white/6 rounded-2xl p-5 space-y-3">
            <div className="w-9 h-9 bg-white/5 rounded-xl" />
            <div className="h-7 w-16 bg-white/8 rounded-lg" />
            <div className="h-3 w-24 bg-white/4 rounded" />
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-4">
          <div className="h-4 w-32 bg-white/5 rounded-lg" />
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/5 shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-32 bg-white/8 rounded" />
                <div className="h-2.5 w-24 bg-white/4 rounded" />
              </div>
              <div className="h-5 w-14 bg-white/5 rounded-lg" />
            </div>
          ))}
        </div>
        <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
          <div className="h-4 w-32 bg-white/5 rounded-lg" />
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-3 w-20 bg-white/5 rounded" />
              <div className="flex-1 h-2 bg-white/5 rounded-full" />
              <div className="h-3 w-6 bg-white/3 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
