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
        <div>
          <h1 className="font-mono text-2xl font-bold tracking-wider mb-1" style={{ color: '#00fff5', textShadow: '0 0 10px rgba(0,255,245,0.3)' }}>BOARD</h1>
          <p className="font-mono text-xs text-gray-500 uppercase tracking-[0.2em]"><span style={{ color: '#ff00ff' }}>{total}</span> posts</p>
        </div>
        <Button asChild className="font-mono text-xs uppercase tracking-wider border border-cyan-500/50 bg-transparent text-cyan-400 hover:bg-cyan-500/10">
          <Link to={isAuthenticated ? "/write" : "/login"}><PenSquare className="w-4 h-4 mr-2" />Write</Link>
        </Button>
      </div>
    </div>
  );
}
