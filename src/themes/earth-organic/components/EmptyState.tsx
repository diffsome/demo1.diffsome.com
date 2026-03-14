import { FileX } from "lucide-react";
export function EmptyState() {
  return (
    <div className="p-12 text-center rounded-3xl" style={{ background: '#faf6f0', border: '2px dashed #e8ddd0' }}>
      <FileX className="w-16 h-16 mx-auto mb-4" style={{ color: '#d4b896' }} />
      <h3 className="font-bold mb-2" style={{ color: '#6b4c3b' }}>No posts found</h3>
      <p className="text-sm" style={{ color: '#a08060' }}>There are no posts available yet.</p>
    </div>
  );
}
