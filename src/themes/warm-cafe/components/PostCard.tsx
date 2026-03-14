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
      className="group cursor-pointer rounded-xl border-2 hover:shadow-md transition-all duration-300"
      style={{
        borderColor: "#e8ddd0",
        backgroundColor: "#fdf5e6",
        animationDelay: `${index * 80}ms`,
      }}
      onClick={handleClick}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-2">
              {post.is_notice && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full"
                  style={{ backgroundColor: "#722f37", color: "#fdf5e6" }}
                >
                  <Pin className="w-3 h-3" />
                  Notice
                </span>
              )}
              {post.is_mine && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 text-xs font-medium rounded-full border"
                  style={{ borderColor: "#d4a574", color: "#6f4e37", backgroundColor: "rgba(212,165,116,0.15)" }}
                >
                  <UserCheck className="w-3 h-3" />
                  My Post
                </span>
              )}
              <h3
                className="font-serif font-semibold group-hover:opacity-75 transition-opacity truncate"
                style={{ color: "#3e2a1a" }}
              >
                {post.title}
              </h3>
            </div>

            <p className="text-sm line-clamp-2 mb-4" style={{ color: "#a0856e" }}>
              {post.excerpt}
            </p>

            {/* Meta */}
            <div className="flex items-center gap-4 text-xs" style={{ color: "#b8a08a" }}>
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {authorName}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                {post.views ?? 0}
              </span>
            </div>
          </div>

          {/* Number with warm styling */}
          <div
            className="text-3xl font-serif font-bold italic transition-colors"
            style={{ color: "rgba(212,165,116,0.3)" }}
          >
            {String(post.id).padStart(2, "0")}
          </div>
        </div>
      </div>
    </div>
  );
}
