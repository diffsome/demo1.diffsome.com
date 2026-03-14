import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="p-[2px] rounded-2xl bg-gradient-to-r from-orange-300 via-pink-400 to-red-400">
      <div className="rounded-[14px] bg-white p-10 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <AlertCircle className="w-8 h-8 text-pink-500" />
        </div>
        <h3 className="font-bold text-gray-900 text-lg mb-2">An error occurred</h3>
        <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">{message}</p>
        <Button
          onClick={onRetry}
          className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white border-0 shadow-lg shadow-pink-500/25 hover:shadow-xl rounded-xl px-6 gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </Button>
      </div>
    </div>
  );
}
