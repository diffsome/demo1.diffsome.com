import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="p-8 text-center rounded-lg border border-red-500/30" style={{ background: 'rgba(127,29,29,0.1)' }}>
      <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" style={{ filter: 'drop-shadow(0 0 8px rgba(239,68,68,0.5))' }} />
      <h3 className="font-mono text-sm font-bold text-gray-200 mb-2">SYSTEM ERROR</h3>
      <p className="font-mono text-xs text-gray-500 mb-4">{message}</p>
      <Button onClick={onRetry} variant="outline" className="font-mono text-xs uppercase tracking-wider border-red-500/50 text-red-400 hover:bg-red-500/10">
        <RefreshCw className="w-4 h-4 mr-2" />Retry
      </Button>
    </div>
  );
}
