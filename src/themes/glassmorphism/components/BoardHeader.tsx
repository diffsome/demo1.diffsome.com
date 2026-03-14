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
    <div className="mb-8">
      <div className="flex items-center justify-between p-6 rounded-2xl backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl shadow-purple-500/5">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-gradient-to-br from-violet-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Board</h1>
          </div>
          <p className="text-gray-500 ml-14">
            <span className="font-bold bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">{total}</span> posts
          </p>
        </div>
        <Button
          asChild
          className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 text-white border-0 rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40"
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
