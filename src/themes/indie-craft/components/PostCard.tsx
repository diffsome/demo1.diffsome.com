import { Eye, User, Clock, Pin, UserCheck } from "lucide-react";
import type { BoardPost } from "@diffsome/sdk";
import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

interface PostCardProps { post: BoardPost; index: number; }

export function PostCard({ post, index }: PostCardProps) {
  const navigate = useNavigate();
  const formattedDate = formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: enUS });
  const rotations = ['-0.4deg', '0.3deg', '-0.2deg', '0.5deg'];
  const rotation = rotations[index % rotations.length];

  return (
    <div onClick={() => navigate(`/posts/${post.id}`)}
      className="group cursor-pointer bg-[#faf3e8] border-2 border-dashed border-[#3a3a3a]/30 p-5 hover:border-[#9c3d28] transition-all duration-300"
      style={{ transform: `rotate(${rotation})`, animationDelay: `${index * 80}ms` }}>
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        {post.is_notice && (
          <span className="bg-[#9c3d28] text-[#faf3e8] text-[10px] font-serif italic px-2 py-0.5 border border-dashed border-[#faf3e8]/40 flex items-center gap-1">
            <Pin className="w-3 h-3" />Notice
          </span>
        )}
        {post.is_mine && (
          <span className="text-[#3d6b4f] text-[10px] font-serif italic px-2 py-0.5 border-2 border-dashed border-[#3d6b4f] flex items-center gap-1">
            <UserCheck className="w-3 h-3" />Mine
          </span>
        )}
      </div>
      <h3 className="font-serif text-lg font-bold text-[#3a3a3a] mb-1 group-hover:text-[#9c3d28] transition-colors">{post.title}</h3>
      <p className="font-serif text-sm italic text-[#3a3a3a]/60 line-clamp-2 mb-3">{post.excerpt}</p>
      <div className="flex items-center gap-4 text-[11px] text-[#3a3a3a]/50 font-serif border-t border-dashed border-[#3a3a3a]/20 pt-2">
        <span className="flex items-center gap-1 italic"><User className="w-3 h-3" />{post.author || "Anonymous"}</span>
        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formattedDate}</span>
        <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
      </div>
    </div>
  );
}
