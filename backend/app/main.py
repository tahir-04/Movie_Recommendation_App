"""
Main FastAPI Application

Responsibilities
----------------
- Initialize FastAPI
- Configure CORS
- Register API routers
- Create database tables
- Global exception handling
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.database import create_database

from app.api.movie_routes import router as movie_router
from app.api.watchlist_routes import router as watchlist_router
from app.api.recommendation_routes import (
    router as recommendation_router,
)
from app.api.sentiment_routes import (
    router as sentiment_router,
)


# =============================================================================
# Application Lifespan
# =============================================================================

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Runs once when the application starts
    and once when it shuts down.
    """

    create_database()

    print("=" * 60)
    print(f"🎬 {settings.APP_NAME} Started Successfully")
    print(f"Version : {settings.APP_VERSION}")
    print("=" * 60)

    yield

    print("=" * 60)
    print(f"🛑 {settings.APP_NAME} Shutdown")
    print("=" * 60)


# =============================================================================
# FastAPI Application
# =============================================================================

app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for the AI Movie Recommendation Application",
    version=settings.APP_VERSION,
    debug=settings.DEBUG,
    lifespan=lifespan,
)

# =============================================================================
# CORS Configuration
# =============================================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =============================================================================
# Register Routers
# =============================================================================

app.include_router(
    movie_router,
    prefix="/movies",
    tags=["Movies"],
)

app.include_router(
    watchlist_router,
    tags=["Watchlist"],
)

app.include_router(
    recommendation_router,
    tags=["AI Recommendations"],
)

app.include_router(
    sentiment_router,
    tags=["AI Sentiment Analysis"],
)

# =============================================================================
# Root Endpoint
# =============================================================================

@app.get("/", status_code=status.HTTP_200_OK)
async def home():
    """
    Root endpoint.
    """

    return {
        "message": f"{settings.APP_NAME} Running",
        "version": settings.APP_VERSION,
        "status": "Healthy",
        "documentation": "/docs",
    }


# =============================================================================
# Health Check
# =============================================================================

@app.get("/health", status_code=status.HTTP_200_OK)
async def health_check():
    """
    Health check endpoint.
    """

    return {
        "status": "UP",
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
    }


# =============================================================================
# Global Exception Handler
# =============================================================================

@app.exception_handler(Exception)
async def global_exception_handler(
    request: Request,
    exc: Exception,
):
    """
    Catch all unhandled exceptions.
    """

    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "message": "Internal Server Error",
            "details": str(exc),
        },
    )