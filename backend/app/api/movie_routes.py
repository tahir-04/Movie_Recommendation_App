from fastapi import APIRouter, HTTPException, Query

from app.services.tmdb_service import TMDBService

router = APIRouter(
    tags=["Movies"]
)

tmdb_service = TMDBService()


@router.get("/trending")
async def get_trending_movies():
    """
    Get Trending Movies
    """
    try:
        return tmdb_service.get_trending_movies()

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


@router.get("/search")
async def search_movies(
    query: str = Query(
        ...,
        min_length=1,
        description="Movie Name",
    )
):
    """
    Search Movies
    """
    try:
        return tmdb_service.search_movies(query)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


@router.get("/{movie_id}")
async def get_movie_details(movie_id: int):
    """
    Get Movie Details
    """
    try:
        return tmdb_service.get_movie_details(movie_id)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )


@router.get("/{movie_id}/similar")
async def get_similar_movies(movie_id: int):
    """
    Get Similar Movies
    """
    try:
        return tmdb_service.get_similar_movies(movie_id)

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e),
        )