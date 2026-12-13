export default function MusicLoading() {
  return (
    <div className="min-h-screen py-24 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Header skeleton */}
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <div className="h-16 md:h-24 bg-night/50 rounded mb-6 animate-pulse" />
          <div className="h-8 bg-night/50 rounded w-3/4 mx-auto animate-pulse" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-square bg-night/50 rounded mb-4" />
              <div className="h-6 bg-night/50 rounded mb-2" />
              <div className="h-4 bg-night/50 rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
