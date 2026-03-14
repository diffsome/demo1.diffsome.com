export function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="rounded-lg border border-cyan-500/10 p-5" style={{ background: 'rgba(10,10,15,0.5)' }}>
          <div className="space-y-3 animate-pulse">
            <div className="h-5 rounded w-1/3" style={{ background: 'rgba(0,255,245,0.1)' }} />
            <div className="h-4 rounded w-full" style={{ background: 'rgba(0,255,245,0.05)' }} />
            <div className="h-4 rounded w-2/3" style={{ background: 'rgba(0,255,245,0.05)' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
