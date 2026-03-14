import { Link } from "react-router-dom";
import { FileText, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps { total: number; }

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mb-10 pb-6 border-b border-[#d4a853]/10">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-[0.15em] uppercase text-[#f5e6cc]">
            Board
          </h1>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#f5e6cc]/25 mt-2">
            <span className="text-[#d4a853]">{total}</span> entries
          </p>
        </div>
        <Button asChild className="rounded-none bg-transparent border border-[#d4a853]/40 text-[#d4a853] text-[10px] tracking-[0.2em] uppercase px-6 py-2 hover:bg-[#d4a853] hover:text-[#0d0d0d] transition-all duration-300">
          <Link to={isAuthenticated ? "/write" : "/login"}>
            <PenSquare className="w-3.5 h-3.5 mr-2" />Compose
          </Link>
        </Button>
      </div>
    </div>
  );
}
