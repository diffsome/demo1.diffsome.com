import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="bg-white border-4 border-[#ff1493] rounded-2xl p-10 text-center" style={{ boxShadow: '6px 6px 0 #ff1493' }}>
      <div className="w-16 h-16 bg-[#ff1493] rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-black" style={{ boxShadow: '3px 3px 0 black' }}>
        <AlertCircle className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-black uppercase mb-2" style={{ fontFamily: 'Impact, sans-serif' }}>Oops!</h3>
      <p className="text-sm text-gray-600 mb-6">{message}</p>
      <Button onClick={onRetry} className="bg-[#0066ff] text-white font-extrabold text-xs uppercase border-2 border-black rounded-full px-6 hover:bg-[#ff1493] hover:-translate-y-1 transition-all" style={{ boxShadow: '3px 3px 0 black' }}>
        <RefreshCw className="w-4 h-4 mr-2" />Try Again
      </Button>
    </div>
  );
}
