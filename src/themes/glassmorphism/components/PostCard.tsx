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
      className="group cursor-pointer rounded-2xl backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl shadow-purple-500/5 hover:shadow-2xl hover:shadow-purple-500/15 hover:-translate-y-1 transition-all duration-500"
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={handleClick}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-3">
              {post.is_notice && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-amber-700 bg-amber-500/10 backdrop-blur-sm rounded-xl border border-amber-500/20">
                  <Pin className="w-3 h-3" />
                  Notice
                </span>
              )}
              {post.is_mine && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-purple-700 bg-purple-500/10 backdrop-blur-sm rounded-xl border border-purple-500/20">
                  <UserCheck className="w-3 h-3" />
                  My Post
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="font-semibold text-gray-800 group-hover:text-purple-600 transition-colors truncate mb-2">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm text-gray-500 line-clamp-2 mb-4">
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1.5 px-2 py-1 bg-white/30 backdrop-blur-sm rounded-lg">
                <User className="w-3.5 h-3.5" />
                {authorName}
              </span>
              <span className="flex items-center gap-1.5 px-2 py-1 bg-white/30 backdrop-blur-sm rounded-lg">
                <Clock className="w-3.5 h-3.5" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5 px-2 py-1 bg-white/30 backdrop-blur-sm rounded-lg">
                <Eye className="w-3.5 h-3.5" />
                {post.views ?? 0}
              </span>
            </div>
          </div>

          {/* Number */}
          <div className="text-3xl font-bold bg-gradient-to-br from-purple-200 to-pink-200 bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-pink-400 transition-all">
            {String(post.id).padStart(2, "0")}
          </div>
        </div>
      </div>
    </div>
  );
}
