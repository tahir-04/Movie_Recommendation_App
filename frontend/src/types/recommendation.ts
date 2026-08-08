/**
 * ==========================================================
 * AI Recommendation Types
 * ==========================================================
 */

/**
 * One movie recommendation returned by the AI.
 */
export interface Recommendation {
    title: string;
    reason: string;
}

/**
 * Request body sent to the backend.
 */
export interface RecommendationRequest {
    title: string;
    overview: string;
    genres: string[];
    release_date: string;
    rating: number;
}

/**
 * Response returned from the backend.
 */
export interface RecommendationResponse {
    recommendations: Recommendation[];
}

/**
 * API error response.
 */
export interface RecommendationError {
    detail: string;
}

/**
 * React state for AI recommendations.
 */
export interface RecommendationState {
    recommendations: Recommendation[];
    isLoading: boolean;
    isError: boolean;
    error: string | null;
}