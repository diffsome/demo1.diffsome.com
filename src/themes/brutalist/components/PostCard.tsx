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
      className="group cursor-pointer border-4 border-black p-4 bg-white hover:bg-black hover:text-white transition-all"
      style={{ animationDelay: `${index * 80}ms` }}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {post.is_notice && <span className="bg-red-600 text-white font-mono text-[10px] font-bold px-2 py-0.5 uppercase flex items-center gap-1"><Pin className="w-3 h-3" />NOTICE</span>}
            {post.is_mine && <span className="border-2 border-current font-mono text-[10px] font-bold px-2 py-0.5 uppercase flex items-center gap-1"><UserCheck className="w-3 h-3" />MINE</span>}
          </div>
          <h3 className="font-mono font-black text-lg uppercase mb-2">{post.title}</h3>
          <p className="font-mono text-xs line-clamp-2 mb-3 text-gray-500 group-hover:text-gray-300">{post.excerpt}</p>
          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-gray-400">
            <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author || "ANON"}</span>
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formattedDate}</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.views ?? 0}</span>
          </div>
        </div>
        <span className="font-mono text-4xl font-black text-gray-200 group-hover:text-gray-700">{String(post.id).padStart(2,"0")}</span>
      </div>
    </div>
  );
}
