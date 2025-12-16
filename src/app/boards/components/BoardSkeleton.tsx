"use client";

// Full page skeleton (used when no board is selected at all)
export default function BoardSkeleton() {
  return (
    <div className="flex-1 flex flex-col animate-pulse">
      {/* Header Skeleton */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50">
        <div className="flex items-center gap-6">
          {/* Selectors */}
          <div className="flex items-center gap-3">
            <div className="w-[200px] h-10 rounded-xl bg-gray-200 dark:bg-gray-700" />
            <div className="w-[180px] h-10 rounded-xl bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Title */}
          <div className="flex items-center gap-4 pr-4 border-r border-gray-200 dark:border-gray-700">
            <div>
              <div className="w-32 h-6 rounded bg-gray-200 dark:bg-gray-700 mb-2" />
              <div className="w-24 h-3 rounded bg-gray-100 dark:bg-gray-800" />
            </div>
            <div className="w-12 h-6 rounded-full bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Avatars */}
          <div className="flex items-center pr-4 border-r border-gray-200 dark:border-gray-700">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-900"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <div className="w-[200px] h-9 rounded-xl bg-gray-200 dark:bg-gray-700" />
          <div className="w-20 h-9 rounded-xl bg-gray-200 dark:bg-gray-700" />
          <div className="w-20 h-9 rounded-xl bg-gray-200 dark:bg-gray-700" />
          <div className="w-9 h-9 rounded-xl bg-gray-200 dark:bg-gray-700" />
          <div className="w-28 h-9 rounded-xl bg-gradient-to-r from-indigo-200 to-purple-200 dark:from-indigo-800 dark:to-purple-800" />
        </div>
      </div>

      <BoardContentSkeleton />
    </div>
  );
}

// Content-only skeleton (used when header is already shown)
export function BoardContentSkeleton() {
  return (
    <div className="flex-1 flex flex-col animate-pulse bg-gray-50/50 dark:bg-gray-900/50">
      {/* AI Insights Bar Skeleton */}
      <div className="px-6 py-3 bg-gradient-to-r from-violet-50/50 to-indigo-50/50 dark:from-violet-900/10 dark:to-indigo-900/10 border-b border-violet-200/30 dark:border-violet-700/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-200 dark:bg-violet-800" />
              <div className="w-24 h-4 rounded bg-violet-200 dark:bg-violet-800" />
            </div>
            <div className="h-4 w-px bg-violet-200 dark:bg-violet-700" />
            <div className="flex items-center gap-4">
              <div className="w-28 h-3 rounded bg-violet-100 dark:bg-violet-900" />
              <div className="w-24 h-3 rounded bg-violet-100 dark:bg-violet-900" />
            </div>
          </div>
          <div className="w-16 h-6 rounded bg-violet-200 dark:bg-violet-800" />
        </div>
      </div>

      {/* Columns Skeleton */}
      <div className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-5">
          {[1, 2, 3].map((colIndex) => (
            <ColumnSkeleton
              key={colIndex}
              cardCount={colIndex === 1 ? 3 : colIndex === 2 ? 2 : 1}
            />
          ))}

          {/* Add Column Button Skeleton */}
          <div className="w-80 shrink-0 h-32 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-white/30 dark:bg-gray-800/30" />
        </div>
      </div>
    </div>
  );
}

function ColumnSkeleton({ cardCount = 2 }: { cardCount?: number }) {
  return (
    <div className="w-80 shrink-0 rounded-2xl border border-gray-200/60 dark:border-gray-700/40 bg-gray-50/50 dark:bg-gray-900/30">
      {/* Header Gradient */}
      <div className="h-1 rounded-t-2xl bg-gradient-to-r from-gray-300 to-gray-200 dark:from-gray-700 dark:to-gray-600" />

      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200/30 dark:border-gray-700/30">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-gray-600" />
          <div className="w-20 h-4 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="w-6 h-5 rounded-full bg-gray-100 dark:bg-gray-800" />
        </div>
        <div className="flex items-center gap-1">
          <div className="w-7 h-7 rounded-lg bg-gray-200 dark:bg-gray-700" />
          <div className="w-7 h-7 rounded-lg bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>

      {/* Cards */}
      <div className="p-3 space-y-3">
        {Array.from({ length: cardCount }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}

function CardSkeleton() {
  return (
    <div className="p-4 rounded-xl border border-gray-200/60 dark:border-gray-700/40 bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="w-12 h-5 rounded-full bg-gray-200 dark:bg-gray-700" />
        <div className="w-4 h-4 rounded bg-gray-100 dark:bg-gray-800" />
      </div>

      {/* Title */}
      <div className="space-y-2 mb-3">
        <div className="w-full h-4 rounded bg-gray-200 dark:bg-gray-700" />
        <div className="w-3/4 h-4 rounded bg-gray-100 dark:bg-gray-800" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800"
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div className="w-12 h-3 rounded bg-gray-100 dark:bg-gray-800" />
          <div className="w-8 h-3 rounded bg-gray-100 dark:bg-gray-800" />
        </div>
      </div>
    </div>
  );
}
