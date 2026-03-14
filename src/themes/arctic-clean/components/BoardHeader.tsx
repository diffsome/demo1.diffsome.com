import { Link } from "react-router-dom";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps { total: number; }

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="mb-8 pb-6 border-b border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1e3a5f] tracking-tight">Board</h1>
          <p className="text-sm text-gray-300 mt-1"><span className="text-[#0ea5e9] font-medium">{total}</span> posts</p>
        </div>
        <Button asChild className="bg-[#0ea5e9] hover:bg-[#0ea5e9]/90 text-white text-sm font-medium rounded-lg px-5">
          <Link to={isAuthenticated ? "/write" : "/login"}>
            <PenSquare className="w-4 h-4 mr-2" />Write
          </Link>
        </Button>
      </div>
    </div>
  );
}
