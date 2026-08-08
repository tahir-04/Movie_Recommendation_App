import json
import logging
import re
from typing import Any

import httpx

from app.config import settings
from app.prompts.recommendation_prompt import (
    build_recommendation_prompt,
)

from app.prompts.sentiment_prompt import (
    build_sentiment_prompt,
)

logger = logging.getLogger(__name__)


class AIService:
    """
    Handles communication with the Groq API.
    """

    def __init__(self) -> None:
        self.api_key = settings.GROQ_API_KEY

        if not self.api_key:
            raise RuntimeError(
                "GROQ_API_KEY not found in backend/.env"
            )

        self.base_url = settings.GROQ_BASE_URL.rstrip("/")
        self.model = settings.GROQ_MODEL
        self.headers = settings.GROQ_HEADERS

    async def generate_recommendations(
        self,
        title: str,
        overview: str,
        genres: list[str],
        release_date: str,
        rating: float,
    ) -> list[dict[str, str]]:
        """
        Generate AI-powered movie recommendations using Groq.
        """

        prompt = build_recommendation_prompt(
            title=title,
            overview=overview,
            genres=genres,
            release_date=release_date,
            rating=rating,
        )

        payload = {
            "model": self.model,
            "temperature": 0.7,
            "max_tokens": 1024,
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are an expert movie recommendation assistant.\n"
                        "Always respond ONLY with valid JSON.\n"
                        "Do not use markdown.\n"
                        "Do not use code blocks."
                    ),
                },
                {
                    "role": "user",
                    "content": prompt,
                },
            ],
        }

        try:
            async with httpx.AsyncClient(
                timeout=settings.REQUEST_TIMEOUT
            ) as client:

                response = await client.post(
                    f"{self.base_url}/chat/completions",
                    headers=self.headers,
                    json=payload,
                )

            response.raise_for_status()

            data = response.json()

            if (
                "choices" not in data
                or len(data["choices"]) == 0
            ):
                raise RuntimeError(
                    "Groq returned an empty response."
                )

            content = (
                data["choices"][0]["message"]["content"]
                .strip()
            )

            logger.info("AI Response Received Successfully")

            return self._extract_json(content)

        except httpx.TimeoutException as exc:
            logger.exception("Groq request timed out.")

            raise TimeoutError(
                "Groq API request timed out."
            ) from exc

        except httpx.HTTPStatusError as exc:
            logger.exception(
                "Groq returned HTTP %s",
                exc.response.status_code,
            )

            try:
                error_message = exc.response.json()
            except Exception:
                error_message = exc.response.text

            raise RuntimeError(
                f"Groq API Error "
                f"({exc.response.status_code}): "
                f"{error_message}"
            ) from exc

        except json.JSONDecodeError as exc:
            logger.exception(
                "Failed to decode AI JSON response."
            )

            raise ValueError(
                "Groq returned invalid JSON."
            ) from exc

        except Exception as exc:
            logger.exception(
                "Unexpected error while generating recommendations."
            )

            raise RuntimeError(
                str(exc)
            ) from exc

    async def analyze_sentiment(
        self,
        movie_title: str,
        reviews: list[str],
    ) -> dict[str, Any]:
        """
        Analyze movie reviews using Groq.
        """

        if not reviews:
            return {
                "positive_percentage": 0,
                "neutral_percentage": 0,
                "negative_percentage": 0,
                "overall_summary": "No reviews available for analysis.",
            }

        prompt = build_sentiment_prompt(
            movie_title=movie_title,
            reviews=reviews,
        )

        payload = {
            "model": self.model,
            "temperature": settings.AI_TEMPERATURE,
            "max_tokens": settings.AI_MAX_TOKENS,
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are an expert movie review sentiment analysis assistant.\n"
                        "Always return ONLY valid JSON.\n"
                        "Do not use markdown.\n"
                        "Do not use code fences.\n"
                        "Do not add explanations outside JSON."
                    ),
                },
                {
                    "role": "user",
                    "content": prompt,
                },
            ],
        }

        try:

            async with httpx.AsyncClient(
                timeout=settings.REQUEST_TIMEOUT
            ) as client:

                response = await client.post(
                    f"{self.base_url}/chat/completions",
                    headers=self.headers,
                    json=payload,
                )

            response.raise_for_status()

            data = response.json()

            content = (
                data["choices"][0]["message"]["content"]
                .strip()
            )

            logger.info("Sentiment analysis completed.")

            return self._extract_sentiment_json(content)

        except Exception as exc:

            logger.exception(
                "Sentiment analysis failed."
            )

            raise RuntimeError(
                str(exc)
            ) from exc

    def _extract_json(
        self,
        content: str,
    ) -> list[dict[str, str]]:
        """
        Extract JSON from Groq response.

        Supports:

        • Raw JSON
        • ```json ... ```
        • Extra explanatory text
        """

        content = re.sub(
            r"^```json",
            "",
            content,
            flags=re.MULTILINE,
        )

        content = re.sub(
            r"^```",
            "",
            content,
            flags=re.MULTILINE,
        )

        content = content.replace(
            "```",
            "",
        ).strip()

        match = re.search(
            r"\{.*\}",
            content,
            re.DOTALL,
        )

        if match:
            content = match.group(0)

        parsed = json.loads(content)

        recommendations = parsed.get(
            "recommendations",
            [],
        )

        if not isinstance(
            recommendations,
            list,
        ):
            raise ValueError(
                "Invalid recommendation format."
            )

        cleaned: list[dict[str, str]] = []

        for movie in recommendations:

            if not isinstance(movie, dict):
                continue

            cleaned.append(
                {
                    "title": str(
                        movie.get(
                            "title",
                            "Unknown",
                        )
                    ),
                    "reason": str(
                        movie.get(
                            "reason",
                            "",
                        )
                    ),
                }
            )

        if not cleaned:
            raise ValueError(
                "No recommendations returned by Groq."
            )

        return cleaned

    def _extract_sentiment_json(
        self,
        content: str,
    ) -> dict[str, Any]:
        """
        Extract sentiment JSON returned by Groq.
        """

        content = re.sub(
            r"^```json",
            "",
            content,
            flags=re.MULTILINE,
        )

        content = re.sub(
            r"^```",
            "",
            content,
            flags=re.MULTILINE,
        )

        content = content.replace(
            "```",
            "",
        ).strip()

        match = re.search(
            r"\{.*\}",
            content,
            re.DOTALL,
        )

        if match:
            content = match.group(0)

        parsed = json.loads(content)

        return {
            "positive_percentage": int(
                parsed.get(
                    "positive_percentage",
                    0,
                )
            ),
            "neutral_percentage": int(
                parsed.get(
                    "neutral_percentage",
                    0,
                )
            ),
            "negative_percentage": int(
                parsed.get(
                    "negative_percentage",
                    0,
                )
            ),
            "overall_summary": str(
                parsed.get(
                    "overall_summary",
                    "",
                )
            ),
        }


ai_service = AIService()