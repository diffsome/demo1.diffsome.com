import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="rounded-xl border-2 p-5"
          style={{ borderColor: "#e8ddd0", backgroundColor: "#fdf5e6" }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-3">
              <Skeleton className="h-5 w-1/3" style={{ backgroundColor: "rgba(212,165,116,0.2)" }} />
              <Skeleton className="h-4 w-full" style={{ backgroundColor: "rgba(212,165,116,0.15)" }} />
              <Skeleton className="h-4 w-2/3" style={{ backgroundColor: "rgba(212,165,116,0.1)" }} />
              <div className="flex gap-4 pt-2">
                <Skeleton className="h-3 w-16" style={{ backgroundColor: "rgba(212,165,116,0.1)" }} />
                <Skeleton className="h-3 w-20" style={{ backgroundColor: "rgba(212,165,116,0.1)" }} />
                <Skeleton className="h-3 w-12" style={{ backgroundColor: "rgba(212,165,116,0.1)" }} />
              </div>
            </div>
            <Skeleton className="h-10 w-10" style={{ backgroundColor: "rgba(212,165,116,0.15)" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
