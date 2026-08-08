import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import SearchBar from "../components/movie/SearchBar";
import MovieGrid from "../components/movie/MovieGrid";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import ErrorState from "../components/common/ErrorState";

import { useTrendingMovies } from "../hooks/useTrendingMovies";
import useSearchMovies from "../hooks/useSearchMovies";

import type { Movie } from "../api/movieApi";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");

    // Trending Movies
    const {
        data: trendingMovies = [],
        isLoading: trendingLoading,
        isError: trendingError,
        error: trendingErrorMessage,
    } = useTrendingMovies();

    // Search Movies
    const {
        data: searchedMovies = [],
        isLoading: searchLoading,
        isError: searchError,
        error: searchErrorMessage,
    } = useSearchMovies(searchQuery);

    // Decide which movies to display
    const movies: Movie[] =
        searchQuery.trim().length > 0
            ? searchedMovies
            : trendingMovies;

    const isLoading =
        searchQuery.trim().length > 0
            ? searchLoading
            : trendingLoading;

    const isError =
        searchQuery.trim().length > 0
            ? searchError
            : trendingError;

    const error =
        searchQuery.trim().length > 0
            ? searchErrorMessage
            : trendingErrorMessage;

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Navbar */}
            <Navbar />

            <main className="mx-auto max-w-7xl px-6 py-8">

                {/* Search */}
                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                />

                {/* Section Header */}
                <section className="mt-10 mb-6">

                    <h2 className="text-4xl font-bold text-white">

                        {searchQuery.trim().length > 0
                            ? "Search Results"
                            : "Latest Trending Movies"}

                    </h2>

                    <p className="mt-2 text-slate-400">

                        {searchQuery.trim().length > 0
                            ? `Showing results for "${searchQuery}".`
                            : "Explore the latest popular movies from TMDB."}

                    </p>

                </section>

                {/* Loading */}
                {isLoading && (
                    <LoadingSkeleton />
                )}

                {/* Error */}
                {isError && (
                    <ErrorState
                        message={
                            error?.message ??
                            "Something went wrong."
                        }
                    />
                )}

                {/* Empty State */}
                {!isLoading &&
                    !isError &&
                    movies.length === 0 && (

                        <div className="py-20 text-center">

                            <div className="text-6xl">
                                🎬
                            </div>

                            <h2 className="mt-6 text-3xl font-bold">

                                No Movies Found

                            </h2>

                            <p className="mt-3 text-slate-400">

                                Try searching with a different movie title.

                            </p>

                        </div>

                    )}

                {/* Movie Grid */}
                {!isLoading &&
                    !isError &&
                    movies.length > 0 && (

                        <MovieGrid
                            movies={movies}
                        />

                    )}

            </main>

            {/* Footer */}
            <Footer />

        </div>
    );
}

export default Home;