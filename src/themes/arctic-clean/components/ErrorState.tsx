import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-white border border-red-100 rounded-xl p-10 text-center">
      <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
        <AlertCircle className="w-6 h-6 text-red-400" />
      </div>
      <h3 className="text-base font-semibold text-[#1e3a5f] mb-2">Something went wrong</h3>
      <p className="text-sm text-gray-400 mb-5">{message}</p>
      <Button onClick={onRetry} variant="outline" className="text-sm font-medium border-gray-200 text-gray-500 hover:bg-gray-50 rounded-lg">
        <RefreshCw className="w-4 h-4 mr-2" />Try Again
      </Button>
    </div>
  );
}
