from typing import List

from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    """
    Request schema sent from the frontend
    to generate AI recommendations.
    """

    title: str = Field(
        ...,
        example="Interstellar"
    )

    overview: str = Field(
        ...,
        example="Earth's future has been riddled by disasters..."
    )

    genres: List[str] = Field(
        ...,
        example=["Science Fiction", "Adventure", "Drama"]
    )

    release_date: str = Field(
        ...,
        example="2014-11-07"
    )

    rating: float = Field(
        ...,
        ge=0,
        le=10,
        example=8.7
    )


class RecommendationItem(BaseModel):
    """
    Represents one AI recommendation.
    """

    title: str = Field(
        ...,
        example="Arrival"
    )

    reason: str = Field(
        ...,
        example="A thoughtful science fiction film with emotional storytelling and strong scientific concepts."
    )


class RecommendationResponse(BaseModel):
    """
    Response returned by the AI Recommendation API.
    """

    recommendations: List[RecommendationItem]