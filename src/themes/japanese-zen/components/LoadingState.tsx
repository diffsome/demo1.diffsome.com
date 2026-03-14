import { Skeleton } from "@/components/ui/skeleton";

export function LoadingState() {
  return (
    <div className="border-t border-gray-200">
      {[1, 2, 3].map((i) => (
        <div key={i} className="py-8 px-2 border-b border-gray-100">
          <div className="flex items-start justify-between gap-8">
            <div className="flex-1 space-y-4">
              <Skeleton className="h-3 w-20 bg-gray-100" />
              <Skeleton className="h-5 w-2/3 bg-gray-100" />
              <Skeleton className="h-3 w-full bg-gray-50" />
              <div className="flex gap-6 pt-2">
                <Skeleton className="h-2 w-16 bg-gray-50" />
                <Skeleton className="h-2 w-20 bg-gray-50" />
                <Skeleton className="h-2 w-12 bg-gray-50" />
              </div>
            </div>
            <Skeleton className="h-12 w-12 bg-gray-50" />
          </div>
        </div>
      ))}
    </div>
  );
}
