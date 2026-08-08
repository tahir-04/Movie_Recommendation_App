"""
prompts/sentiment_prompts.py

Prompt templates for AI-powered movie review sentiment analysis.
"""

from typing import List


def build_sentiment_prompt(
    movie_title: str,
    reviews: List[str],
) -> str:
    """
    Build a prompt for analyzing movie review sentiment.

    Args:
        movie_title: Name of the movie
        reviews: List of review strings

    Returns:
        Formatted prompt string
    """

    if not reviews:
        reviews_text = "No reviews available."
    else:
        reviews_text = "\n\n".join(
            f"Review {index + 1}:\n{review.strip()}"
            for index, review in enumerate(reviews)
        )

    prompt = f"""
You are an expert movie review sentiment analysis assistant.

Your task is to analyze audience reviews for the movie:

Movie Title:
"{movie_title}"

========================
REVIEWS
========================

{reviews_text}

========================
INSTRUCTIONS
========================

Analyze all reviews together.

Determine:

1. Positive sentiment percentage
2. Neutral sentiment percentage
3. Negative sentiment percentage

Rules:

- Percentages MUST total exactly 100.
- Consider the overall opinion of all reviews.
- Do NOT classify each review individually.
- Focus on the overall audience sentiment.

Then write a concise summary explaining:

- What viewers liked most
- What viewers disliked most
- Overall audience reaction

The summary should be between 2 and 4 sentences.

========================
IMPORTANT
========================

Return ONLY valid JSON.

Do NOT include:

- Markdown
- Code blocks
- Explanations
- Bullet points
- Notes

Return EXACTLY this JSON format:

{{
    "positive_percentage": 0,
    "neutral_percentage": 0,
    "negative_percentage": 0,
    "overall_summary": ""
}}
"""

    return prompt.strip()