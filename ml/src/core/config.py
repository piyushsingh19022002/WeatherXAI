"""Environment-backed configuration for the WeatherXAI ML service."""

from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Literal

EnvironmentName = Literal["development", "test", "production"]


@dataclass(frozen=True)
class MLServiceConfig:
    """Validated runtime settings for the FastAPI ML service."""

    service_name: str = "weatherxai-ml-service"
    api_version: str = "1"
    host: str = "127.0.0.1"
    port: int = 8100
    environment: EnvironmentName = "development"


def _parse_port(raw_port: str | None) -> int:
    if raw_port is None or not raw_port.strip():
        return 8100
    try:
        port = int(raw_port)
    except ValueError as exc:
        raise ValueError(f"Invalid ML_PORT value: {raw_port!r}") from exc
    if not (1 <= port <= 65535):
        raise ValueError(f"ML_PORT out of range (1-65535): {port}")
    return port


def _parse_environment(raw_env: str | None) -> EnvironmentName:
    if raw_env is None or not raw_env.strip():
        return "development"
    if raw_env in ("development", "test", "production"):
        return raw_env
    raise ValueError(
        f"Invalid ML_ENV value: {raw_env!r}. Expected development, test, or production."
    )


def load_config() -> MLServiceConfig:
    """Load and validate ML service configuration from environment variables."""
    return MLServiceConfig(
        host=os.getenv("ML_HOST", "127.0.0.1").strip() or "127.0.0.1",
        port=_parse_port(os.getenv("ML_PORT")),
        environment=_parse_environment(os.getenv("ML_ENV")),
    )
