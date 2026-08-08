const RecommendationSkeleton = () => {
    return (
        <section className="space-y-6 animate-pulse">
            {/* Section Header */}
            <div>
                <div className="h-7 w-64 rounded-md bg-slate-700" />

                <div className="mt-3 h-4 w-80 rounded-md bg-slate-800" />
            </div>

            {/* Skeleton Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div
                        key={index}
                        className="
                            rounded-xl
                            border
                            border-gray-200
                            bg-slate-900
                            p-5
                            shadow-sm
                        "
                    >
                        {/* Header */}
                        <div className="mb-4 flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-slate-700" />

                            <div className="h-5 w-40 rounded bg-slate-700" />
                        </div>

                        {/* Divider */}
                        <div className="mb-4 border-b border-slate-700" />

                        {/* Reason */}
                        <div className="space-y-3">
                            <div className="h-4 w-full rounded bg-slate-800" />

                            <div className="h-4 w-11/12 rounded bg-slate-800" />

                            <div className="h-4 w-10/12 rounded bg-slate-800" />

                            <div className="h-4 w-7/12 rounded bg-slate-800" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RecommendationSkeleton;