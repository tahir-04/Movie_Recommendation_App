import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MovieCard from "../components/movie/MovieCard";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import ErrorState from "../components/common/ErrorState";
import EmptyState from "../components/common/EmptyState";

import { useWatchlist } from "../hooks/useWatchlist";
import { useRemoveWatchlist } from "../hooks/useRemoveWatchlist";

import type { Movie } from "../api/movieApi";
import toast from "react-hot-toast";

function Watchlist() {
  const {
    data: watchlist = [],
    isLoading,
    isError,
    error,
  } = useWatchlist();

  const removeMutation = useRemoveWatchlist();

  const handleRemove = (movieId: number) => {
    removeMutation.mutate(movieId, {
        onSuccess: () => {
        toast.success("Movie removed from watchlist.");
        },

        onError: () => {
        toast.error("Failed to remove movie.");
        },
    });
    };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 py-10">
          <LoadingSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-slate-950 text-white">
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 py-10">
          <ErrorState
            message={error?.message ?? "Unable to load watchlist."}
          />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            My Watchlist
          </h1>

          <p className="mt-3 text-slate-400">
            Movies you've saved for later.
          </p>
        </div>

        {watchlist.length === 0 ? (
          <EmptyState
            title="Your watchlist is empty"
            description="Start adding movies to your watchlist."
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[340px_1fr] xl:grid-cols-4">
            {watchlist.map((item) => {
              const movie: Movie = {
                id: item.movie_id,
                title: item.title,
                overview: "",
                poster_path: item.poster_path,
                backdrop_path: null,
                release_date: item.release_date,
                vote_average: item.rating,
                vote_count: 0,
                popularity: 0,
                genre_ids: [],
              };

              return (
                <MovieCard
                  key={item.movie_id}
                  movie={movie}
                  showRemoveButton
                  onRemove={() =>
                    handleRemove(item.movie_id)
                  }
                />
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Watchlist;