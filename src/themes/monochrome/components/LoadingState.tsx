import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <div className="border-t-2 border-gray-200">
      {[1, 2, 3].map((i) => (
        <div key={i} className="border-b-2 border-gray-200 py-6 px-2">
          <div className="flex items-start justify-between gap-6">
            <div className="flex-1 space-y-4">
              <Skeleton className="h-3 w-16 rounded-none bg-gray-100" />
              <Skeleton className="h-6 w-2/3 rounded-none bg-gray-100" />
              <Skeleton className="h-4 w-full rounded-none bg-gray-50" />
              <div className="flex gap-6 pt-2">
                <Skeleton className="h-3 w-20 rounded-none bg-gray-50" />
                <Skeleton className="h-3 w-24 rounded-none bg-gray-50" />
                <Skeleton className="h-3 w-14 rounded-none bg-gray-50" />
              </div>
            </div>
            <Skeleton className="h-14 w-14 rounded-none bg-gray-50" />
          </div>
        </div>
      ))}
    </div>
  );
}
