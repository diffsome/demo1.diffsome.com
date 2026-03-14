import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="bg-white border-4 border-black rounded-2xl p-14 text-center" style={{ boxShadow: '6px 6px 0 #0066ff' }}>
      <div className="w-20 h-20 bg-[#ffed00] rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-black" style={{ boxShadow: '3px 3px 0 black' }}>
        <FileX className="w-10 h-10 text-black/30" />
      </div>
      <h3 className="text-2xl font-black uppercase mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>Nothing Yet!</h3>
      <p className="text-sm text-gray-500 font-bold">No posts available yet. Check back soon!</p>
    </div>
  );
}
