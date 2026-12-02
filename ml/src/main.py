"""FastAPI application factory and Uvicorn entrypoint for WeatherXAI ML."""

from __future__ import annotations

import uuid
from collections.abc import Awaitable, Callable

from fastapi import FastAPI, Request, Response

from src.api.routes.health import create_health_router
from src.core.config import MLServiceConfig, load_config
from src.core.errors import register_error_handlers


def create_app(config: MLServiceConfig | None = None) -> FastAPI:
    """Build and configure the FastAPI ML service instance."""
    resolved_config = config or load_config()

    app = FastAPI(
        title="WeatherXAI ML Service",
        version=resolved_config.api_version,
        docs_url="/internal/v1/docs",
        openapi_url="/internal/v1/openapi.json",
    )

    @app.middleware("http")
    async def attach_request_id(
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        request_id = str(uuid.uuid4())
        request.state.request_id = request_id
        response = await call_next(request)
        response.headers["X-Request-Id"] = request_id
        return response

    app.include_router(
        create_health_router(resolved_config),
        prefix="/internal/v1",
    )
    register_error_handlers(app)
    return app


app = create_app()
