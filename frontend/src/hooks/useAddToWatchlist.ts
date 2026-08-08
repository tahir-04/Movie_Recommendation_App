/**
 * Add Watchlist Mutation Hook
 * ---------------------------
 *
 * Responsibilities:
 * - Add a movie to the watchlist
 * - Refresh the cached watchlist
 * - Handle loading and error states
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addToWatchlist } from "../api/watchlistApi";
import type {
  Watchlist,
  WatchlistCreate,
} from "../types/Watchlist";

import { WATCHLIST_QUERY_KEY } from "./useWatchlist";

/**
 * Add a movie to the watchlist.
 */
export const useAddToWatchlist = () => {
  const queryClient = useQueryClient();

  return useMutation<Watchlist, Error, WatchlistCreate>({
    mutationFn: addToWatchlist,

    onSuccess: () => {
      // Refresh watchlist after successfully adding a movie
      queryClient.invalidateQueries({
        queryKey: WATCHLIST_QUERY_KEY,
      });
    },
  });
};