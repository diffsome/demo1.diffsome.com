import { Link } from "react-router-dom";
import { FileText, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";
interface BoardHeaderProps { total: number; }
export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#7c8c6e' }}>
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#6b4c3b' }}>Board</h1>
            <p className="text-sm" style={{ color: '#a08060' }}><span className="font-bold" style={{ color: '#c4703f' }}>{total}</span> posts</p>
          </div>
        </div>
        <Button asChild className="rounded-full text-white" style={{ background: '#c4703f' }}>
          <Link to={isAuthenticated ? "/write" : "/login"}><PenSquare className="w-4 h-4 mr-2" />Write</Link>
        </Button>
      </div>
    </div>
  );
}
