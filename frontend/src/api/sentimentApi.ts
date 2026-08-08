
/**
 * Sentiment Analysis API
 *
 * Handles communication with backend sentiment endpoints.
 */

import axios from "axios";


// =====================================================
// Types
// =====================================================

export interface SentimentResponse {
    positive_percentage: number;
    neutral_percentage: number;
    negative_percentage: number;
    overall_summary: string;
}


// =====================================================
// Axios Instance
// =====================================================

const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000";


const sentimentClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
    timeout: 60000,
});


// =====================================================
// Analyze Sentiment
// =====================================================

export const analyzeSentiment = async (
    movieId: number
): Promise<SentimentResponse> => {

    try {

        const response =
            await sentimentClient.post<SentimentResponse>(
                `/sentiment/${movieId}`
            );


        return response.data;


    } catch (error: unknown) {


        console.error(
            "Sentiment analysis failed:",
            error
        );


        if (axios.isAxiosError(error)) {


            // Backend returned an error response
            if (error.response) {

                throw new Error(
                    error.response.data?.detail ||
                    "Unable to analyze movie sentiment.",
                    {
                        cause : error
                    }
                );

            }


            // Backend not reachable
            if (error.request) {

                throw new Error(
                    "Backend server is not reachable.",
                    {
                        cause : error
                    }
                );

            }

        }


        throw new Error(
            "Something went wrong while analyzing sentiment.",
            {
                cause : error
            }
        );
    }
};