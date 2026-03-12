export default function ProjectsLoading() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex justify-end">
        <div className="h-9 w-36 bg-white/5 rounded-xl" />
      </div>
      {[...Array(3)].map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 bg-white/3 border border-white/6 rounded-2xl">
          <div className="w-4 h-4 bg-white/5 rounded shrink-0" />
          <div className="w-12 h-12 bg-white/5 rounded-xl shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-40 bg-white/8 rounded-lg" />
            <div className="h-3 w-64 bg-white/4 rounded" />
            <div className="flex gap-1.5">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="h-5 w-16 bg-white/5 rounded-md" />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
