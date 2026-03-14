import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="rounded-2xl backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl shadow-purple-500/5 p-14 text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/20">
        <FileX className="w-8 h-8 text-purple-300" />
      </div>
      <h3 className="font-semibold text-gray-800 mb-2">No posts found</h3>
      <p className="text-gray-400 text-sm">
        There are no posts available yet.
      </p>
    </div>
  );
}
