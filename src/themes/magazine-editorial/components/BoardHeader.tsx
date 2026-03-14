import { Link } from "react-router-dom";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps { total: number; }

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="mb-10 pb-6 border-b-2 border-[#2b2d42]">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase font-bold text-[#e63946] mb-2">Community</p>
          <h1 className="text-3xl font-black text-[#2b2d42] tracking-tight" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            The Board
          </h1>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#8d99ae] mt-1">
            <span className="font-bold text-[#2b2d42]">{total}</span> Articles Published
          </p>
        </div>
        <Button asChild className="bg-[#2b2d42] hover:bg-[#e63946] text-white text-[10px] tracking-[0.2em] uppercase font-bold px-6 rounded-none transition-colors">
          <Link to={isAuthenticated ? "/write" : "/login"}>
            <PenSquare className="w-4 h-4 mr-2" />Compose
          </Link>
        </Button>
      </div>
    </div>
  );
}
