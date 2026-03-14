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

  const authorName = post.author || "Anonymous";

  return (
    <div
      className="group cursor-pointer border-b border-gray-100 last:border-b-0"
      onClick={handleClick}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="py-8 px-2">
        <div className="flex items-start justify-between gap-8">
          <div className="flex-1 min-w-0">
            {/* Badges row */}
            <div className="flex items-center gap-3 mb-3">
              {post.is_notice && (
                <span className="text-[10px] tracking-[0.25em] uppercase text-red-700 flex items-center gap-1">
                  <Pin className="w-3 h-3" strokeWidth={1} />
                  Notice
                </span>
              )}
              {post.is_mine && (
                <span className="text-[10px] tracking-[0.2em] uppercase text-gray-500 flex items-center gap-1">
                  <UserCheck className="w-3 h-3" strokeWidth={1} />
                  Mine
                </span>
              )}
            </div>

            {/* Title - clean, minimal */}
            <h3 className="text-base font-light tracking-wide text-gray-900 group-hover:text-red-700 transition-colors duration-300 mb-3">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm font-light text-gray-400 line-clamp-1 mb-4 tracking-wide">
              {post.excerpt}
            </p>

            {/* Meta - tiny, spaced */}
            <div className="flex items-center gap-6 text-[10px] tracking-[0.15em] uppercase text-gray-300">
              <span className="flex items-center gap-1.5">
                <User className="w-3 h-3" strokeWidth={1} />
                {authorName}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" strokeWidth={1} />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-3 h-3" strokeWidth={1} />
                {post.views ?? 0}
              </span>
            </div>
          </div>

          {/* Minimal number */}
          <div className="text-4xl font-extralight text-gray-100 group-hover:text-red-100 transition-colors duration-300">
            {String(post.id).padStart(2, "0")}
          </div>
        </div>
      </div>
    </div>
  );
}
