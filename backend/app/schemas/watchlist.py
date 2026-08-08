"""
Watchlist Pydantic Schemas
--------------------------

Responsibilities
----------------
- Validate incoming request data
- Define API response models
- Serialize SQLAlchemy ORM objects
"""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


# =============================================================================
# Request Schema
# =============================================================================


class WatchlistCreate(BaseModel):
    """
    Schema used when adding a movie to the watchlist.
    """

    movie_id: int = Field(
        ...,
        gt=0,
        description="TMDB Movie ID",
        examples=[157336],
    )

    title: str = Field(
        ...,
        min_length=1,
        max_length=255,
        description="Movie Title",
        examples=["Interstellar"],
    )

    poster_path: str | None = Field(
        default=None,
        description="Movie poster path returned by TMDB",
        examples=["/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"],
    )

    release_date: str | None = Field(
        default=None,
        description="Movie release date",
        examples=["2014-11-07"],
    )

    rating: float = Field(
        ...,
        ge=0,
        le=10,
        description="TMDB rating",
        examples=[8.7],
    )


# =============================================================================
# Response Schema
# =============================================================================


class WatchlistResponse(BaseModel):
    """
    Schema returned to the frontend.
    """

    id: int

    movie_id: int

    title: str

    poster_path: str | None

    release_date: str | None

    rating: float

    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True,
    )