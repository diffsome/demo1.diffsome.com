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
    <div onClick={() => navigate(`/posts/${post.id}`)}
      className="group cursor-pointer bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md hover:shadow-blue-500/5 transition-all duration-300"
      style={{ animationDelay: `${index * 60}ms` }}>
      <div className="flex items-start gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {post.is_notice && (
              <span className="inline-flex items-center gap-1 bg-[#0ea5e9]/10 text-[#0ea5e9] text-[11px] font-medium px-2 py-0.5 rounded-full">
                <Pin className="w-3 h-3" />Notice
              </span>
            )}
            {post.is_mine && (
              <span className="inline-flex items-center gap-1 border border-[#60a5fa]/30 text-[#60a5fa] text-[11px] font-medium px-2 py-0.5 rounded-full">
                <UserCheck className="w-3 h-3" />Mine
              </span>
            )}
          </div>
          <h3 className="text-base font-semibold text-[#1e3a5f] group-hover:text-[#0ea5e9] transition-colors mb-1.5 line-clamp-1">{post.title}</h3>
          <p className="text-sm text-gray-400 line-clamp-2 mb-3 leading-relaxed">{post.excerpt}</p>
          <div className="flex items-center gap-5 text-xs text-gray-300">
            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{post.author || "Anonymous"}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{formattedDate}</span>
            <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" />{post.views ?? 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
