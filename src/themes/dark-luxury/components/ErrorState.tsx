import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-[#1a1a1a] border border-[#d4a853]/20 p-12 text-center">
      <AlertCircle className="w-8 h-8 text-[#d4a853]/50 mx-auto mb-5" />
      <h3 className="text-sm tracking-[0.2em] uppercase text-[#f5e6cc]/70 mb-3">An Error Occurred</h3>
      <p className="text-sm text-[#f5e6cc]/25 font-light mb-8 max-w-md mx-auto">{message}</p>
      <Button onClick={onRetry} className="rounded-none bg-transparent border border-[#d4a853]/40 text-[#d4a853] text-[10px] tracking-[0.2em] uppercase px-6 py-2 hover:bg-[#d4a853] hover:text-[#0d0d0d] transition-all duration-300">
        <RefreshCw className="w-3.5 h-3.5 mr-2" />Retry
      </Button>
    </div>
  );
}
