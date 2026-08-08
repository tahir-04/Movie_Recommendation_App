"""
Watchlist Service
-----------------

Responsibilities
----------------
- Add a movie to the watchlist
- Get all watchlist movies
- Get a single movie
- Remove a movie
- Clear the watchlist
- Check if a movie already exists
"""

from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.models import Watchlist
from app.schemas import WatchlistCreate


# =============================================================================
# Check if Movie Exists
# =============================================================================


def movie_exists(db: Session, movie_id: int) -> bool:
    """
    Check whether a movie already exists in the watchlist.
    """

    statement = select(Watchlist).where(
        Watchlist.movie_id == movie_id
    )

    return db.scalar(statement) is not None


# =============================================================================
# Add Movie
# =============================================================================


def add_movie(db: Session, movie: WatchlistCreate) -> Watchlist:
    """
    Add a movie to the watchlist.

    Raises
    ------
    ValueError
        If the movie already exists.
    """

    if movie_exists(db, movie.movie_id):
        raise ValueError("Movie already exists in watchlist.")

    new_movie = Watchlist(
        movie_id=movie.movie_id,
        title=movie.title,
        poster_path=movie.poster_path,
        release_date=movie.release_date,
        rating=movie.rating,
    )

    try:
        db.add(new_movie)
        db.commit()
        db.refresh(new_movie)

        return new_movie

    except SQLAlchemyError:
        db.rollback()
        raise


# =============================================================================
# Get Watchlist
# =============================================================================


def get_watchlist(db: Session) -> list[Watchlist]:
    """
    Return all movies ordered by newest first.
    """

    statement = (
        select(Watchlist)
        .order_by(Watchlist.created_at.desc())
    )

    return list(db.scalars(statement).all())


# =============================================================================
# Get Single Movie
# =============================================================================


def get_movie(
    db: Session,
    movie_id: int,
) -> Watchlist | None:
    """
    Return one movie using its TMDB movie ID.
    """

    statement = select(Watchlist).where(
        Watchlist.movie_id == movie_id
    )

    return db.scalar(statement)


# =============================================================================
# Remove Movie
# =============================================================================


def remove_movie(
    db: Session,
    movie_id: int,
) -> bool:
    """
    Remove a movie from the watchlist.

    Returns
    -------
    True
        Movie deleted.

    False
        Movie not found.
    """

    movie = get_movie(db, movie_id)

    if movie is None:
        return False

    try:
        db.delete(movie)
        db.commit()

        return True

    except SQLAlchemyError:
        db.rollback()
        raise


# =============================================================================
# Clear Watchlist
# =============================================================================


def clear_watchlist(db: Session) -> int:
    """
    Delete every movie from the watchlist.

    Returns
    -------
    int
        Number of deleted movies.
    """

    statement = select(Watchlist)

    movies = list(db.scalars(statement).all())

    deleted_count = len(movies)

    try:
        for movie in movies:
            db.delete(movie)

        db.commit()

        return deleted_count

    except SQLAlchemyError:
        db.rollback()
        raise