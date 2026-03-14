import { FileX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="p-12 text-center rounded-lg border border-cyan-500/10" style={{ background: 'rgba(10,10,15,0.5)' }}>
      <FileX className="w-16 h-16 text-cyan-500/15 mx-auto mb-4" />
      <h3 className="font-mono text-sm font-bold text-gray-300 mb-2">NO DATA</h3>
      <p className="font-mono text-xs text-gray-600">Nothing to display yet.</p>
    </div>
  );
}
