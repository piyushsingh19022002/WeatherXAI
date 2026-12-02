"""Internal health check route for the WeatherXAI ML service."""

from __future__ import annotations

from datetime import datetime, timezone

from fastapi import APIRouter
from pydantic import BaseModel

from src.core.config import MLServiceConfig


class HealthResponse(BaseModel):
    """Typed health payload confirming FastAPI operational status only."""

    success: bool
    service: str
    status: str
    timestamp: str
    version: str
    environment: str


def create_health_router(config: MLServiceConfig) -> APIRouter:
    """Create the /internal/v1/health router."""
    router = APIRouter(tags=["health"])

    @router.get("/health", response_model=HealthResponse)
    async def health_check() -> HealthResponse:
        return HealthResponse(
            success=True,
            service=config.service_name,
            status="healthy",
            timestamp=datetime.now(timezone.utc).isoformat(),
            version=config.api_version,
            environment=config.environment,
        )

    return router
