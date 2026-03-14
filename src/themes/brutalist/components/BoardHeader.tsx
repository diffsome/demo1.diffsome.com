import { Link } from "react-router-dom";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";
interface BoardHeaderProps { total: number; }
export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mb-8 border-b-4 border-black pb-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-mono text-4xl font-black uppercase tracking-tighter">BOARD</h1>
          <p className="font-mono text-xs uppercase tracking-widest text-gray-500"><span className="font-bold text-red-600">{total}</span> POSTS</p>
        </div>
        <Button asChild className="rounded-none border-4 border-black bg-black text-white font-mono text-xs font-bold uppercase hover:bg-white hover:text-black transition-colors">
          <Link to={isAuthenticated ? "/write" : "/login"}><PenSquare className="w-4 h-4 mr-2" />WRITE</Link>
        </Button>
      </div>
    </div>
  );
}
