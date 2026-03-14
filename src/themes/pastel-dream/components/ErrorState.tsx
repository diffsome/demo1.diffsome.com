import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-10 text-center border-2 border-pink-200">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center">
        <AlertCircle className="w-8 h-8 text-pink-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 mb-2">Something went wrong</h3>
      <p className="text-sm text-gray-400 mb-6">{message}</p>
      <Button onClick={onRetry} className="rounded-full bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 hover:shadow-lg hover:shadow-purple-300/40 transition-all border-0">
        <RefreshCw className="w-4 h-4 mr-2" />Try Again
      </Button>
    </div>
  );
}
