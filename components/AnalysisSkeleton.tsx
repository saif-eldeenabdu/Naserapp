"use client";

export default function AnalysisSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      {/* Gauge skeleton */}
      <div className="flex items-center gap-5 rounded-xl bg-zinc-800/60 p-5 ring-1 ring-zinc-700/30">
        <div className="h-24 w-24 shrink-0 rounded-full bg-zinc-700/50" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-16 rounded bg-zinc-700/50" />
          <div className="h-7 w-28 rounded bg-zinc-700/50" />
          <div className="h-3 w-40 rounded bg-zinc-700/50" />
        </div>
      </div>

      {/* Summary skeleton */}
      <div className="rounded-xl bg-zinc-800/40 p-4 ring-1 ring-zinc-700/30">
        <div className="mb-3 h-3 w-16 rounded bg-zinc-700/50" />
        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-zinc-700/40" />
          <div className="h-3 w-4/5 rounded bg-zinc-700/40" />
          <div className="h-3 w-3/5 rounded bg-zinc-700/40" />
        </div>
      </div>

      {/* Affiliations skeleton */}
      <div className="rounded-xl bg-zinc-800/40 p-4 ring-1 ring-zinc-700/30">
        <div className="mb-3 h-3 w-28 rounded bg-zinc-700/50" />
        <div className="flex flex-wrap gap-2">
          {[80, 120, 100].map((w, i) => (
            <div
              key={i}
              className="h-6 rounded-full bg-zinc-700/40"
              style={{ width: w }}
            />
          ))}
        </div>
      </div>

      {/* Detail cards skeleton */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="rounded-xl bg-zinc-800/40 p-4 ring-1 ring-zinc-700/30"
          >
            <div className="mb-3 h-3 w-24 rounded bg-zinc-700/50" />
            <div className="space-y-2">
              <div className="h-3 w-full rounded bg-zinc-700/40" />
              <div className="h-3 w-4/5 rounded bg-zinc-700/40" />
              <div className="h-3 w-2/3 rounded bg-zinc-700/40" />
            </div>
          </div>
        ))}
      </div>

      {/* Processing indicator */}
      <div className="flex items-center justify-center gap-3 py-2">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full bg-violet-500"
              style={{
                animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
        <p className="text-xs text-zinc-500">AI is analyzing the source...</p>
      </div>
      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
