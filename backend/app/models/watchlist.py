"""
Watchlist Model
---------------

Stores movies saved by the user.

This table is used for the Watchlist feature implemented in Phase 4.
"""

from datetime import datetime

from sqlalchemy import DateTime, Float, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Watchlist(Base):
    """
    Watchlist table.
    """

    __tablename__ = "watchlist"

    # -------------------------------------------------------------------------
    # Primary Key
    # -------------------------------------------------------------------------

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True,
    )

    # -------------------------------------------------------------------------
    # TMDB Movie ID
    # -------------------------------------------------------------------------

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True,
    )

    movie_id: Mapped[int] = mapped_column(
        Integer,
        unique=True,
        nullable=False,
        index=True,
    )

    # -------------------------------------------------------------------------
    # Movie Information
    # -------------------------------------------------------------------------

    title: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    poster_path: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True,
    )

    release_date: Mapped[str | None] = mapped_column(
        String(20),
        nullable=True,
    )

    rating: Mapped[float] = mapped_column(
        Float,
        nullable=False,
        default=0.0,
    )

    # -------------------------------------------------------------------------
    # Metadata
    # -------------------------------------------------------------------------

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )

    # -------------------------------------------------------------------------
    # String Representation
    # -------------------------------------------------------------------------

    def __repr__(self) -> str:
        return (
            f"Watchlist("
            f"id={self.id}, "
            f"movie_id={self.movie_id}, "
            f"title='{self.title}')"
        )