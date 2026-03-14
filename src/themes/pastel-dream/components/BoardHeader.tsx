import { Link } from "react-router-dom";
import { FileText, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps { total: number; }

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mb-8 pb-6 border-b-2 border-purple-100/50">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            Board
          </h1>
          <p className="text-sm text-purple-400/60 mt-1">
            <span className="font-semibold text-pink-400">{total}</span> posts
          </p>
        </div>
        <Button asChild className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white font-medium px-5 hover:shadow-lg hover:shadow-purple-300/40 transition-all border-0">
          <Link to={isAuthenticated ? "/write" : "/login"}>
            <PenSquare className="w-4 h-4 mr-2" />Write
          </Link>
        </Button>
      </div>
    </div>
  );
}
