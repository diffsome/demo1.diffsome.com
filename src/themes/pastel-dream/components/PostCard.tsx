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
      className="group cursor-pointer bg-white/60 backdrop-blur-sm rounded-2xl p-5 border-2 border-purple-100/50 hover:border-pink-200 hover:bg-white/80 hover:shadow-lg hover:shadow-purple-200/20 hover:-translate-y-0.5 transition-all duration-300"
      style={{ animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {post.is_notice && (
              <Badge className="bg-gradient-to-r from-pink-400 to-purple-400 text-white border-0 rounded-full text-xs px-3 gap-1">
                <Pin className="w-3 h-3" />Notice
              </Badge>
            )}
            {post.is_mine && (
              <Badge variant="outline" className="rounded-full text-xs border-purple-300 text-purple-500 gap-1">
                <UserCheck className="w-3 h-3" />Mine
              </Badge>
            )}
          </div>
          <h3 className="font-semibold text-gray-700 text-base mb-1.5 group-hover:text-purple-600 transition-colors">{post.title}</h3>
          <p className="text-sm line-clamp-2 text-gray-400 mb-3">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-purple-400/60">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author || "Anonymous"}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formattedDate}</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-purple-300 bg-gradient-to-br from-pink-50 to-purple-50 shrink-0">
          {post.id}
        </div>
      </div>
    </div>
  );
}
