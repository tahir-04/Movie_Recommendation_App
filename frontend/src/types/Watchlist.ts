/**
 * Watchlist Types
 * ----------------
 *
 * Shared TypeScript interfaces used by:
 * - Watchlist API
 * - React Query hooks
 * - Watchlist page
 * - Movie Details page
 */

/**
 * Payload sent to the backend when adding
 * a movie to the watchlist.
 */
export interface WatchlistCreate {
  movie_id: number;
  title: string;
  poster_path: string | null;
  release_date: string | null;
  rating: number;
}

/**
 * Movie stored in the watchlist.
 *
 * Returned by the backend.
 */
export interface Watchlist {
  id: number;
  movie_id: number;
  title: string;
  poster_path: string | null;
  release_date: string | null;
  rating: number;
  created_at: string;
}

/**
 * Response returned after deleting a movie.
 */
export interface DeleteWatchlistResponse {
  message: string;
}