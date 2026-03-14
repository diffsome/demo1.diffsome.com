import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <div className="grid gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="border-2 border-teal-100 bg-white rounded-2xl overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-[#20c997]/30 via-[#ffd43b]/30 to-[#ff6b6b]/30" />
          <div className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-4">
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16 rounded-full bg-[#20c997]/10" />
                </div>
                <Skeleton className="h-6 w-2/3 rounded-lg bg-teal-50" />
                <Skeleton className="h-4 w-full rounded-lg bg-teal-50/50" />
                <div className="flex gap-5 pt-1">
                  <Skeleton className="h-3 w-20 rounded-full bg-[#20c997]/10" />
                  <Skeleton className="h-3 w-24 rounded-full bg-[#ffd43b]/10" />
                  <Skeleton className="h-3 w-14 rounded-full bg-[#ff6b6b]/10" />
                </div>
              </div>
              <Skeleton className="h-14 w-14 rounded-2xl bg-[#20c997]/10" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
