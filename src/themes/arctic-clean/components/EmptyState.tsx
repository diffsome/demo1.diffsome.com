import { Inbox } from "lucide-react";

export function EmptyState() {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-16 text-center">
      <div className="w-14 h-14 rounded-full bg-[#f0f7ff] flex items-center justify-center mx-auto mb-4">
        <Inbox className="w-7 h-7 text-[#60a5fa]" />
      </div>
      <h3 className="text-base font-semibold text-[#1e3a5f] mb-1">Nothing here yet</h3>
      <p className="text-sm text-gray-300">No posts available at the moment.</p>
    </div>
  );
}
