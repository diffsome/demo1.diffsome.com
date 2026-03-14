import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="py-16 text-center border-t-2 border-b-2 border-[#2b2d42]">
      <AlertCircle className="w-8 h-8 text-[#e63946] mx-auto mb-4" />
      <h3 className="text-xl font-black text-[#2b2d42] tracking-tight mb-2" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
        An Error Occurred
      </h3>
      <p className="text-sm text-[#8d99ae] mb-6 max-w-md mx-auto">{message}</p>
      <Button onClick={onRetry} className="bg-[#2b2d42] hover:bg-[#e63946] text-white text-[10px] tracking-[0.2em] uppercase font-bold px-8 rounded-none transition-colors">
        <RefreshCw className="w-4 h-4 mr-2" />Retry
      </Button>
    </div>
  );
}
