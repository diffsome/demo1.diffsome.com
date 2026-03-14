import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-12 text-center border-2 border-purple-100/50">
      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
        <FileX className="w-10 h-10 text-purple-300" />
      </div>
      <h3 className="text-lg font-semibold text-gray-600 mb-1">No posts found</h3>
      <p className="text-sm text-purple-400/50">There are no posts available yet.</p>
    </div>
  );
}
