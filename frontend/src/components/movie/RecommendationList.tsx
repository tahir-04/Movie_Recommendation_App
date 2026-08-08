import RecommendationCard from "./RecommendationCard";

import type { Recommendation } from "../../types/recommendation";

interface RecommendationListProps {
    recommendations: Recommendation[];
}

const RecommendationList = ({
    recommendations,
}: RecommendationListProps) => {
    if (recommendations.length === 0) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                    No AI Recommendations
                </h3>

                <p className="text-sm text-gray-500">
                    Click{" "}
                    <span className="font-medium">
                        Generate AI Recommendations
                    </span>{" "}
                    to discover similar movies.
                </p>
            </div>
        );
    }

    return (
        <section className="space-y-6">
            {/* Section Header */}
            <div>
                <div>

                    <h2
                        className="
                            text-3xl
                            font-bold
                            text-white
                        "
                    >
                        🤖 AI Recommendations
                    </h2>

                    <p
                        className="
                            mt-2
                            max-w-2xl
                            leading-7
                            text-slate-400
                        "
                    >
                        Discover movies intelligently selected
                        based on storyline, themes, genres,
                        and audience preferences.
                    </p>

                </div>
            </div>

            {/* Recommendation Cards */}
            <div
                className="
                    grid
                    grid-cols-1
                    gap-6
                    md:grid-cols-2
                    xl:grid-cols-3
                "
            >
                {recommendations.map((recommendation) => (
                    <RecommendationCard
                        key={recommendation.title}
                        recommendation={recommendation}
                    />
                ))}
            </div>
        </section>
    );
};

export default RecommendationList;