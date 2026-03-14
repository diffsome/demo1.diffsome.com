import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="border-2 border-[#ff6b6b]/30 bg-[#ff6b6b]/5 rounded-3xl p-10 text-center">
      <div className="w-16 h-16 bg-[#ff6b6b]/10 rounded-full flex items-center justify-center mx-auto mb-5">
        <AlertCircle className="w-8 h-8 text-[#ff6b6b]" />
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">An error occurred</h3>
      <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">{message}</p>
      <Button
        onClick={onRetry}
        className="bg-[#0ca678] text-white hover:bg-[#099268] border-0 shadow-lg shadow-teal-500/20 rounded-2xl px-8 gap-2 font-bold"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </Button>
    </div>
  );
}
