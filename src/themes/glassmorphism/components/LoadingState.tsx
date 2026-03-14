import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-2xl backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl shadow-purple-500/5 p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
              <div className="flex gap-2">
                <Skeleton className="h-5 w-16 rounded-xl bg-purple-100/50" />
              </div>
              <Skeleton className="h-5 w-2/3 rounded-xl bg-purple-100/40" />
              <Skeleton className="h-4 w-full rounded-xl bg-purple-50/40" />
              <div className="flex gap-3 pt-2">
                <Skeleton className="h-6 w-20 rounded-lg bg-purple-50/30" />
                <Skeleton className="h-6 w-24 rounded-lg bg-purple-50/30" />
                <Skeleton className="h-6 w-14 rounded-lg bg-purple-50/30" />
              </div>
            </div>
            <Skeleton className="h-10 w-10 rounded-xl bg-purple-100/30" />
          </div>
        </div>
      ))}
    </div>
  );
}
