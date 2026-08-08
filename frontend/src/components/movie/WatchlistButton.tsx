import { useMemo } from "react";
import { FaCheck, FaPlus } from "react-icons/fa";

import { useAddToWatchlist } from "../../hooks/useAddToWatchlist";
import { useWatchlist } from "../../hooks/useWatchlist";
import type { WatchlistCreate } from "../../types/Watchlist";
import toast from "react-hot-toast";

interface WatchlistButtonProps {
  movie: WatchlistCreate;
}

const WatchlistButton = ({
  movie,
}: WatchlistButtonProps) => {
  const { data: watchlist } = useWatchlist();

  const {
    mutate,
    isPending,
  } = useAddToWatchlist();

  /**
   * Check whether this movie already exists
   * in the watchlist.
   */
  const alreadyAdded = useMemo(() => {
    return (
      watchlist?.some(
        (item) => item.movie_id === movie.movie_id
      ) ?? false
    );
  }, [watchlist, movie.movie_id]);

  /**
   * Add movie
   */
  const handleAddMovie = () => {
    if (alreadyAdded) return;

    mutate(movie, {
      onSuccess: () => {
        toast.success("Added to watchlist!");
      },

      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <button
      type="button"
      onClick={handleAddMovie}
      disabled={alreadyAdded || isPending}
      aria-label={
        alreadyAdded
          ? "Movie already added to watchlist"
          : "Add movie to watchlist"
      }
      className={`
        flex items-center justify-center gap-2
        rounded-lg
        px-4 py-2
        font-medium
        transition-all duration-200

        ${
          alreadyAdded
            ? "bg-green-600 text-white cursor-default"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }

        ${
          isPending
            ? "opacity-70 cursor-not-allowed"
            : ""
        }
      `}
    >
      {alreadyAdded ? (
        <>
          <FaCheck />
          Added
        </>
      ) : isPending ? (
        <>
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
          Adding...
        </>
      ) : (
        <>
          <FaPlus />
          Add to Watchlist
        </>
      )}
    </button>
  );
};

export default WatchlistButton;