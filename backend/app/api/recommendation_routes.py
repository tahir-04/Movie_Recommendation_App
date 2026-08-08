from fastapi import APIRouter, HTTPException, status

from app.schemas.recommendation import (
    RecommendationRequest,
    RecommendationResponse,
)

from app.services.ai_service import ai_service

router = APIRouter(
    prefix="/recommend",
    tags=["AI Recommendations"],
)


@router.post(
    "",
    response_model=RecommendationResponse,
    summary="Generate AI Movie Recommendations",
    description=(
        "Generate five AI-powered movie recommendations "
        "based on the selected movie."
    ),
)
async def generate_recommendations(
    request: RecommendationRequest,
):
    """
    Generate AI recommendations for a movie.
    """

    try:

        recommendations = await ai_service.generate_recommendations(
            title=request.title,
            overview=request.overview,
            genres=request.genres,
            release_date=request.release_date,
            rating=request.rating,
        )

        return RecommendationResponse(
            recommendations=recommendations
        )

    except ValueError as exc:

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )

    except PermissionError as exc:

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(exc),
        )

    except TimeoutError as exc:

        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail=str(exc),
        )

    except ConnectionError as exc:

        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        )

    except Exception as exc:

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate recommendations: {str(exc)}",
        )