export default function ShowsLoading() {
  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Header skeleton */}
        <div className="mb-16 text-center">
          <div className="h-16 md:h-24 bg-night/50 rounded mb-6 mx-auto max-w-md animate-pulse" />
        </div>

        {/* Shows list skeleton */}
        <div className="mb-16 space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col md:flex-row gap-4 p-6 bg-night/30 border border-smoke animate-pulse"
            >
              <div className="h-6 bg-night/50 rounded w-24" />
              <div className="flex-1 space-y-2">
                <div className="h-6 bg-night/50 rounded w-3/4" />
                <div className="h-4 bg-night/50 rounded w-1/2" />
              </div>
              <div className="h-10 bg-night/50 rounded w-32" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
