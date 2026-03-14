import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      className="rounded-xl border-2 p-10 text-center"
      style={{ borderColor: "rgba(114,47,55,0.3)", backgroundColor: "rgba(114,47,55,0.05)" }}
    >
      <AlertCircle className="w-12 h-12 mx-auto mb-4" style={{ color: "#722f37" }} />
      <h3 className="font-serif font-semibold mb-2" style={{ color: "#3e2a1a" }}>
        An error occurred
      </h3>
      <p className="text-sm mb-6" style={{ color: "#a0856e" }}>{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border-2 transition-all duration-300 hover:opacity-80"
        style={{ borderColor: "#d4a574", color: "#6f4e37", backgroundColor: "#fdf5e6" }}
      >
        <RefreshCw className="w-4 h-4" />
        Try Again
      </button>
    </div>
  );
}
