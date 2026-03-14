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
      <div
        className="flex items-center justify-between rounded-xl p-6 border-2"
        style={{ borderColor: "#e8ddd0", backgroundColor: "#fdf5e6" }}
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="p-2.5 rounded-lg"
              style={{ backgroundColor: "rgba(212,165,116,0.2)" }}
            >
              <FileText className="w-6 h-6" style={{ color: "#6f4e37" }} />
            </div>
            <h1 className="text-2xl font-serif font-bold" style={{ color: "#3e2a1a" }}>Board</h1>
          </div>
          <p className="ml-14" style={{ color: "#a0856e" }}>
            <span className="font-serif font-bold" style={{ color: "#722f37" }}>{total}</span> posts
          </p>
        </div>
        <Link to={isAuthenticated ? "/write" : "/login"}>
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:opacity-90"
            style={{ backgroundColor: "#6f4e37", color: "#fdf5e6" }}
          >
            <PenSquare className="w-4 h-4" />
            Write
          </button>
        </Link>
      </div>
    </div>
  );
}
