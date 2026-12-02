"""Unit and endpoint tests for the WeatherXAI FastAPI ML service."""

from __future__ import annotations

from datetime import datetime

import pytest
from fastapi.testclient import TestClient

from src.core.config import MLServiceConfig, load_config
from src.main import create_app


def test_health_endpoint_returns_expected_metadata() -> None:
    config = MLServiceConfig(environment="test")
    client = TestClient(create_app(config))

    response = client.get("/internal/v1/health")

    assert response.status_code == 200
    payload = response.json()
    assert payload["success"] is True
    assert payload["service"] == "weatherxai-ml-service"
    assert payload["status"] == "healthy"
    assert payload["version"] == "1"
    assert payload["environment"] == "test"

    parsed = datetime.fromisoformat(payload["timestamp"])
    assert parsed.tzinfo is not None


def test_unknown_route_returns_404_json_envelope() -> None:
    client = TestClient(create_app(MLServiceConfig(environment="test")))

    response = client.get("/internal/v1/does-not-exist")

    assert response.status_code == 404
    payload = response.json()
    assert payload["error"]["code"] == "NOT_FOUND"
    assert isinstance(payload["error"]["requestId"], str)


def test_config_validation_rejects_invalid_port(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("ML_PORT", "not-a-number")
    with pytest.raises(ValueError, match="Invalid ML_PORT"):
        load_config()

    monkeypatch.setenv("ML_PORT", "70000")
    with pytest.raises(ValueError, match="out of range"):
        load_config()
