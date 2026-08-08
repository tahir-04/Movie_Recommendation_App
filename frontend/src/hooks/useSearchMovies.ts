import { useQuery } from "@tanstack/react-query";
import { searchMovies } from "../api/movieApi";
import type { Movie } from "../api/movieApi";

/**
 * Search movies using the backend API.
 *
 * @param query Movie title entered by the user.
 */
export const useSearchMovies = (query: string) => {
  return useQuery<Movie[], Error>({
    queryKey: ["searchMovies", query],

    queryFn: () => searchMovies(query),

    // Only search when the user has typed something
    enabled: query.trim().length > 0,

    // Cache search results for 5 minutes
    staleTime: 1000 * 60 * 5,

    // Keep cache for 30 minutes
    gcTime: 1000 * 60 * 30,

    retry: 2,

    refetchOnWindowFocus: false,

    refetchOnReconnect: true,
  });
};

export default useSearchMovies;