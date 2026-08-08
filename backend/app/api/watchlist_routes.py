"""
Watchlist API Routes
--------------------

Responsibilities
----------------
- Add a movie to the watchlist
- Get all watchlist movies
- Remove a movie from the watchlist
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import (
    WatchlistCreate,
    WatchlistResponse,
)
from app.services.watchlist_service import (
    add_movie,
    get_watchlist,
    remove_movie,
)

router = APIRouter(
    prefix="/watchlist",
    tags=["Watchlist"],
)


# =============================================================================
# Add Movie
# =============================================================================


@router.post(
    "",
    response_model=WatchlistResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Add movie to watchlist",
    description="Save a movie into the user's watchlist.",
)
def add_movie_to_watchlist(
    movie: WatchlistCreate,
    db: Session = Depends(get_db),
):
    """
    Add a movie to the watchlist.
    """

    try:
        return add_movie(db, movie)

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc

    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to save movie.",
        ) from exc


# =============================================================================
# Get Watchlist
# =============================================================================


@router.get(
    "",
    response_model=list[WatchlistResponse],
    status_code=status.HTTP_200_OK,
    summary="Get watchlist",
    description="Return all movies saved in the watchlist.",
)
def get_all_watchlist_movies(
    db: Session = Depends(get_db),
):
    """
    Return every movie stored in the watchlist.
    """

    return get_watchlist(db)


# =============================================================================
# Delete Movie
# =============================================================================


@router.delete(
    "/{movie_id}",
    status_code=status.HTTP_200_OK,
    summary="Remove movie",
    description="Remove a movie from the watchlist using its TMDB movie ID.",
)
def delete_movie_from_watchlist(
    movie_id: int,
    db: Session = Depends(get_db),
):
    """
    Remove a movie from the watchlist.
    """

    try:
        deleted = remove_movie(db, movie_id)

        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Movie not found in watchlist.",
            )

        return {
            "message": "Movie removed from watchlist successfully."
        }

    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to remove movie.",
        ) from exc