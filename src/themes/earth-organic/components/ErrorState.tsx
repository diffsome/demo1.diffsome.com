import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
interface ErrorStateProps { message: string; onRetry: () => void; }
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="p-8 text-center rounded-3xl" style={{ background: '#fef2f2', border: '2px solid #fecaca' }}>
      <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
      <h3 className="font-bold mb-2" style={{ color: '#6b4c3b' }}>Something went wrong</h3>
      <p className="text-sm mb-4" style={{ color: '#a08060' }}>{message}</p>
      <Button onClick={onRetry} className="rounded-full text-white" style={{ background: '#c4703f' }}><RefreshCw className="w-4 h-4 mr-2" />Try Again</Button>
    </div>
  );
}
