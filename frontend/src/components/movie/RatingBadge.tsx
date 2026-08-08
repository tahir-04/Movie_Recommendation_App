import { FaStar } from "react-icons/fa";

interface RatingBadgeProps {
  rating: number;
}

function RatingBadge({ rating }: RatingBadgeProps) {
  /**
   * Choose badge color based on IMDb/TMDB rating.
   */
  const getBadgeColor = () => {
    if (rating >= 8.5) {
      return "bg-green-600";
    }

    if (rating >= 7.0) {
      return "bg-yellow-500";
    }

    return "bg-red-600";
  };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white shadow-lg ${getBadgeColor()}`}
    >
      <FaStar className="text-white" />

      <span>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export default RatingBadge;