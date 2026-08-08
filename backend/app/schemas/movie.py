from pydantic import BaseModel, Field


class Genre(BaseModel):
    id: int
    name: str


class MovieSummary(BaseModel):
    id: int
    title: str
    overview: str | None = None
    poster_path: str | None = None
    backdrop_path: str | None = None
    release_date: str | None = None
    vote_average: float = 0.0
    vote_count: int = 0
    popularity: float = 0.0
    adult: bool = False
    original_language: str | None = None


class MovieListResponse(BaseModel):
    page: int
    total_pages: int
    total_results: int
    results: list[MovieSummary]


class MovieDetails(BaseModel):
    id: int
    title: str

    overview: str | None = None
    tagline: str | None = None

    poster_path: str | None = None
    backdrop_path: str | None = None

    release_date: str | None = None

    runtime: int | None = None

    status: str | None = None

    homepage: str | None = None

    imdb_id: str | None = None

    vote_average: float = 0.0
    vote_count: int = 0
    popularity: float = 0.0

    genres: list[Genre] = Field(default_factory=list)

    original_language: str | None = None
    original_title: str | None = None

    adult: bool = False
    video: bool = False


class ErrorResponse(BaseModel):
    detail: str