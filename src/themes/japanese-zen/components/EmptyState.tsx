import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="py-24 text-center">
      <div className="h-px w-16 bg-gray-200 mx-auto mb-10" />
      <FileX className="w-6 h-6 text-gray-200 mx-auto mb-6" strokeWidth={1} />
      <h3 className="text-sm font-light tracking-[0.1em] text-gray-900 mb-3">No posts found</h3>
      <p className="text-[11px] font-light text-gray-300 tracking-wider">
        There are no posts available yet.
      </p>
      <div className="h-px w-16 bg-gray-200 mx-auto mt-10" />
    </div>
  );
}
