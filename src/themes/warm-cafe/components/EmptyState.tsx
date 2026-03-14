import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div
      className="rounded-xl border-2 p-14 text-center"
      style={{ borderColor: "#e8ddd0", backgroundColor: "#fdf5e6" }}
    >
      <FileX className="w-16 h-16 mx-auto mb-4" style={{ color: "rgba(212,165,116,0.4)" }} />
      <h3 className="font-serif font-semibold mb-2" style={{ color: "#3e2a1a" }}>
        No posts found
      </h3>
      <p className="text-sm font-serif italic" style={{ color: "#b8a08a" }}>
        There are no posts available yet.
      </p>
    </div>
  );
}
