import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-16 text-center">
      <FileX className="w-8 h-8 text-[#d4a853]/20 mx-auto mb-5" />
      <h3 className="text-sm tracking-[0.2em] uppercase text-[#f5e6cc]/40 mb-2">No Posts Found</h3>
      <div className="w-8 h-px bg-[#d4a853]/20 mx-auto mt-4 mb-4" />
      <p className="text-xs text-[#f5e6cc]/15 font-light tracking-wide">There are no posts available at this time.</p>
    </div>
  );
}
