import axios, { AxiosError } from "axios";

/* ============================================================
   Axios Instance
============================================================ */

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/* ============================================================
   Interfaces
============================================================ */

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids?: number[];
}

export interface Genre {
  id: number;
  name: string;
}

export interface MovieDetails extends Movie {
  runtime: number;
  genres: Genre[];
}

export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

interface BackendError {
  detail?: string;
}

/* ============================================================
   Error Handler
============================================================ */

const handleError = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<BackendError>;

    if (axiosError.response) {
      throw new Error(
        axiosError.response.data?.detail ??
          "Backend returned an unexpected error."
      );
    }

    if (axiosError.request) {
      throw new Error(
        "Cannot connect to backend. Please ensure the FastAPI server is running."
      );
    }

    throw new Error(axiosError.message);
  }

  if (error instanceof Error) {
    throw error;
  }

  throw new Error("An unexpected error occurred.");
};

/* ============================================================
   Movie APIs
============================================================ */

/**
 * Get Trending Movies
 */
export const getTrendingMovies = async (): Promise<Movie[]> => {
  const response = await api.get<MovieResponse>(
    "/movies/trending"
  );

  console.log(response.data);

  return response.data.results;
};
/**
 * Search Movies
 */
export const searchMovies = async (
  query: string
): Promise<Movie[]> => {
  try {
    const response = await api.get<MovieResponse>(
      "/movies/search",
      {
        params: {
          query,
        },
      }
    );

    return response.data.results;
  } catch (error) {
    throw handleError(error);
  }
};

/**
 * Get Movie Details
 */
export const getMovieDetails = async (
  movieId: number
): Promise<MovieDetails> => {
  try {
    const response = await api.get<MovieDetails>(
      `/movies/${movieId}`
    );

    return response.data;
  } catch (error) {
    throw handleError(error);
  }
};

/**
 * Get Similar Movies
 */
export const getSimilarMovies = async (
  movieId: number
): Promise<Movie[]> => {
  try {
    const response = await api.get<MovieResponse>(
      `/movies/${movieId}/similar`
    );

    return response.data.results;
  } catch (error) {
    throw handleError(error);
  }
};

/* ============================================================
   Image Helpers
============================================================ */

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

const BACKDROP_BASE_URL =
  "https://image.tmdb.org/t/p/original";

/**
 * Poster Image
 */
export const getPosterUrl = (
  posterPath: string | null
): string => {
  if (!posterPath) {
    return "https://placehold.co/500x750?text=No+Image";
  }

  return `${IMAGE_BASE_URL}${posterPath}`;
};

/**
 * Backdrop Image
 */
export const getBackdropUrl = (
  backdropPath: string | null
): string => {
  if (!backdropPath) {
    return "https://placehold.co/1280x720?text=No+Backdrop";
  }

  return `${BACKDROP_BASE_URL}${backdropPath}`;
};

/**
 * Rating Formatter
 */
export const formatRating = (
  rating: number
): string => {
  return rating.toFixed(1);
};

/**
 * Release Year
 */
export const getReleaseYear = (
  releaseDate: string
): string => {
  if (!releaseDate) {
    return "N/A";
  }

  return releaseDate.substring(0, 4);
};

/**
 * Runtime Formatter
 */
export const formatRuntime = (
  runtime: number
): string => {
  if (!runtime) {
    return "N/A";
  }

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  return `${hours}h ${minutes}m`;
};

export default api;