export function LoadingState() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white border border-gray-100 rounded-xl p-6 animate-pulse">
          <div className="h-5 w-2/5 bg-gray-100 rounded-lg mb-3" />
          <div className="h-4 w-full bg-gray-50 rounded-lg mb-2" />
          <div className="h-4 w-3/5 bg-gray-50 rounded-lg" />
        </div>
      ))}
    </div>
  );
}
