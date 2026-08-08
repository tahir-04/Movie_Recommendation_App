from pydantic import BaseModel, Field


class SentimentResponse(BaseModel):
    """
    Response schema for AI sentiment analysis.
    """

    positive_percentage: int = Field(
        ...,
        ge=0,
        le=100,
        description="Percentage of positive reviews.",
        example=82,
    )

    neutral_percentage: int = Field(
        ...,
        ge=0,
        le=100,
        description="Percentage of neutral reviews.",
        example=12,
    )

    negative_percentage: int = Field(
        ...,
        ge=0,
        le=100,
        description="Percentage of negative reviews.",
        example=6,
    )

    overall_summary: str = Field(
        ...,
        description="AI-generated summary of audience sentiment.",
        example=(
            "Most viewers praised the visuals, performances, "
            "and storytelling. A small number of users felt the "
            "movie was slow-paced, but overall audience reception "
            "was overwhelmingly positive."
        ),
    )

    model_config = {
        "json_schema_extra": {
            "example": {
                "positive_percentage": 82,
                "neutral_percentage": 12,
                "negative_percentage": 6,
                "overall_summary": (
                    "Most viewers praised the visuals, performances, "
                    "and storytelling. A few mentioned slow pacing, "
                    "but the overall audience sentiment is highly positive."
                ),
            }
        }
    }