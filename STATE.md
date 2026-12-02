# STATE.md — Current Project State

**Last Updated:** 2026-12-02

---

## 1. Current Status Snapshot

| Field | Value |
|---|---|
| **Current Phase** | Phase 02 — Weather Data Backend |
| **Current Task** | Phase 02 Task 01 — Open-Meteo Forecast & Geocoding Client |
| **Phase 00 Status** | Complete |
| **Phase 01 Status** | Complete |
| **Phase 02 Status** | Pending implementation |
| **Repository Maturity** | Pre-Alpha / Foundation Complete |
| **Repository Branch** | `main` |
| **Application Implementation** | Phase 01 Foundation Complete (Phase 02 Pending) |
| **Frontend (React + TS + Vite)** | Initial foundation implemented (`App` shell, Vitest, ESLint, Vite build, Docker image verified) |
| **Express Backend (Node.js + TS)** | Initial foundation implemented (Express 5, `/api/v1/health`, Vitest + Supertest, ESLint, `tsc` build, Docker image verified) |
| **ML Service (Python + FastAPI)** | Initial foundation implemented (Python 3.14.4 `ml/.venv`, FastAPI, `/internal/v1/health`, `pytest`, Docker image verified; heavy ML libs deferred to Phase 07) |
| **Database (PostgreSQL + PostGIS)** | Foundation initialized (`PostgreSQL 16.9` + `PostGIS 3.5` via `postgis/postgis:16-3.5`; `001_enable_postgis.sql` verified) |
| **Docker & Compose** | Foundation implemented (`frontend/`, `backend/`, `ml/` Dockerfiles, `.env.example`, `infra/docker/docker-compose.yml` with healthchecks verified) |
| **Automated Tests & CI** | Local Vitest/Pytest suites passing; `.github/workflows/ci.yml` created (not yet run on GitHub-hosted runner) |

---

## 2. Milestones

### Completed Milestones
- **Phase 00, Task 01:** Complete Repository Reconnaissance and Technical Audit (completed 2026-12-02).
- **Phase 00, Task 02:** Architecture Finalization and Project Governance Setup (completed 2026-12-02).
- **Phase 00, Task 03:** Final Governance Verification and Phase 00 Closure (completed 2026-12-02).
- **Phase 01, Task 01:** Frontend Foundation (completed 2026-12-02).
- **Phase 01, Task 02:** Express Backend Foundation (completed 2026-12-02).
- **Phase 01, Task 03:** FastAPI ML Service Foundation (completed 2026-12-02).
- **Phase 01, Task 04:** PostgreSQL + PostGIS Foundation (completed 2026-12-02).
- **Phase 01, Task 05:** Docker Compose Foundation (completed 2026-12-02).
- **Phase 01, Task 06:** Service Health & Readiness (completed 2026-12-02).
- **Phase 01, Task 07:** GitHub Actions CI Foundation (completed 2026-12-02; Phase 01 complete).

### Current Milestone
- **Phase 02, Task 01:** Open-Meteo Forecast & Geocoding Client (pending implementation; awaiting technical approval).

---

## 3. Pending Tasks (Immediate Queue)

1. Push/open PR on GitHub to trigger `.github/workflows/ci.yml` on GitHub-hosted runners and confirm Phase 02 kickoff.
2. **Phase 02 — Weather Data Backend:**
   - Implement Open-Meteo forecast and geocoding client with runtime schema validation (Zod), caching, and provenance metadata.
   - Initialize `ml/` with Python + FastAPI manifest and `/internal/v1/health` endpoint.
   - Create `infra/docker/docker-compose.yml`, service `Dockerfile`s, `.env.example`, and GitHub Actions CI.
3. **Phase 02 — Weather Data Backend:** Implement Open-Meteo integration and typed weather endpoints in Express.

---

## 4. Accepted Architecture Decisions

- **ADR-001:** Two-service backend — **Node.js + Express + TypeScript** (`backend/`) for main application orchestration and **Python + FastAPI** (`ml/`) as an independently deployable ML inference service.
- **ADR-002:** **PostgreSQL + PostGIS** as the primary database (replaces MongoDB from initial stack notes).
- **Optional Infrastructure:** Redis for caching/rate limiting when justified; Docker & Docker Compose; GitHub Actions CI.

---

## 5. Known Issues & Gaps

- `backend/app/` currently contains FastAPI-style placeholder subdirectories (`app/api/routes/`, `app/core/`, `app/schemas/`, `app/services/`) from the initial scaffold; these will be reorganized to Node.js/Express TypeScript conventions during Phase 01.
- No dependency manifests (`package.json`, `pyproject.toml`), environment templates (`.env.example`), or tests exist yet.
- External dataset access (MOSDAC INSAT-3D/3DR, IMD Best Track, ERA5) and Bhashini API credentials have not yet been provisioned.

---

## 6. External Dependencies & Access Requirements

| Dependency | Purpose | Status |
|---|---|---|
| Open-Meteo API | General weather forecasts & geocoding | Public API (no key required for non-commercial; verify rate limits) |
| LLM Provider (via adapter) | Conversational tool calling & phrasing | API key required (not yet provisioned) |
| Bhashini API | Indian language ASR, NMT, TTS | Access/API availability to be verified |
| MOSDAC INSAT-3D/3DR | Cyclone satellite imagery | Registration & licensing approval required |
| IBTrACS / IMD Best Track | Historical cyclone tracks & intensity | Public/research access & alignment required |
| ERA5 | Environmental predictors for RI model | Copernicus CDS access & subsetting required |

---

## 7. Environment Notes

- **Development Host:** Apple Silicon Mac (ARM64).
- **Selected ML Python Version:** **Python 3.14.4** (`/opt/homebrew/bin/python3.14`) in `ml/.venv/`.
  - PyPI compatibility verified: `xgboost==3.4.1`, `shap==0.54.1`, and `numpy==2.5.5` require `>=3.12` (excluding Python 3.11.16), while `torch==2.15.0`, `shap==0.54.1`, `numpy==2.5.5`, and `pandas==3.1.2` all publish native `cp314` `macosx_arm64` wheels alongside `py3` wheels for `fastapi`, `pydantic`, `uvicorn`, and `xgboost`.
  - Heavy ML dependencies (`torch`, `xgboost`, `shap`, `numpy`, `pandas`) are intentionally deferred until Phase 07.
- **No `.env` files created** as of Phase 01 Task 03.
