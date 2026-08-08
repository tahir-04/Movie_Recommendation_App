"""
Schemas Package

Exports all Pydantic schemas used throughout the application.

Example:
    from app.schemas import WatchlistCreate, WatchlistResponse
"""

from .watchlist import (
    WatchlistCreate,
    WatchlistResponse,
)

__all__ = [
    "WatchlistCreate",
    "WatchlistResponse",
]