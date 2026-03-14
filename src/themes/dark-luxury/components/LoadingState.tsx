export function LoadingState() {
  return (
    <div className="space-y-px">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-[#1a1a1a] border border-[#2a2a2a] p-6 animate-pulse">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="h-3 w-16 bg-[#2a2a2a] mb-4" />
              <div className="h-4 w-2/3 bg-[#222222] mb-3" />
              <div className="h-3 w-full bg-[#1e1e1e] mb-2" />
              <div className="h-3 w-1/2 bg-[#1e1e1e] mb-4" />
              <div className="flex gap-5">
                <div className="h-2.5 w-20 bg-[#1e1e1e]" />
                <div className="h-2.5 w-20 bg-[#1e1e1e]" />
                <div className="h-2.5 w-14 bg-[#1e1e1e]" />
              </div>
            </div>
            <div className="w-px h-10 bg-[#2a2a2a] mx-4" />
            <div className="h-6 w-10 bg-[#1e1e1e]" />
          </div>
        </div>
      ))}
    </div>
  );
}
