from typing import List


def build_recommendation_prompt(
    title: str,
    overview: str,
    genres: List[str],
    release_date: str,
    rating: float,
) -> str:
    """
    Builds the prompt sent to the AI model.

    The AI is instructed to return ONLY valid JSON
    so that the backend can parse the response safely.
    """

    genre_text = ", ".join(genres)

    prompt = f"""
You are an expert movie recommendation assistant.

Your task is to recommend movies that are genuinely similar to the movie below.

Movie Information
-----------------
Title: {title}

Overview:
{overview}

Genres:
{genre_text}

Release Date:
{release_date}

TMDB Rating:
{rating}/10


Instructions
------------

Recommend EXACTLY FIVE movies.

Recommendations should be based on:

- Genre
- Story themes
- Atmosphere
- Tone
- Emotional impact
- Narrative style
- Character development

Avoid recommending the same movie.

Avoid duplicate recommendations.

For every recommendation provide:

1. Movie title

2. A concise explanation (2-3 sentences) describing why it is a good recommendation.


VERY IMPORTANT

Return ONLY valid JSON.

Do NOT include:

- Markdown
- Code fences
- Triple backticks
- Notes
- Bullet points
- Explanations outside JSON

The JSON MUST exactly follow this schema:

{{
    "recommendations": [
        {{
            "title": "Movie Title",
            "reason": "Why this movie is recommended."
        }}
    ]
}}

Return EXACTLY five recommendation objects.
"""

    return prompt.strip()