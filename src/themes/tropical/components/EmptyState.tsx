import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="border-2 border-teal-100 bg-[#f0fffe] rounded-3xl p-14 text-center">
      <div className="w-20 h-20 bg-[#20c997]/10 rounded-full flex items-center justify-center mx-auto mb-5">
        <FileX className="w-10 h-10 text-[#20c997]/40" />
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">No posts found</h3>
      <p className="text-gray-400 text-sm">
        There are no posts available yet.
      </p>
    </div>
  );
}
