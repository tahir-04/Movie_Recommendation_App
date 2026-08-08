from typing import Any

import requests
from fastapi import HTTPException

from app.config import settings


class TMDBService:
    """
    Service responsible for communicating with TMDB API.
    """

    def __init__(self):
        self.base_url = settings.TMDB_BASE_URL.rstrip("/")

        self.headers = settings.TMDB_HEADERS
        self.timeout = settings.REQUEST_TIMEOUT

    # ---------------------------------------------------------
    # Generic Request Handler
    # ---------------------------------------------------------

    def _request(
        self,
        endpoint: str,
        params: dict | None = None,
    ) -> dict[str, Any]:

        url = f"{self.base_url}{endpoint}"

        try:

            response = requests.get(
                url,
                headers=self.headers,
                params=params,
                timeout=self.timeout,
            )

            response.raise_for_status()

            return response.json()

        except requests.exceptions.Timeout:

            raise HTTPException(
                status_code=504,
                detail="TMDB request timed out.",
            )

        except requests.exceptions.ConnectionError:

            raise HTTPException(
                status_code=503,
                detail="Unable to connect to TMDB.",
            )

        except requests.exceptions.HTTPError:

            if response.status_code == 401:
                raise HTTPException(
                    status_code=401,
                    detail="Invalid TMDB API Key.",
                )

            if response.status_code == 404:
                raise HTTPException(
                    status_code=404,
                    detail="Movie not found.",
                )

            raise HTTPException(
                status_code=response.status_code,
                detail=response.text,
            )

        except Exception as e:

            raise HTTPException(
                status_code=500,
                detail=str(e),
            )

    # ---------------------------------------------------------
    # Trending Movies
    # ---------------------------------------------------------

    def get_trending_movies(self):

        return self._request(
            "/trending/movie/day"
        )

    # ---------------------------------------------------------
    # Search Movies
    # ---------------------------------------------------------

    def search_movies(
        self,
        query: str,
        page: int = 1,
    ):

        if not query.strip():
            raise HTTPException(
                status_code=400,
                detail="Search query cannot be empty.",
            )

        return self._request(
            "/search/movie",
            {
                "query": query,
                "page": page,
                "include_adult": False,
            },
        )

    # ---------------------------------------------------------
    # Movie Details
    # ---------------------------------------------------------

    def get_movie_details(
        self,
        movie_id: int,
    ):

        return self._request(
            f"/movie/{movie_id}"
        )

    # ---------------------------------------------------------
    # Similar Movies
    # ---------------------------------------------------------

    def get_similar_movies(
        self,
        movie_id: int,
    ):

        return self._request(
            f"/movie/{movie_id}/similar"
        )

    # ---------------------------------------------------------
    # Movie Reviews
    # ---------------------------------------------------------

    def get_movie_reviews(
        self,
        movie_id: int,
    ) -> list[str]:
        """
        Fetch movie reviews from TMDB and return cleaned review text
        for AI sentiment analysis.
        """

        response = self._request(
            f"/movie/{movie_id}/reviews"
        )

        reviews: list[str] = []

        results = response.get("results", [])

        for review in results[: settings.MAX_REVIEWS_FOR_SENTIMENT]:

            content = review.get("content", "").strip()

            if not content:
                continue

            if len(content) > settings.MAX_REVIEW_LENGTH:
                content = (
                    content[: settings.MAX_REVIEW_LENGTH]
                    + "..."
                )

            reviews.append(content)

        return reviews

    # ---------------------------------------------------------
    # Popular Movies
    # ---------------------------------------------------------

    def get_popular_movies(
        self,
        page: int = 1,
    ):

        return self._request(
            "/movie/popular",
            {
                "page": page,
            },
        )

    # ---------------------------------------------------------
    # Top Rated Movies
    # ---------------------------------------------------------

    def get_top_rated_movies(
        self,
        page: int = 1,
    ):

        return self._request(
            "/movie/top_rated",
            {
                "page": page,
            },
        )

    # ---------------------------------------------------------
    # Upcoming Movies
    # ---------------------------------------------------------

    def get_upcoming_movies(
        self,
        page: int = 1,
    ):

        return self._request(
            "/movie/upcoming",
            {
                "page": page,
            },
        )

    # ---------------------------------------------------------
    # Genres
    # ---------------------------------------------------------

    def get_genres(self):

        return self._request(
            "/genre/movie/list"
        )


tmdb_service = TMDBService()