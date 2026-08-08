/**
 * Watchlist API
 * -------------
 *
 * Responsibilities
 * ----------------
 * - Fetch watchlist
 * - Add movie to watchlist
 * - Remove movie from watchlist
 */

import axios, { AxiosError } from "axios";

import type {
  Watchlist,
  WatchlistCreate,
} from "../types/Watchlist";

// =============================================================================
// Axios Instance
// =============================================================================

export const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ??
    "http://127.0.0.1:8000",

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 10000,
});

// =============================================================================
// Error Handler
// =============================================================================

function handleApiError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ detail?: string }>;

    throw new Error(
      axiosError.response?.data?.detail ??
        axiosError.message ??
        "Something went wrong."
    );
  }

  throw new Error("Unexpected error occurred.");
}

// =============================================================================
// Get Watchlist
// =============================================================================

export async function getWatchlist(): Promise<Watchlist[]> {
  try {
    const response = await api.get<Watchlist[]>("/watchlist");

    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

// =============================================================================
// Add Movie
// =============================================================================

export async function addToWatchlist(
  movie: WatchlistCreate
): Promise<Watchlist> {
  try {
    const response = await api.post<Watchlist>(
      "/watchlist",
      movie
    );

    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

// =============================================================================
// Remove Movie
// =============================================================================

export async function removeFromWatchlist(
  movieId: number
): Promise<{ message: string }> {
  try {
    const response = await api.delete<{ message: string }>(
      `/watchlist/${movieId}`
    );

    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}