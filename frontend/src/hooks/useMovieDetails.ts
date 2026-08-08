import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../api/movieApi";
import type { MovieDetails } from "../api/movieApi";

/**
 * Fetches detailed information for a single movie.
 *
 * @param movieId TMDB Movie ID
 */
export const useMovieDetails = (movieId: number) => {
  return useQuery<MovieDetails, Error>({
    queryKey: ["movieDetails", movieId],

    queryFn: () => getMovieDetails(movieId),

    enabled: !!movieId,

    staleTime: 1000 * 60 * 10, // 10 minutes

    gcTime: 1000 * 60 * 30, // 30 minutes

    retry: 2,

    refetchOnWindowFocus: false,

    refetchOnReconnect: true,
  });
};

export default useMovieDetails;