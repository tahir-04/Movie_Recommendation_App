import { useQuery } from "@tanstack/react-query";

import {
  getTrendingMovies,
} from "../api/movieApi";

export const useTrendingMovies = () => {
  return useQuery({
    queryKey: ["trendingMovies"],

    queryFn: getTrendingMovies,

    staleTime: 1000 * 60 * 10,
  });
};