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
    <div className="mb-12">
      <div className="flex items-end justify-between pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-xl font-light tracking-[0.15em] uppercase" style={{ color: "#1a1a1a" }}>
            Board
          </h1>
          <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 mt-2">
            <span className="text-red-700">{total}</span> posts
          </p>
        </div>
        <Link to={isAuthenticated ? "/write" : "/login"}>
          <button className="flex items-center gap-2 px-6 py-2.5 border border-gray-900 text-[10px] tracking-[0.25em] uppercase text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-500">
            <PenSquare className="w-3.5 h-3.5" strokeWidth={1} />
            Write
          </button>
        </Link>
      </div>
    </div>
  );
}
