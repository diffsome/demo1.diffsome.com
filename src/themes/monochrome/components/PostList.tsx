import { PostCard } from "./PostCard";
import type { BoardPost } from "@diffsome/sdk";

interface PostListProps {
  posts: BoardPost[];
}

export function PostList({ posts }: PostListProps) {
  return (
    <div className="border-t-2 border-gray-200">
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} index={index} />
      ))}
    </div>
  );
}
