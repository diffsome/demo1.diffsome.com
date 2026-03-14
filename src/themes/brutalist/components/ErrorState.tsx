import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
interface ErrorStateProps { message: string; onRetry: () => void; }
export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="border-4 border-red-600 p-8 text-center bg-white">
      <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
      <h3 className="font-mono text-xl font-black uppercase mb-2">ERROR</h3>
      <p className="font-mono text-sm text-gray-600 mb-4">{message}</p>
      <Button onClick={onRetry} className="rounded-none border-4 border-black bg-black text-white font-mono text-xs font-bold uppercase hover:bg-white hover:text-black">
        <RefreshCw className="w-4 h-4 mr-2" />RETRY
      </Button>
    </div>
  );
}
