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
    <Card
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-teal-500/10 hover:-translate-y-1 border-2 border-teal-100 bg-white rounded-2xl overflow-hidden"
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={handleClick}
    >
      {/* Colored top accent bar */}
      <div className="h-1 bg-gradient-to-r from-[#20c997] via-[#ffd43b] to-[#ff6b6b]" />
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3">
              {post.is_notice && (
                <Badge className="flex items-center gap-1 bg-[#ff6b6b] text-white border-0 rounded-full shadow-sm">
                  <Pin className="w-3 h-3" />
                  Notice
                </Badge>
              )}
              {post.is_mine && (
                <Badge variant="outline" className="flex items-center gap-1 border-[#20c997] text-[#0ca678] bg-[#20c997]/5 rounded-full">
                  <UserCheck className="w-3 h-3" />
                  My Post
                </Badge>
              )}
            </div>
            <h3 className="font-bold text-lg text-gray-800 group-hover:text-[#0ca678] transition-colors truncate mb-2">
              {post.title}
            </h3>

            <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center gap-5 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#20c997]" />
                {authorName}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#ffd43b]" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#ff6b6b]" />
                {post.views ?? 0}
              </span>
            </div>
          </div>

          <div className="w-14 h-14 bg-gradient-to-br from-[#20c997]/10 to-[#0ca678]/10 rounded-2xl flex items-center justify-center group-hover:from-[#20c997]/20 group-hover:to-[#0ca678]/20 transition-colors">
            <span className="text-2xl font-extrabold text-[#20c997]/40 group-hover:text-[#0ca678]/60 transition-colors">
              {String(post.id).padStart(2, '0')}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
