export default function AnalyticsLoading() {
  return (
    <div className="space-y-5 animate-pulse">
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white/3 border border-white/6 rounded-2xl p-5 space-y-3">
            <div className="w-9 h-9 bg-white/5 rounded-xl" />
            <div className="h-7 w-16 bg-white/8 rounded-lg" />
            <div className="h-3 w-20 bg-white/4 rounded" />
          </div>
        ))}
      </div>
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6">
        <div className="h-4 w-40 bg-white/5 rounded mb-6" />
        <div className="h-48 bg-white/3 rounded-xl" />
      </div>
      <div className="bg-white/3 border border-white/6 rounded-2xl p-6 space-y-3">
        <div className="h-4 w-24 bg-white/5 rounded" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-3 w-20 bg-white/5 rounded" />
            <div className="flex-1 h-1.5 bg-white/5 rounded-full" />
            <div className="h-3 w-6 bg-white/3 rounded" />
          </div>
        ))}
      </div>
    </div>
  )
}
