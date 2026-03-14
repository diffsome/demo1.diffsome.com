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

  return (
    <div onClick={() => navigate(`/posts/${post.id}`)}
      className="group cursor-pointer rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5"
      style={{ background: '#faf6f0', border: '2px solid #e8ddd0', animationDelay: `${index * 80}ms` }}>
      <div className="flex items-center gap-2 mb-2">
        {post.is_notice && <Badge className="rounded-full text-white text-xs" style={{ background: '#c4703f' }}><Pin className="w-3 h-3 mr-1" />Notice</Badge>}
        {post.is_mine && <Badge className="rounded-full text-xs" style={{ background: '#e8ddd0', color: '#6b4c3b' }}><UserCheck className="w-3 h-3 mr-1" />Mine</Badge>}
      </div>
      <h3 className="font-semibold mb-2 group-hover:underline decoration-2 underline-offset-4" style={{ color: '#6b4c3b', textDecorationColor: '#c4703f' }}>{post.title}</h3>
      <p className="text-sm line-clamp-2 mb-3" style={{ color: '#a08060' }}>{post.excerpt}</p>
      <div className="flex items-center gap-4 text-xs" style={{ color: '#a08060' }}>
        <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{post.author || "Anonymous"}</span>
        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{formattedDate}</span>
        <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5" />{post.views ?? 0}</span>
      </div>
    </div>
  );
}
