import { Link } from "react-router-dom";
import { FileText, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps {
  total: number;
}

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="mb-12 border-b-2 border-black pb-8">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-5xl font-black text-black uppercase tracking-tight mb-1">
            Board
          </h1>
          <p className="text-xs text-gray-400 uppercase tracking-[0.2em]">
            <span className="text-black font-bold text-sm">{total}</span>{" "}
            posts total
          </p>
        </div>
        <Button
          asChild
          className="bg-black text-white hover:bg-gray-800 border-0 rounded-none text-xs font-bold uppercase tracking-[0.2em] px-8 h-10"
        >
          <Link to={isAuthenticated ? "/write" : "/login"}>
            <PenSquare className="w-3.5 h-3.5 mr-2" strokeWidth={1.5} />
            Write
          </Link>
        </Button>
      </div>
    </div>
  );
}
