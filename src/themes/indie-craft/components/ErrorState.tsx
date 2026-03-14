import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-[#faf3e8] border-2 border-dashed border-[#9c3d28] p-10 text-center" style={{ transform: 'rotate(-0.3deg)' }}>
      <div className="w-14 h-14 border-2 border-dashed border-[#9c3d28] rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-7 h-7 text-[#9c3d28]" />
      </div>
      <h3 className="font-serif text-xl font-bold italic text-[#9c3d28] mb-2">Something went wrong</h3>
      <p className="font-serif text-sm italic text-[#3a3a3a]/60 mb-6">{message}</p>
      <Button onClick={onRetry} className="bg-[#3d6b4f] text-[#faf3e8] font-serif text-xs italic border-2 border-dashed border-[#3d6b4f] px-6 hover:bg-[#9c3d28] hover:border-[#9c3d28] transition-colors rounded-none">
        <RefreshCw className="w-4 h-4 mr-2" />Try Again
      </Button>
    </div>
  );
}
