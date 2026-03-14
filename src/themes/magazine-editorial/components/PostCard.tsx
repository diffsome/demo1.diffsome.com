import { Eye, User, Clock, Pin, UserCheck } from "lucide-react";
import type { BoardPost } from "@diffsome/sdk";
import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

interface PostCardProps { post: BoardPost; index: number; }

export function PostCard({ post, index }: PostCardProps) {
  const navigate = useNavigate();
  const formattedDate = formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: enUS });

  return (
    <article onClick={() => navigate(`/posts/${post.id}`)}
      className="group cursor-pointer py-6 border-b border-[#2b2d42]/10 first:pt-0 hover:bg-[#f5f5f0] -mx-4 px-4 transition-colors"
      style={{ animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            {post.is_notice && (
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#e63946] flex items-center gap-1">
                <Pin className="w-3 h-3" />Pinned
              </span>
            )}
            {post.is_mine && (
              <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#8d99ae] flex items-center gap-1">
                <UserCheck className="w-3 h-3" />Yours
              </span>
            )}
          </div>
          <h3 className="text-xl font-black text-[#2b2d42] tracking-tight mb-2 line-clamp-2 group-hover:text-[#e63946] transition-colors" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            {post.title}
          </h3>
          <p className="text-sm text-[#8d99ae] line-clamp-2 mb-3 leading-relaxed">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-[10px] tracking-[0.15em] uppercase text-[#8d99ae]">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author || "Anonymous"}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formattedDate}</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
          </div>
        </div>
        <span className="hidden sm:block font-black text-6xl text-[#2b2d42]/5 leading-none tracking-tighter" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </article>
  );
}
