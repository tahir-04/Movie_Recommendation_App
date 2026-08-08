import type { Recommendation } from "../../types/recommendation";

interface RecommendationCardProps {
    recommendation: Recommendation;
}

const RecommendationCard = ({
    recommendation,
}: RecommendationCardProps) => {
    return (
        <div
            className="
                h-full
                max-w-[320px]
                rounded-2xl
                border
                border-slate-700
                bg-slate-900
                p-6
                shadow-lg
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-500
                hover:shadow-blue-500/20
            "
        >
            {/* Header */}
            <div className="mb-5 flex items-center gap-3">

                <div
                    className="
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-full
                        bg-blue-600
                    "
                >
                    🤖
                </div>

                <div>

                    <span
                        className="
                            text-xs
                            font-semibold
                            uppercase
                            tracking-wider
                            text-blue-400
                        "
                    >
                        AI Pick
                    </span>

                    <h3
                        className="
                            text-xl
                            font-bold
                            text-white
                        "
                    >
                        {recommendation.title}
                    </h3>

                </div>

            </div>

            {/* Divider */}
            <div className="mb-5 border-b border-slate-700" />

            {/* Recommendation Reason */}
            <div className="space-y-2">

                <h4
                    className="
                        text-sm
                        font-semibold
                        uppercase
                        tracking-wide
                        text-blue-400
                    "
                >
                    Why you'll like it
                </h4>

                <p
                    className="
                        leading-7
                        text-slate-200
                    "
                >
                    {recommendation.reason}
                </p>

            </div>
        </div>
    );
};

export default RecommendationCard;