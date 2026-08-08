import { Link, useParams } from "react-router-dom";
import { useEffect, useRef } from "react";

import {
    FaArrowLeft,
    FaStar,
    FaClock,
    FaCalendarAlt,
} from "react-icons/fa";


import MovieGrid from "../components/movie/MovieGrid";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import ErrorState from "../components/common/ErrorState";
import WatchlistButton from "../components/movie/WatchlistButton";

import RecommendationList from "../components/movie/RecommendationList";
import RecommendationSkeleton from "../components/common/RecommendationSkeleton";

import SentimentCard from "../components/movie/SentimentCard";


import useMovieDetails from "../hooks/useMovieDetails";
import useSimilarMovies from "../hooks/useSimilarMovies";

import { useGenerateRecommendations } from "../hooks/useGenerateRecommendations";
import { useAnalyzeSentiment } from "../hooks/useAnalyzeSentiment";



function MovieDetails() {


    const { id } = useParams();


    const movieId = Number(id ?? 0);



    // -------------------------------
    // Movie Details
    // -------------------------------

    const {
        data: movie,
        isLoading,
        isError,
        error,
    } = useMovieDetails(movieId);



    // -------------------------------
    // Similar Movies
    // -------------------------------

    const {
        data: similarMovies = [],
        isLoading: similarLoading,

    } = useSimilarMovies(movieId);



    // -------------------------------
    // AI Recommendations
    // -------------------------------

    const {
        mutate: generateRecommendations,
        data: recommendationData,
        isPending: recommendationLoading,
        isError: recommendationError,
        error: recommendationErrorMessage,

    } = useGenerateRecommendations();



    const recommendationSectionRef =
        useRef<HTMLElement | null>(null);



    useEffect(() => {

        if (
            recommendationData &&
            recommendationSectionRef.current
        ) {

            recommendationSectionRef.current.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });

        }

    }, [recommendationData]);





    // -------------------------------
    // AI Sentiment Analysis
    // -------------------------------


    const {
        mutate: analyzeSentiment,
        data: sentimentData,
        isPending: sentimentLoading,
        isError: sentimentError,
        error: sentimentErrorMessage,

    } = useAnalyzeSentiment();





    // -------------------------------
    // Validation
    // -------------------------------


    if (
        !id ||
        Number.isNaN(movieId) ||
        movieId <= 0
    ) {

        return (
            <ErrorState
                message="Invalid movie id."
            />
        );

    }



    if (isLoading) {

        return <LoadingSkeleton />;

    }



    if (isError) {

        return (

            <ErrorState
                message={
                    error?.message ??
                    "Unable to load movie."
                }
            />

        );

    }



    if (!movie) {

        return (

            <ErrorState
                message="Movie not found."
            />

        );

    }





    // -------------------------------
    // Helpers
    // -------------------------------


    const posterUrl = movie.poster_path

        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`

        : "https://placehold.co/500x750?text=No+Image";



    const releaseYear = movie.release_date

        ? movie.release_date.substring(0, 4)

        : "N/A";





    const handleGenerateRecommendations = () => {


        generateRecommendations({

            title: movie.title,

            overview: movie.overview,

            genres: movie.genres.map(
                (genre) => genre.name
            ),

            release_date:
                movie.release_date,

            rating:
                movie.vote_average,

        });

    };




    const handleAnalyzeSentiment = () => {

        analyzeSentiment(
            movie.id
        );

    };





    return (

        <div className="min-h-screen bg-slate-950 text-white">


            {/* Header */}

            <header
                className="
                    border-b
                    border-slate-800
                    px-6
                    py-5
                "
            >

                <div
                    className="
                        mx-auto
                        flex
                        max-w-6xl
                        items-center
                        justify-between
                    "
                >

                    <Link
                        to="/"
                        className="
                            flex
                            items-center
                            gap-2
                            font-medium
                        "
                    >

                        <FaArrowLeft />

                        Back to Home

                    </Link>



                    <Link
                        to="/watchlist"
                        className="
                            rounded-lg
                            bg-blue-600
                            px-4
                            py-2
                            font-medium
                            hover:bg-blue-700
                        "
                    >

                        Watchlist

                    </Link>


                </div>


            </header>





            <main
                className="
                    mx-auto
                    max-w-6xl
                    px-6
                    py-8
                "
            >


                <div
                    className="
                        grid
                        gap-8
                        lg:grid-cols-[340px_1fr]
                    "
                >



                    {/* Poster */}

                    <div>

                        <img

                            src={posterUrl}

                            alt={movie.title}

                            className="
                                w-full
                                rounded-2xl
                                shadow-xl
                            "

                        />

                    </div>





                    {/* Details */}

                    <div>


                        <h1
                            className="
                                text-4xl
                                font-bold
                            "
                        >

                            {movie.title}

                        </h1>



                        <div
                            className="
                                mt-5
                                flex
                                flex-wrap
                                gap-6
                                text-slate-300
                            "
                        >

                            <div
                                className="
                                    flex
                                    items-center
                                    gap-2
                                "
                            >

                                <FaStar
                                    className="
                                    text-yellow-400
                                    "
                                />

                                IMDb
                                {movie.vote_average.toFixed(1)}

                            </div>



                            <div className="flex gap-2">

                                <FaClock />

                                {movie.runtime} min

                            </div>




                            <div className="flex gap-2">

                                <FaCalendarAlt />

                                {releaseYear}

                            </div>


                        </div>





                        {/* Overview */}

                        <section className="mt-8">

                            <h2 className="text-2xl font-semibold">

                                Overview

                            </h2>


                            <p
                                className="
                                    mt-3
                                    leading-7
                                    text-slate-300
                                "
                            >

                                {movie.overview ||
                                    "No overview available."}

                            </p>


                        </section>





                        {/* Buttons */}

                        <div
                            className="
                                mt-8
                                flex
                                flex-wrap
                                gap-4
                            "
                        >


                            <WatchlistButton

                                movie={{

                                    movie_id:
                                        movie.id,

                                    title:
                                        movie.title,

                                    poster_path:
                                        movie.poster_path,

                                    release_date:
                                        movie.release_date,

                                    rating:
                                        movie.vote_average,

                                }}

                            />




                            <button

                                onClick={
                                    handleGenerateRecommendations
                                }

                                disabled={
                                    recommendationLoading
                                }

                                className="
                                    rounded-lg
                                    bg-green-600
                                    px-6
                                    py-3
                                    font-semibold
                                    hover:bg-green-700
                                "
                            >

                                {
                                recommendationLoading
                                    ?
                                    "Generating..."
                                    :
                                    "Generate AI Recommendations"
                                }

                            </button>





                            <button

                                onClick={
                                    handleAnalyzeSentiment
                                }

                                disabled={
                                    sentimentLoading
                                }

                                className="
                                    rounded-lg
                                    bg-purple-600
                                    px-6
                                    py-3
                                    font-semibold
                                    hover:bg-purple-700
                                "
                            >

                                {

                                sentimentLoading

                                ?

                                "Analyzing Reviews..."

                                :

                                "Analyze Reviews"

                                }


                            </button>



                        </div>



                    </div>


                </div>





                {/* Sentiment Section */}

                <section
                    className="
                        mt-14
                    "
                >


                    {
                    sentimentLoading &&
                    (

                        <LoadingSkeleton />

                    )
                    }




                    {
                    sentimentError &&
                    (

                        <ErrorState

                            message={
                                sentimentErrorMessage?.message ??
                                "Unable to analyze sentiment."
                            }

                        />

                    )
                    }




                    {
                    sentimentData &&
                    (

                        <SentimentCard

                            sentiment={
                                sentimentData
                            }

                        />

                    )
                    }


                </section>






                {/* AI Recommendations */}

                <section

                    ref={
                        recommendationSectionRef
                    }

                    className="mt-20"

                >


                    <h2
                        className="
                            mb-8
                            text-3xl
                            font-bold
                        "
                    >

                        AI Recommendations

                    </h2>




                    {
                    recommendationLoading &&
                    (

                        <RecommendationSkeleton />

                    )
                    }



                    {
                    recommendationError &&
                    (

                        <ErrorState

                            message={
                                recommendationErrorMessage?.message ??
                                "Unable to generate recommendations."
                            }

                        />

                    )
                    }




                    {
                    recommendationData &&
                    (

                        <RecommendationList

                            recommendations={
                                recommendationData.recommendations
                            }

                        />

                    )
                    }



                </section>






                {/* Similar Movies */}

                <section className="mt-14">


                    <h2
                        className="
                            mb-12
                            text-3xl
                            font-bold
                        "
                    >

                        Similar Movies

                    </h2>



                    {

                    similarLoading

                    ?

                    <LoadingSkeleton />

                    :

                    <MovieGrid
                        movies={similarMovies}
                    />

                    }


                </section>



            </main>


        </div>

    );

}


export default MovieDetails;