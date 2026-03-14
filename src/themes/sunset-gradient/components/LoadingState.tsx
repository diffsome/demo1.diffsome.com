import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="p-[1.5px] rounded-2xl bg-gradient-to-r from-orange-200/30 via-pink-200/30 to-purple-200/30">
          <div className="rounded-[14.5px] bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-4">
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16 rounded-full bg-gradient-to-r from-orange-100 to-pink-100" />
                </div>
                <Skeleton className="h-6 w-2/3 rounded-lg bg-gradient-to-r from-orange-50 to-pink-50" />
                <Skeleton className="h-4 w-full rounded-lg bg-pink-50" />
                <div className="flex gap-5 pt-1">
                  <Skeleton className="h-3 w-20 rounded-full bg-orange-50" />
                  <Skeleton className="h-3 w-24 rounded-full bg-pink-50" />
                  <Skeleton className="h-3 w-14 rounded-full bg-purple-50" />
                </div>
              </div>
              <Skeleton className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-50 to-purple-50" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
