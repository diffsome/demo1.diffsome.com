import { Eye, User, Clock, Pin, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { BoardPost } from "@diffsome/sdk";
import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

interface PostCardProps { post: BoardPost; index: number; }

export function PostCard({ post, index }: PostCardProps) {
  const navigate = useNavigate();
  const formattedDate = formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: enUS });
  const authorName = post.author || "Anonymous";

  return (
    <div onClick={() => navigate(`/posts/${post.id}`)}
      className="group cursor-pointer border border-cyan-500/10 rounded-lg p-5 transition-all duration-300 hover:border-cyan-400/40"
      style={{ background: 'rgba(10,10,15,0.6)', animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {post.is_notice && (
              <Badge className="flex items-center gap-1 font-mono text-[10px] uppercase" style={{ background: '#ff00ff', boxShadow: '0 0 8px rgba(255,0,255,0.4)' }}>
                <Pin className="w-3 h-3" />Notice
              </Badge>
            )}
            {post.is_mine && (
              <Badge className="flex items-center gap-1 font-mono text-[10px] border border-cyan-500/50 bg-transparent text-cyan-400">
                <UserCheck className="w-3 h-3" />Mine
              </Badge>
            )}
            <h3 className="font-mono text-sm text-gray-200 group-hover:text-cyan-300 transition-colors truncate">{post.title}</h3>
          </div>
          <p className="text-xs font-mono text-gray-500 line-clamp-2 mb-3">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-[10px] font-mono text-gray-600 uppercase tracking-wider">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{authorName}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formattedDate}</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
          </div>
        </div>
        <div className="font-mono text-2xl font-bold text-cyan-500/10 group-hover:text-cyan-500/20 transition-colors">
          {String(post.id).padStart(2, "0")}
        </div>
      </div>
    </div>
  );
}
