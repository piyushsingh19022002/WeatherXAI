# CHANGELOG.md

All notable changes to **WeatherXAI** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Phase 01, Task 07 (GitHub Actions CI Foundation):**
  - Created `.github/workflows/ci.yml` (`push` and `pull_request` on `main`, `contents: read` permissions) with `frontend`, `backend`, `ml` (Python 3.14), and `docker` (Compose config + app image builds) jobs.
  - Documented CI workflow in `Readme.md` and closed Phase 01.
- **Phase 01, Task 06 (Service Health & Readiness):**
  - Added Docker `healthcheck` probes in `infra/docker/docker-compose.yml` for `frontend` (`wget`), `backend` (Node `fetch /api/v1/health`), `ml` (Python `urllib.request /internal/v1/health`), and `db` (`pg_isready`).
  - Documented liveness vs. readiness vs. application integration semantics in `infra/docker/README.md` and verified all four containers reach `healthy` status.
- **Phase 01, Task 05 (Docker Compose Foundation):**
  - Created `frontend/Dockerfile` (`node:22-alpine` + non-root `nginx:1.27-alpine`), `backend/Dockerfile` (`node:22-alpine`, non-root `node`), `ml/Dockerfile` (`python:3.14-slim`, non-root `appuser`), and `.dockerignore` files for all three services.
  - Created root `.env.example` with placeholder-only local configuration and `infra/docker/docker-compose.yml` (`frontend`, `backend`, `ml`, `db` with `platform: linux/amd64` for `postgis/postgis:16-3.5`, `weatherxai_net`, and `weatherxai_pgdata` volume) plus `infra/docker/README.md`.
  - Verified `docker compose config`, `build`, `up -d`, frontend/backend HTTP 200, ML Uvicorn startup, PostGIS 3.5 extension, and clean `down` preserving `docker_weatherxai_pgdata`.
- **Phase 01, Task 04 (PostgreSQL + PostGIS Foundation):**
  - Selected **PostgreSQL 16 + PostGIS 3.5** (`postgis/postgis:16-3.5`, run with `--platform linux/amd64` on Apple Silicon).
  - Created `infra/database/README.md` (version rationale, environment-variable contract, migration instructions) and `infra/database/migrations/001_enable_postgis.sql` (idempotent `CREATE EXTENSION IF NOT EXISTS postgis;`).
  - Verified migration idempotency and `PostGIS_Version()` (`3.5`) in a disposable container.
- **Phase 01, Task 03 (FastAPI ML Service Foundation):**
  - Verified Apple Silicon (`arm64`) PyPI wheel & Python compatibility; selected **Python 3.14.4** in isolated `ml/.venv/`.
  - Added `ml/requirements.txt` (`fastapi`, `uvicorn`, `pydantic`, `pytest`, `httpx`; heavy ML packages deferred to Phase 07).
  - Implemented FastAPI ML service (`ml/src/main.py`, `ml/src/core/config.py`, `ml/src/core/errors.py`, `ml/src/api/routes/health.py`) exposing `GET /internal/v1/health`.
  - Added pytest tests in `ml/tests/test_health.py`.
- **Phase 01, Task 02 (Express Backend Foundation):**
  - Initialized `backend/` with Express 5, TypeScript (`strict: true`, ES modules), ESLint, and Vitest + Supertest.
  - Implemented `GET /api/v1/health`, validated environment config (`PORT`, `NODE_ENV`, `CORS_ORIGIN`), request IDs, security headers, 404 JSON envelope, and centralized error handling.
  - Added integration tests in `backend/tests/health.test.ts`.
- **Phase 01, Task 01 (Frontend Foundation):**
  - Initialized `frontend/` with React 19, TypeScript (`strict: true`), Vite, ESLint, and Vitest + React Testing Library.
  - Implemented initial WeatherXAI dashboard shell (`Header`, `HomePage`, `WeatherOverviewCard`, `CycloneOverviewCard`, `AssistantOverviewCard`) with dark navy/blue UI, disconnected-service indicators, and mandatory IMD non-official warning disclaimer.
  - Added unit tests in `frontend/src/App.test.tsx`.
- Completed Phase 00 (Repository Audit and Planning) — all governance, architecture, and ADR documents verified and Phase 00 closed.
- Completed Phase 00 Task 01 repository reconnaissance and technical audit.
- Established permanent architecture and engineering governance documentation:
  - `AGENTS.md` (agent rules, service boundaries, coding standards, safety rules, and completion report format)
  - `STATE.md` (accurate pre-alpha project state tracker)
  - `ROADMAP.md` (11-phase implementation plan from Phase 00 to Phase 10)
  - `docs/architecture/ARCHITECTURE.md` (system design, service boundaries, data/ML/LLM flows, and Mermaid diagrams)
  - `docs/architecture/decisions/ADR-001-backend-service-boundaries.md` (Express main backend + FastAPI ML service)
  - `docs/architecture/decisions/ADR-002-database-selection.md` (PostgreSQL + PostGIS over MongoDB)

### Changed
- Updated `Readme.md` to reflect the approved Express + FastAPI + PostgreSQL/PostGIS architecture and link to governance/architecture docs.

### Notes
- No application source code, dependency manifests, Docker configurations, database migrations, or automated tests have been implemented yet.
