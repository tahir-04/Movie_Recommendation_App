from typing import Any

import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry


class HTTPClient:
    """
    Reusable HTTP client with retry support.
    """

    def __init__(
        self,
        timeout: int = 10,
        retries: int = 3,
        backoff_factor: float = 0.5,
    ) -> None:

        self.timeout = timeout

        self.session = requests.Session()

        retry_strategy = Retry(
            total=retries,
            connect=retries,
            read=retries,
            backoff_factor=backoff_factor,
            status_forcelist=[
                429,
                500,
                502,
                503,
                504,
            ],
            allowed_methods=[
                "GET",
                "POST",
                "PUT",
                "DELETE",
            ],
        )

        adapter = HTTPAdapter(
            max_retries=retry_strategy
        )

        self.session.mount(
            "http://",
            adapter,
        )

        self.session.mount(
            "https://",
            adapter,
        )

    # -----------------------------------------------------
    # GET
    # -----------------------------------------------------

    def get(
        self,
        url: str,
        params: dict[str, Any] | None = None,
        headers: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        """
        Perform GET request.
        """

        response = self.session.get(
            url=url,
            params=params,
            headers=headers,
            timeout=self.timeout,
        )

        response.raise_for_status()

        return response.json()

    # -----------------------------------------------------
    # POST
    # -----------------------------------------------------

    def post(
        self,
        url: str,
        json: dict[str, Any] | None = None,
        headers: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        """
        Perform POST request.
        """

        response = self.session.post(
            url=url,
            json=json,
            headers=headers,
            timeout=self.timeout,
        )

        response.raise_for_status()

        if response.content:
            return response.json()

        return {}

    # -----------------------------------------------------
    # PUT
    # -----------------------------------------------------

    def put(
        self,
        url: str,
        json: dict[str, Any] | None = None,
        headers: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        """
        Perform PUT request.
        """

        response = self.session.put(
            url=url,
            json=json,
            headers=headers,
            timeout=self.timeout,
        )

        response.raise_for_status()

        if response.content:
            return response.json()

        return {}

    # -----------------------------------------------------
    # DELETE
    # -----------------------------------------------------

    def delete(
        self,
        url: str,
        headers: dict[str, str] | None = None,
    ) -> dict[str, Any]:
        """
        Perform DELETE request.
        """

        response = self.session.delete(
            url=url,
            headers=headers,
            timeout=self.timeout,
        )

        response.raise_for_status()

        if response.content:
            return response.json()

        return {}

    # -----------------------------------------------------
    # CLOSE
    # -----------------------------------------------------

    def close(self) -> None:
        """
        Close the HTTP session.
        """

        self.session.close()


http_client = HTTPClient()