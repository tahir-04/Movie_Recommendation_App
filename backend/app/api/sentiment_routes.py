from fastapi import APIRouter, HTTPException, status

from app.schemas.sentiment import SentimentResponse
from app.services.ai_service import ai_service
from app.services.tmdb_service import tmdb_service

router = APIRouter(
    prefix="/sentiment",
    tags=["AI Sentiment Analysis"],
)


@router.post(
    "/{movie_id}",
    response_model=SentimentResponse,
    status_code=status.HTTP_200_OK,
    summary="Analyze Movie Review Sentiment",
    description=(
        "Fetch movie reviews from TMDB and use Groq AI "
        "to generate an overall sentiment analysis."
    ),
)
async def analyze_movie_sentiment(
    movie_id: int,
) -> SentimentResponse:
    """
    Analyze audience sentiment for a movie.

    Workflow

    1. Fetch reviews from TMDB.
    2. Clean review text.
    3. Send reviews to Groq.
    4. Return structured sentiment analysis.
    """

    try:
        movie = tmdb_service.get_movie_details(movie_id)

        movie_title = movie["title"]

        reviews = tmdb_service.get_movie_reviews(movie_id)

        result = await ai_service.analyze_sentiment(
            movie_title=movie_title,
            reviews=reviews,
        )

        if not reviews:

            return SentimentResponse(
                positive_percentage=0,
                neutral_percentage=0,
                negative_percentage=0,
                overall_summary=(
                    "No reviews are available for this movie."
                ),
            )

        sentiment = await ai_service.analyze_sentiment(
            movie_title=movie_title,
            reviews=reviews,
        )

        return SentimentResponse(**sentiment)

    except HTTPException:
        raise

    except Exception as exc:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Sentiment analysis failed: {str(exc)}",
        ) from exc