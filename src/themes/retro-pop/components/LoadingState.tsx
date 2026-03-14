export function LoadingState() {
  const colors = ["bg-[#ff1493]/20", "bg-[#0066ff]/20", "bg-[#32cd32]/20"];
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className={`${colors[i]} border-4 border-black rounded-2xl p-6 animate-pulse`} style={{ boxShadow: '5px 5px 0 black' }}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gray-300 rounded-full border-2 border-black shrink-0" />
            <div className="flex-1">
              <div className="h-5 w-2/5 bg-gray-300 rounded-full mb-3" />
              <div className="h-4 w-full bg-gray-200 rounded-full mb-2" />
              <div className="h-4 w-3/4 bg-gray-200 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
