import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="p-[2px] rounded-2xl bg-gradient-to-r from-orange-200/50 via-pink-200/50 to-purple-200/50">
      <div className="rounded-[14px] bg-white p-14 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <FileX className="w-10 h-10 bg-gradient-to-br from-orange-300 to-pink-300 bg-clip-text text-transparent" style={{ WebkitTextStroke: '0' }} />
        </div>
        <h3 className="font-bold text-gray-900 text-lg mb-2">No posts found</h3>
        <p className="text-gray-400 text-sm">
          There are no posts available yet.
        </p>
      </div>
    </div>
  );
}
