import { useMutation } from "@tanstack/react-query";

import { generateRecommendations } from "../api/recommendationApi";

import type {
    RecommendationRequest,
    RecommendationResponse,
} from "../types/recommendation";

/**
 * React Query hook for generating AI movie recommendations.
 */
export const useGenerateRecommendations = () => {
    return useMutation<
        RecommendationResponse,
        Error,
        RecommendationRequest
    >({
        mutationFn: generateRecommendations,

        onSuccess: (data) => {
            console.log(
                "AI recommendations generated successfully.",
                data
            );
        },

        onError: (error) => {
            console.error(
                "Failed to generate AI recommendations.",
                error.message
            );
        },
    });
};