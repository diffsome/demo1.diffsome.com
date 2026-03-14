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
    <div className="mb-10">
      <div className="bg-gradient-to-r from-[#0ca678] to-[#20c997] rounded-3xl p-6 flex items-center justify-between shadow-lg shadow-teal-500/20">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/20 backdrop-blur rounded-2xl">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">Board</h1>
            <p className="text-white/70 text-sm">
              <span className="font-bold text-[#ffd43b]">{total}</span> posts
            </p>
          </div>
        </div>
        <Button
          asChild
          className="bg-[#ff6b6b] text-white hover:bg-[#ff5252] border-0 shadow-lg shadow-red-500/25 rounded-2xl px-6 font-bold"
        >
          <Link to={isAuthenticated ? "/write" : "/login"}>
            <PenSquare className="w-4 h-4 mr-2" />
            Write
          </Link>
        </Button>
      </div>
    </div>
  );
}
