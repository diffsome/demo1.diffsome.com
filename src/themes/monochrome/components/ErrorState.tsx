import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="border-2 border-black p-12 text-center">
      <AlertCircle className="w-10 h-10 text-black mx-auto mb-5" strokeWidth={1.5} />
      <h3 className="font-black text-xl text-black uppercase tracking-wide mb-2">Error</h3>
      <p className="text-gray-400 text-sm font-light mb-8 max-w-sm mx-auto">{message}</p>
      <Button
        onClick={onRetry}
        className="bg-black text-white hover:bg-gray-800 rounded-none text-xs font-bold uppercase tracking-[0.2em] px-8 h-10 gap-2"
      >
        <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.5} />
        Try Again
      </Button>
    </div>
  );
}
