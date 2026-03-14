import { Eye, User, Clock, Pin, UserCheck } from "lucide-react";
import type { BoardPost } from "@diffsome/sdk";
import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

interface PostCardProps { post: BoardPost; index: number; }

export function PostCard({ post, index }: PostCardProps) {
  const navigate = useNavigate();
  const formattedDate = formatDistanceToNow(new Date(post.created_at), { addSuffix: true, locale: enUS });
  const colors = ["bg-[#ff1493]", "bg-[#0066ff]", "bg-[#32cd32]", "bg-[#ffed00]"];
  const accentColor = colors[index % colors.length];

  return (
    <div onClick={() => navigate(`/posts/${post.id}`)}
      className="group cursor-pointer bg-white border-4 border-black rounded-xl p-5 hover:-translate-y-1 hover:rotate-1 transition-all duration-200"
      style={{ boxShadow: '5px 5px 0 black', animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start gap-4">
        <div className={`${accentColor} w-12 h-12 flex items-center justify-center rounded-full border-2 border-black font-black text-xl text-white shrink-0`} style={{ boxShadow: '2px 2px 0 black' }}>
          {String(post.id).padStart(2, "0")}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            {post.is_notice && (
              <span className="bg-[#ff1493] text-white text-[10px] font-black px-2 py-0.5 rounded-full border border-black flex items-center gap-1 uppercase">
                <Pin className="w-3 h-3" />Notice
              </span>
            )}
            {post.is_mine && (
              <span className="bg-[#ffed00] text-black text-[10px] font-black px-2 py-0.5 rounded-full border border-black flex items-center gap-1 uppercase">
                <UserCheck className="w-3 h-3" />Mine
              </span>
            )}
          </div>
          <h3 className="font-black text-lg mb-1 group-hover:text-[#ff1493] transition-colors">{post.title}</h3>
          <p className="text-sm text-gray-500 line-clamp-2 mb-2">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-[11px] font-bold text-gray-400">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author || "Anon"}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formattedDate}</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
