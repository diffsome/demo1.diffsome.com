export function LoadingState() {
  return (
    <div className="space-y-4">
      {[1,2,3].map((i) => (
        <div key={i} className="rounded-2xl p-5 animate-pulse" style={{ background: '#faf6f0', border: '2px solid #e8ddd0' }}>
          <div className="space-y-3">
            <div className="h-5 rounded-full w-1/3" style={{ background: '#e8ddd0' }} />
            <div className="h-4 rounded-full w-full" style={{ background: '#f0e8d8' }} />
            <div className="h-4 rounded-full w-2/3" style={{ background: '#f0e8d8' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
