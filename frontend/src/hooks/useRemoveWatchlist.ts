/**
 * Remove Watchlist Mutation Hook
 * ------------------------------
 *
 * Responsibilities:
 * - Remove a movie from the watchlist
 * - Refresh the cached watchlist
 * - Manage loading and error states
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { removeFromWatchlist } from "../api/watchlistApi";
import { WATCHLIST_QUERY_KEY } from "./useWatchlist";

/**
 * Remove a movie from the watchlist.
 */
export const useRemoveWatchlist = () => {
  const queryClient = useQueryClient();

  return useMutation<
    { message: string }, // API response
    Error,               // Error type
    number               // TMDB movie ID
  >({
    mutationFn: removeFromWatchlist,

    onSuccess: () => {
      // Refresh the watchlist after successful deletion
      queryClient.invalidateQueries({
        queryKey: WATCHLIST_QUERY_KEY,
      });
    },
  });
};