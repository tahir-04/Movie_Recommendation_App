/**
 * useAnalyzeSentiment Hook
 *
 * React Query mutation hook for
 * AI-powered movie review sentiment analysis.
 */


import { useMutation } from "@tanstack/react-query";

import {
    analyzeSentiment,
} from "../api/sentimentApi";

import type {
    SentimentResponse,
} from "../types/sentiment";


// =====================================================
// Hook
// =====================================================

export const useAnalyzeSentiment = () => {


    return useMutation<
        SentimentResponse,
        Error,
        number
    >({

        /**
         * API mutation function
         *
         * Receives movieId
         * Returns sentiment analysis
         */
        mutationFn: async (
            movieId: number
        ) => {

            return await analyzeSentiment(
                movieId
            );

        },


        /**
         * Runs when request succeeds
         */
        onSuccess: (
            data
        ) => {

            console.log(
                "Sentiment analysis completed:",
                data
            );

        },


        /**
         * Runs when request fails
         */
        onError: (
            error
        ) => {

            console.error(
                "Sentiment analysis failed:",
                error.message
            );

        },

    });
};