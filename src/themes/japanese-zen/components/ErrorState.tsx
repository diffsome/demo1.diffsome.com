import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="py-20 text-center">
      <div className="h-px w-16 bg-red-200 mx-auto mb-8" />
      <AlertCircle className="w-6 h-6 text-red-700 mx-auto mb-6" strokeWidth={1} />
      <h3 className="text-sm font-light tracking-[0.1em] text-gray-900 mb-3">An error occurred</h3>
      <p className="text-xs font-light text-gray-400 mb-8 tracking-wide">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-6 py-2.5 border border-gray-200 text-[10px] tracking-[0.2em] uppercase text-gray-600 hover:border-gray-900 hover:text-gray-900 transition-all duration-500"
      >
        <RefreshCw className="w-3 h-3" strokeWidth={1} />
        Try Again
      </button>
    </div>
  );
}
