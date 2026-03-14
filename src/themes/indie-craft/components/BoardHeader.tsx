import { Link } from "react-router-dom";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps { total: number; }

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mb-8 pb-4 border-b-2 border-dashed border-[#3a3a3a]/30">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#3a3a3a] italic">Board</h1>
          <p className="font-serif text-sm italic text-[#3a3a3a]/50 mt-1">
            <span className="text-[#9c3d28] font-bold not-italic">{total}</span> posts collected
          </p>
        </div>
        <Button asChild className="bg-[#9c3d28] text-[#faf3e8] font-serif text-xs italic border-2 border-dashed border-[#9c3d28] px-5 hover:bg-[#3d6b4f] hover:border-[#3d6b4f] transition-colors rounded-none">
          <Link to={isAuthenticated ? "/write" : "/login"}><PenSquare className="w-4 h-4 mr-2" />Write</Link>
        </Button>
      </div>
    </div>
  );
}
