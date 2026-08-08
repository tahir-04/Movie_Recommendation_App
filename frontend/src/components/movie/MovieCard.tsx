import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaTrash,
} from "react-icons/fa";

import type { Movie } from "../../api/movieApi";

import RatingBadge from "./RatingBadge";

interface MovieCardProps {
  movie: Movie;

  /**
   * Show remove button when displayed
   * inside the Watchlist page.
   */
  showRemoveButton?: boolean;

  /**
   * Callback executed after clicking
   * Remove button.
   */
  onRemove?: () => void;
}

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

function MovieCard({
  movie,
  showRemoveButton = false,
  onRemove,
}: MovieCardProps) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://placehold.co/500x750?text=No+Image";

  const releaseYear = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "N/A";

  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        bg-slate-900
        shadow-lg
        transition
        duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      {/* Poster */}
      <div className="relative">
        <img
          src={posterUrl}
          alt={movie.title}
          className="h-[320px] w-full object-cover"
        />

        <div className="absolute left-3 top-3">
          <RatingBadge
            rating={movie.vote_average}
          />
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-5">
        {/* Title */}
        <h2 className="line-clamp-2 text-xl font-bold text-white">
          {movie.title}
        </h2>

        {/* Release Year */}
        <div className="flex items-center gap-2 text-slate-400">
          <FaCalendarAlt />
          <span>{releaseYear}</span>
        </div>

        {/* Rating */}
        <div className="text-sm text-yellow-400">
          ⭐ {movie.vote_average.toFixed(1)} / 10
        </div>

        {/* Overview */}
        <p className="line-clamp-3 text-sm text-slate-400">
          {movie.overview ||
            "No description available."}
        </p>

        {/* Buttons */}
        <div className="mt-5 flex gap-3">
          <Link
            to={`/movie/${movie.id}`}
            className="
              flex-1
              rounded-lg
              bg-blue-600
              py-3
              text-center
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            View Details
          </Link>

          {showRemoveButton && (
            <button
              type="button"
              onClick={() => {
                if (
                    window.confirm(
                    `Remove "${movie.title}" from your watchlist?`
                    )
                ) {
                    onRemove?.();
                }
              }}
              className="
                flex
                items-center
                justify-center
                gap-2
                rounded-lg
                bg-red-600
                px-4
                py-3
                font-semibold
                text-white
                transition
                hover:bg-red-700
              "
            >
              <FaTrash />
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;