/**
 * Represents a movie returned by the backend/TMDB.
 */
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

/**
 * Movie Genre
 */
export interface Genre {
  id: number;

  name: string;
}

/**
 * Detailed Movie Information
 */
export interface MovieDetails extends Movie {
  runtime: number;

  genres: Genre[];
}

/**
 * Paginated Movie Response
 */
export interface MovieResponse {
  page: number;

  results: Movie[];

  total_pages: number;

  total_results: number;
}