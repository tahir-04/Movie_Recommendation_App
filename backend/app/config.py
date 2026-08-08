"""
Application Configuration
"""

from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# ---------------------------------------------------------
# Project Paths
# ---------------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_FILE = BASE_DIR / ".env"


# ---------------------------------------------------------
# Settings
# ---------------------------------------------------------

class Settings(BaseSettings):
    """
    Centralized application configuration.
    Values are loaded automatically from backend/.env
    """

    model_config = SettingsConfigDict(
        env_file=ENV_FILE,
        extra="ignore",
    )

    # -----------------------------------------------------
    # Application
    # -----------------------------------------------------

    APP_NAME: str = "Movie Recommendation Backend"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True

    # -----------------------------------------------------
    # TMDB
    # -----------------------------------------------------

    TMDB_API_KEY: str
    TMDB_BASE_URL: str = "https://api.themoviedb.org/3"
    TMDB_IMAGE_BASE_URL: str = "https://image.tmdb.org/t/p/w500"

    # -----------------------------------------------------
    # Groq
    # -----------------------------------------------------

    GROQ_API_KEY: str
    GROQ_BASE_URL: str = "https://api.groq.com/openai/v1"
    GROQ_MODEL: str = "llama-3.3-70b-versatile"

    # -----------------------------------------------------
    # AI
    # -----------------------------------------------------

    AI_TEMPERATURE: float = 0.3
    AI_MAX_TOKENS: int = 800

    # -----------------------------------------------------
    # Sentiment
    # -----------------------------------------------------

    MAX_REVIEWS_FOR_SENTIMENT: int = 15
    MAX_REVIEW_LENGTH: int = 800

    # -----------------------------------------------------
    # HTTP
    # -----------------------------------------------------

    REQUEST_TIMEOUT: int = 30

    # -----------------------------------------------------
    # TMDB Headers
    # -----------------------------------------------------

    @property
    def TMDB_HEADERS(self) -> dict[str, str]:
        return {
            "accept": "application/json",
            "Authorization": f"Bearer {self.TMDB_API_KEY}",
        }

    # -----------------------------------------------------
    # Groq Headers
    # -----------------------------------------------------

    @property
    def GROQ_HEADERS(self) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {self.GROQ_API_KEY}",
            "Content-Type": "application/json",
        }

    # -----------------------------------------------------
    # Validation
    # -----------------------------------------------------

    def validate(self) -> None:
        if not self.TMDB_API_KEY:
            raise RuntimeError(
                "TMDB_API_KEY not found in backend/.env"
            )

        if not self.GROQ_API_KEY:
            raise RuntimeError(
                "GROQ_API_KEY not found in backend/.env"
            )


# ---------------------------------------------------------
# Singleton
# ---------------------------------------------------------

settings = Settings()

# ---------------------------------------------------------
# Validate Environment
# ---------------------------------------------------------

settings.validate()