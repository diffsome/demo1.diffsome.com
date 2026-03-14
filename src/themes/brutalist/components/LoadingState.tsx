export function LoadingState() {
  return (
    <div className="space-y-4">
      {[1,2,3].map((i) => (
        <div key={i} className="border-4 border-black p-5 bg-white animate-pulse">
          <div className="h-6 w-1/3 bg-gray-200 mb-3" />
          <div className="h-4 w-full bg-gray-100 mb-2" />
          <div className="h-4 w-2/3 bg-gray-100" />
        </div>
      ))}
    </div>
  );
}
