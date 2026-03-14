import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-2xl backdrop-blur-xl bg-rose-500/10 border border-rose-500/20 shadow-xl shadow-rose-500/5 p-10 text-center">
      <div className="w-14 h-14 bg-rose-500/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-5 border border-rose-500/20">
        <AlertCircle className="w-7 h-7 text-rose-500" />
      </div>
      <h3 className="font-semibold text-gray-800 mb-2">An error occurred</h3>
      <p className="text-gray-500 text-sm mb-6">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/40 backdrop-blur-md text-sm font-medium text-gray-700 rounded-xl border border-white/30 hover:bg-white/60 shadow-md shadow-rose-500/5 transition-all"
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  );
}
