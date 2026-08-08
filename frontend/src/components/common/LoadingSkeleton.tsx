interface LoadingSkeletonProps {
  count?: number;
}

function LoadingSkeleton({
  count = 8,
}: LoadingSkeletonProps) {
  return (
    <section className="mt-10">

      {/* Section Title Skeleton */}
      <div className="mb-8">

        <div className="h-8 w-64 animate-pulse rounded bg-slate-700" />

        <div className="mt-3 h-4 w-96 animate-pulse rounded bg-slate-800" />

      </div>

      {/* Movie Card Skeletons */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[340px_1fr] xl:grid-cols-4">

        {Array.from({ length: count }).map((_, index) => (

          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-lg"
          >

            {/* Poster */}
            <div className="h-[420px] w-full animate-pulse bg-slate-800" />

            {/* Card Content */}
            <div className="space-y-4 p-5">

              {/* Rating Badge */}
              <div className="h-7 w-20 animate-pulse rounded-full bg-slate-700" />

              {/* Title */}
              <div className="h-6 w-3/4 animate-pulse rounded bg-slate-700" />

              {/* Release Year */}
              <div className="h-4 w-1/3 animate-pulse rounded bg-slate-800" />

              {/* Overview */}
              <div className="space-y-2">

                <div className="h-3 w-full animate-pulse rounded bg-slate-800" />

                <div className="h-3 w-11/12 animate-pulse rounded bg-slate-800" />

                <div className="h-3 w-4/5 animate-pulse rounded bg-slate-800" />

              </div>

              {/* Button */}
              <div className="h-12 w-full animate-pulse rounded-lg bg-slate-700" />

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default LoadingSkeleton;