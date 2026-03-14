import { Link } from "react-router-dom";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/core/providers/AuthProvider";

interface BoardHeaderProps { total: number; }

export function BoardHeader({ total }: BoardHeaderProps) {
  const { isAuthenticated } = useAuth();
  return (
    <div className="mb-8 pb-4 border-b-4 border-black">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tight" style={{ fontFamily: 'Impact, sans-serif' }}>
            <span className="bg-[#ff1493] text-white px-3 py-1 inline-block border-2 border-black" style={{ boxShadow: '3px 3px 0 black', transform: 'rotate(-1deg)' }}>BOARD</span>
          </h1>
          <p className="text-sm font-bold mt-2">
            <span className="bg-[#ffed00] text-black px-2 py-0.5 rounded-full border border-black font-black">{total}</span> posts
          </p>
        </div>
        <Button asChild className="bg-[#0066ff] text-white border-2 border-black rounded-full font-extrabold text-xs uppercase px-5 hover:bg-[#ff1493] hover:-translate-y-1 hover:rotate-2 transition-all" style={{ boxShadow: '3px 3px 0 black' }}>
          <Link to={isAuthenticated ? "/write" : "/login"}><PenSquare className="w-4 h-4 mr-2" />Write</Link>
        </Button>
      </div>
    </div>
  );
}
