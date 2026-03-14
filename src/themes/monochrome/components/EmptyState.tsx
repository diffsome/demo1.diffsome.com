import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="border-2 border-gray-200 p-16 text-center">
      <FileX className="w-12 h-12 text-gray-300 mx-auto mb-5" strokeWidth={1} />
      <h3 className="font-black text-2xl text-black uppercase tracking-wide mb-2">Empty</h3>
      <p className="text-gray-400 text-xs font-light uppercase tracking-[0.15em]">
        There are no posts available yet.
      </p>
    </div>
  );
}
