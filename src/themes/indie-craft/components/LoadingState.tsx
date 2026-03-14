export function LoadingState() {
  const rotations = ['-0.4deg', '0.3deg', '-0.2deg'];
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((i) => (
        <div key={i} className="bg-[#faf3e8] border-2 border-dashed border-[#3a3a3a]/20 p-6 animate-pulse" style={{ transform: `rotate(${rotations[i]})` }}>
          <div className="h-5 w-1/3 bg-[#c49f3c]/20 rounded mb-3" />
          <div className="h-4 w-full bg-[#3a3a3a]/10 rounded mb-2" />
          <div className="h-4 w-2/3 bg-[#3a3a3a]/10 rounded mb-3" />
          <div className="border-t border-dashed border-[#3a3a3a]/15 pt-2 flex gap-4">
            <div className="h-3 w-16 bg-[#3a3a3a]/10 rounded" />
            <div className="h-3 w-20 bg-[#3a3a3a]/10 rounded" />
            <div className="h-3 w-12 bg-[#3a3a3a]/10 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
