export function LoadingState() {
  return (
    <div className="divide-y divide-[#2b2d42]/10">
      {[1, 2, 3].map((i) => (
        <div key={i} className="py-6 animate-pulse">
          <div className="h-3 w-20 bg-[#2b2d42]/5 mb-3" />
          <div className="h-6 w-3/4 bg-[#2b2d42]/10 mb-2" />
          <div className="h-4 w-full bg-[#2b2d42]/5 mb-2" />
          <div className="h-4 w-1/2 bg-[#2b2d42]/5" />
        </div>
      ))}
    </div>
  );
}
