import { Eye, User, Clock, Pin, UserCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BoardPost } from "@diffsome/sdk";
import { formatDistanceToNow } from "date-fns";
import { enUS } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

interface PostCardProps {
  post: BoardPost;
  index: number;
}

export function PostCard({ post, index }: PostCardProps) {
  const navigate = useNavigate();

  const formattedDate = formatDistanceToNow(new Date(post.created_at), {
    addSuffix: true,
    locale: enUS,
  });

  const handleClick = () => {
    navigate(`/posts/${post.id}`);
  };

  const authorName = post.author || 'Anonymous';

  return (
    <div
      className="border-b-2 border-gray-200 hover:border-black transition-colors duration-300 cursor-pointer group"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={handleClick}
    >
      <div className="py-6 px-2">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-3">
              {post.is_notice && (
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-black bg-black/5 border border-black px-2 py-0.5 flex items-center gap-1">
                  <Pin className="w-2.5 h-2.5" strokeWidth={2} />
                  Notice
                </span>
              )}
              {post.is_mine && (
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 border border-gray-300 px-2 py-0.5 flex items-center gap-1">
                  <UserCheck className="w-2.5 h-2.5" strokeWidth={2} />
                  Mine
                </span>
              )}
            </div>
            <h3 className="font-black text-xl text-black group-hover:underline underline-offset-4 decoration-2 transition-all truncate mb-2">
              {post.title}
            </h3>

            <p className="text-sm text-gray-400 line-clamp-2 mb-5 font-light leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center gap-6 text-[11px] text-gray-400 uppercase tracking-[0.1em]">
              <span className="flex items-center gap-1.5">
                <User className="w-3 h-3" strokeWidth={1.5} />
                {authorName}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" strokeWidth={1.5} />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-3 h-3" strokeWidth={1.5} />
                {post.views ?? 0}
              </span>
            </div>
          </div>

          <div className="text-5xl font-black text-gray-100 group-hover:text-black/10 transition-colors tracking-tighter">
            {String(post.id).padStart(2, '0')}
          </div>
        </div>
      </div>
    </div>
  );
}
