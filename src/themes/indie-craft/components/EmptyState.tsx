import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="bg-[#faf3e8] border-2 border-dashed border-[#3a3a3a]/30 p-14 text-center" style={{ transform: 'rotate(0.3deg)' }}>
      <div className="w-16 h-16 border-2 border-dashed border-[#c49f3c]/50 rounded-full flex items-center justify-center mx-auto mb-4">
        <FileX className="w-8 h-8 text-[#c49f3c]/40" />
      </div>
      <h3 className="font-serif text-xl font-bold italic text-[#3a3a3a] mb-2">Nothing here yet</h3>
      <p className="font-serif text-sm italic text-[#3a3a3a]/50">No posts have been crafted yet. Check back soon.</p>
    </div>
  );
}
