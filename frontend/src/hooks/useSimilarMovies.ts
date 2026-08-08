import { useQuery } from "@tanstack/react-query";
import { getSimilarMovies } from "../api/movieApi";
import type { Movie } from "../api/movieApi";

/**
 * Fetches movies similar to the selected movie.
 *
 * @param movieId TMDB Movie ID
 */
export const useSimilarMovies = (movieId: number) => {
  return useQuery<Movie[], Error>({
    queryKey: ["similarMovies", movieId],

    queryFn: () => getSimilarMovies(movieId),

    enabled: !!movieId,

    staleTime: 1000 * 60 * 10, // 10 minutes

    gcTime: 1000 * 60 * 30, // 30 minutes

    retry: 2,

    refetchOnWindowFocus: false,

    refetchOnReconnect: true,
  });
};

export default useSimilarMovies;