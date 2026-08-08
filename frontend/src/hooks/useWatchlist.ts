/**
 * Watchlist Query Hook
 * --------------------
 *
 * Responsibilities:
 * - Fetch all movies in the watchlist
 * - Cache watchlist data
 * - Manage loading and error states
 * - Prevent unnecessary refetches
 */

import { useQuery } from "@tanstack/react-query";

import { getWatchlist } from "../api/watchlistApi";
import type { Watchlist } from "../types/Watchlist";

/**
 * React Query Cache Key
 */
export const WATCHLIST_QUERY_KEY = ["watchlist"] as const;

/**
 * Fetch the user's watchlist.
 */
export const useWatchlist = () => {
  return useQuery<Watchlist[], Error>({
    queryKey: WATCHLIST_QUERY_KEY,

    queryFn: getWatchlist,

    // Data is considered fresh for 5 minutes
    staleTime: 1000 * 60 * 5,

    // Keep cached data for 10 minutes after it becomes unused
    gcTime: 1000 * 60 * 10,

    // Retry once if the request fails
    retry: 1,

    // Don't automatically refetch when switching browser tabs
    refetchOnWindowFocus: false,
  });
};