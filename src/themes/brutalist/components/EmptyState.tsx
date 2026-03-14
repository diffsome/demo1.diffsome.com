import { FileX } from "lucide-react";
export function EmptyState() {
  return (
    <div className="border-4 border-black p-12 text-center bg-white">
      <FileX className="w-16 h-16 text-gray-200 mx-auto mb-4" />
      <h3 className="font-mono text-xl font-black uppercase mb-2">NOTHING HERE</h3>
      <p className="font-mono text-sm text-gray-500">No posts available yet.</p>
    </div>
  );
}
