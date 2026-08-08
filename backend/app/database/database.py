"""
Database Configuration
----------------------

This module is responsible for:

1. Creating the SQLite database engine
2. Creating SQLAlchemy sessions
3. Providing the Base model for ORM models
4. Providing FastAPI database dependency
5. Creating database tables during application startup
"""

from pathlib import Path
from typing import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

# =============================================================================
# Database Path Configuration
# =============================================================================

# Project structure:
#
# backend/
# │
# ├── movie.db
# └── app/
#     └── database/
#         └── database.py
#

BASE_DIR = Path(__file__).resolve().parents[2]

DATABASE_PATH = BASE_DIR / "movie.db"

DATABASE_URL = f"sqlite:///{DATABASE_PATH}"

# Create parent directory if it doesn't exist
DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)

# =============================================================================
# SQLAlchemy Engine
# =============================================================================

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},
    echo=False,  # Change to True while debugging SQL queries
)

# =============================================================================
# Session Factory
# =============================================================================

SessionLocal = sessionmaker(
    bind=engine,
    autocommit=False,
    autoflush=False,
)

# =============================================================================
# Base Model
# =============================================================================


class Base(DeclarativeBase):
    """
    Base class for all SQLAlchemy ORM models.
    """

    pass


# =============================================================================
# FastAPI Database Dependency
# =============================================================================


def get_db() -> Generator[Session, None, None]:
    """
    FastAPI dependency that provides a database session.

    Example
    -------
    @router.get("/")
    def get_movies(db: Session = Depends(get_db)):
        ...

    The session is automatically closed after the request finishes.
    """

    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


# =============================================================================
# Database Initialization
# =============================================================================


def create_database() -> None:
    """
    Create all database tables.

    This function should be called once during FastAPI startup.

    Example
    -------
    app = FastAPI()

    @app.on_event("startup")
    def startup():
        create_database()
    """

    # Import every model here before create_all()
    # so SQLAlchemy knows about all tables.

    from app.models.watchlist import Watchlist  # noqa: F401

    Base.metadata.create_all(bind=engine)