import MovieCard from "./MovieCard";
import type { Movie } from "../../api/movieApi";

interface MovieGridProps {
  movies: Movie[];
}


function MovieGrid({ movies }: MovieGridProps) {
  console.log(movies);
  return (
    <section className="mt-10">

      {/* Section Heading */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">
          Movies
        </h2>

        <p className="mt-2 text-slate-400">
          Browse movies fetched from TMDB.
        </p>
      </div>

      {/* Empty State */}
      {movies.length === 0 ? (
        <div className="py-16 text-center">
          <h3 className="text-2xl font-semibold text-white">
            No movies found
          </h3>

          <p className="mt-2 text-slate-400">
            Try searching for another movie.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[340px_1fr] xl:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default MovieGrid;