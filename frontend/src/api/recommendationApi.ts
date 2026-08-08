import axios from "axios";

import type{
    RecommendationRequest,
    RecommendationResponse,
} from "../types/recommendation";

/**
 * Backend API Base URL
 */
const API_BASE_URL = "http://127.0.0.1:8000";

/**
 * Axios instance
 */
const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
    },
});

/**
 * Generate AI movie recommendations.
 */
export const generateRecommendations = async (
    movie: RecommendationRequest
): Promise<RecommendationResponse> => {
    try {
        const response = await api.post<RecommendationResponse>(
            "/recommend",
            movie
        );

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(
                error.response?.data?.detail ??
                    "Failed to generate AI recommendations.",
                {
                    cause: error,
                }
            );
        }

        throw new Error(
            "An unexpected error occurred while generating recommendations.",
            {
                cause: error,
            }
        );
    }
};

/**
 * Export API instance
 * (useful if additional AI endpoints are added later)
 */
export default api;