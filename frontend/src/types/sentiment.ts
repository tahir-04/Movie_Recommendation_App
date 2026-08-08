/**
 * Sentiment Analysis Types
 *
 * Defines TypeScript types for AI-generated
 * movie review sentiment analysis.
 */


// =====================================================
// Sentiment Response
// =====================================================

export interface SentimentResponse {

    /**
     * Percentage of positive reviews
     */
    positive_percentage: number;


    /**
     * Percentage of neutral reviews
     */
    neutral_percentage: number;


    /**
     * Percentage of negative reviews
     */
    negative_percentage: number;


    /**
     * AI-generated summary of audience sentiment
     */
    overall_summary: string;
}



// =====================================================
// Sentiment Chart Data
// =====================================================

export interface SentimentChartData {

    /**
     * Sentiment category name
     */
    name: "Positive" | "Neutral" | "Negative";


    /**
     * Percentage value
     */
    value: number;
}



// =====================================================
// Sentiment Component Props
// =====================================================

export interface SentimentCardProps {

    /**
     * Sentiment analysis result
     */
    sentiment: SentimentResponse;
}