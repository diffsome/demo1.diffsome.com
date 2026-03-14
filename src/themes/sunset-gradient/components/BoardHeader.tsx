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
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-600 rounded-2xl shadow-lg shadow-pink-500/25">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
              Board
            </h1>
          </div>
          <p className="text-gray-500 ml-[60px]">
            <span className="font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">{total}</span> posts
          </p>
        </div>
        <Button
          asChild
          className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white border-0 shadow-lg shadow-pink-500/25 hover:shadow-xl hover:shadow-pink-500/40 rounded-xl px-6"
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
