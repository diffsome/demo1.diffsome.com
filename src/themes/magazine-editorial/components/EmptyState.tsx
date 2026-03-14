import { Newspaper } from "lucide-react";

export function EmptyState() {
  return (
    <div className="py-20 text-center">
      <Newspaper className="w-10 h-10 text-[#8d99ae]/30 mx-auto mb-5" />
      <p className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#e63946] mb-2">Coming Soon</p>
      <h3 className="text-2xl font-black text-[#2b2d42] tracking-tight mb-2" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
        Nothing Published Yet
      </h3>
      <p className="text-sm text-[#8d99ae]">Check back soon for new content.</p>
    </div>
  );
}
