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
      className="p-[1.5px] rounded-2xl bg-gradient-to-r from-orange-200/50 via-pink-200/50 to-purple-200/50 hover:from-orange-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-500 cursor-pointer group"
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={handleClick}
    >
      <Card className="rounded-[14.5px] border-0 bg-white hover:bg-gradient-to-r hover:from-orange-50/50 hover:to-pink-50/50 transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-3">
                {post.is_notice && (
                  <Badge className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0 shadow-sm">
                    <Pin className="w-3 h-3" />
                    Notice
                  </Badge>
                )}
                {post.is_mine && (
                  <Badge variant="outline" className="flex items-center gap-1 border-purple-300 text-purple-600 bg-purple-50">
                    <UserCheck className="w-3 h-3" />
                    My Post
                  </Badge>
                )}
              </div>
              <h3 className="font-bold text-lg text-gray-900 group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:via-pink-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all truncate mb-2">
                {post.title}
              </h3>

              <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                {post.excerpt}
              </p>

              <div className="flex items-center gap-5 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-orange-400" />
                  {authorName}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-pink-400" />
                  {formattedDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-purple-400" />
                  {post.views ?? 0}
                </span>
              </div>
            </div>

            <div className="text-4xl font-black bg-gradient-to-br from-orange-200 via-pink-200 to-purple-200 bg-clip-text text-transparent group-hover:from-orange-400 group-hover:via-pink-400 group-hover:to-purple-400 transition-all">
              {String(post.id).padStart(2, '0')}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
