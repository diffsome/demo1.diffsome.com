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
      className="group cursor-pointer bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#d4a853]/30 p-6 transition-all duration-500"
      style={{ animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            {post.is_notice && (
              <span className="text-[9px] tracking-[0.25em] uppercase font-semibold text-[#d4a853] border border-[#d4a853]/30 px-2.5 py-0.5 flex items-center gap-1.5">
                <Pin className="w-2.5 h-2.5" />Notice
              </span>
            )}
            {post.is_mine && (
              <span className="text-[9px] tracking-[0.25em] uppercase text-[#f5e6cc]/30 border border-[#f5e6cc]/10 px-2.5 py-0.5 flex items-center gap-1.5">
                <UserCheck className="w-2.5 h-2.5" />Mine
              </span>
            )}
          </div>
          <h3 className="text-base font-light text-[#f5e6cc] tracking-wide mb-2 group-hover:text-[#d4a853] transition-colors duration-300">{post.title}</h3>
          <p className="text-sm text-[#f5e6cc]/25 line-clamp-2 mb-4 font-light leading-relaxed">{post.excerpt}</p>
          <div className="flex items-center gap-5 text-[10px] tracking-[0.15em] uppercase text-[#f5e6cc]/20">
            <span className="flex items-center gap-1.5"><User className="w-3 h-3" />{post.author || "Anonymous"}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" />{formattedDate}</span>
            <span className="flex items-center gap-1.5"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
          </div>
        </div>
        <div className="w-px h-12 bg-[#d4a853]/10 mx-4 self-center" />
        <span className="text-2xl font-extralight text-[#d4a853]/15 tracking-wider self-center tabular-nums">
          {String(post.id).padStart(3, "0")}
        </span>
      </div>
    </div>
  );
}
