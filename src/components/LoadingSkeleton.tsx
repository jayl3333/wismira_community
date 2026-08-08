/** 通用骨架屏加载组件 — 文件路径: src/components/LoadingSkeleton.tsx */

type Props = { type?: "card" | "list" | "detail" | "table"; count?: number };

function SkeletonBlock({ className = "" }: { className?: string }) {
  return <div className={"animate-pulse rounded bg-gray-200 dark:bg-gray-700 " + className} />;
}

export default function LoadingSkeleton({ type = "card", count = 3 }: Props) {
  if (type === "card") {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-5 space-y-3">
            <SkeletonBlock className="h-40 w-full rounded-lg" />
            <SkeletonBlock className="h-5 w-3/4" />
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-2/3" />
            <div className="flex gap-2 pt-2">
              <SkeletonBlock className="h-6 w-16 rounded-full" />
              <SkeletonBlock className="h-6 w-12 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (type === "list") {
    return (
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 rounded-card border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
            <SkeletonBlock className="h-10 w-10 rounded-lg shrink-0" />
            <div className="flex-1 space-y-2">
              <SkeletonBlock className="h-4 w-2/3" />
              <SkeletonBlock className="h-3 w-1/2" />
            </div>
            <SkeletonBlock className="h-8 w-16 rounded-full" />
          </div>
        ))}
      </div>
    );
  }
  if (type === "detail") {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <SkeletonBlock className="h-64 w-full rounded-xl" />
        <SkeletonBlock className="h-8 w-2/3" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-3/4" />
        <div className="space-y-2 pt-4">
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-5/6" />
        </div>
      </div>
    );
  }
  if (type === "table") {
    return (
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <SkeletonBlock className="h-10 w-full rounded-none" />
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-3 border-b border-gray-50 dark:border-gray-800">
            <SkeletonBlock className="h-8 w-8 rounded-lg shrink-0" />
            <SkeletonBlock className="h-4 flex-1" />
            <SkeletonBlock className="h-4 w-16" />
            <SkeletonBlock className="h-4 w-20" />
          </div>
        ))}
      </div>
    );
  }
  return null;
}
