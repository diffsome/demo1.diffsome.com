export function LoadingState() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 border-2 border-purple-100/30 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <div className="h-5 w-24 rounded-full bg-gradient-to-r from-pink-100 to-purple-100 mb-3" />
              <div className="h-4 w-full rounded-full bg-purple-50 mb-2" />
              <div className="h-4 w-2/3 rounded-full bg-purple-50 mb-3" />
              <div className="flex gap-3">
                <div className="h-3 w-16 rounded-full bg-pink-50" />
                <div className="h-3 w-16 rounded-full bg-pink-50" />
                <div className="h-3 w-12 rounded-full bg-pink-50" />
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-50 to-purple-50 shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}
