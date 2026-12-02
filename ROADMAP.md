# ROADMAP.md — WeatherXAI Implementation Roadmap

This roadmap tracks all 11 phases of WeatherXAI from initial audit through production-ready deployment.

**Legend:** `[x]` Completed | `[-]` In Progress | `[ ]` Pending

---

## Phase 00 — Repository Audit and Planning
- **Status:** Complete
- **Objectives:** Inspect repository baseline, finalize architecture decisions, and establish governance documentation.
- **Tasks:**
  - [x] Task 01: Complete repository reconnaissance and technical audit.
  - [x] Task 02: Finalize architecture (`ARCHITECTURE.md`, `ADR-001`, `ADR-002`) and governance docs (`AGENTS.md`, `STATE.md`, `ROADMAP.md`, `CHANGELOG.md`, `Readme.md`).
  - [x] Task 03: Final governance verification and Phase 00 closure.
- **Dependencies:** None.
- **Deliverables:** Technical audit report, `AGENTS.md`, `STATE.md`, `ARCHITECTURE.md`, ADRs, `ROADMAP.md`, `CHANGELOG.md`, updated `Readme.md`.
- **Testing Requirements:** Documentation consistency, link verification, and architecture alignment review.
- **Completion Criteria:** All governance docs reviewed and approved; zero unresolved stack conflicts.

---

## Phase 01 — Foundation and DevOps
- **Status:** Complete
- **Objectives:** Establish runnable, containerized skeletons for Frontend, Express Backend, FastAPI ML Service, and PostgreSQL/PostGIS with CI.
- **Tasks:**
  - [x] Task 01: Initialize `frontend/` with React + TypeScript + Vite.
  - [x] Task 02: Reorganize `backend/` to Node.js + Express + TypeScript conventions and initialize `package.json` + `tsconfig.json`.
  - [x] Task 03: Verify Apple Silicon-compatible Python version for PyTorch, XGBoost, FastAPI, and SHAP, and initialize `ml/` with Python + FastAPI manifest and `/internal/v1/health` endpoint.
  - [x] Task 04: Establish PostgreSQL 16 + PostGIS 3.5 foundation (`infra/database/README.md`, `infra/database/migrations/001_enable_postgis.sql`, env var contract).
  - [x] Task 05: Create `infra/docker/docker-compose.yml`, service `Dockerfile`s, `.dockerignore`s, and root `.env.example` (Docker Compose foundation).
  - [x] Task 06: Configure Docker service health checks and process readiness for `frontend`, `backend`, `ml`, and `db`.
  - [x] Task 07: Configure GitHub Actions CI for linting, type-checking, and smoke tests.
- **Dependencies:** Phase 00.
- **Deliverables:** Working `docker compose up` stack with `/health` endpoints and green CI.
- **Testing Requirements:** Healthcheck smoke tests for Express, FastAPI, and PostgreSQL/PostGIS connectivity.
- **Completion Criteria:** All services build, boot cleanly, and pass CI checks.

---

## Phase 02 — Weather Data Backend
- **Status:** Pending
- **Objectives:** Implement grounded general weather forecasting and geocoding in the Express backend.
- **Tasks:**
  - [ ] Implement Open-Meteo forecast and geocoding client with runtime schema validation (Zod).
  - [ ] Add caching (Redis or PostgreSQL) and upstream timeout/error handling.
  - [ ] Expose `GET /api/v1/weather/current`, `GET /api/v1/weather/forecast`, and `GET /api/v1/locations/search`.
  - [ ] Attach provenance (`source`, `fetched_at`, `valid_time`, `units`) to all responses.
- **Dependencies:** Phase 01.
- **Deliverables:** Typed weather REST endpoints and OpenAPI specification in `docs/api/`.
- **Testing Requirements:** Unit tests with mocked Open-Meteo payloads; integration tests for cache and error states.
- **Completion Criteria:** Weather endpoints return validated, provenance-tagged data and handle upstream failures cleanly.

---

## Phase 03 — Weather Frontend
- **Status:** Pending
- **Objectives:** Build the responsive React UI for general weather forecasts and interactive mapping.
- **Tasks:**
  - [ ] Set up routing, layout, theme, and typed API client in `frontend/src/services/`.
  - [ ] Implement location search, current conditions, hourly, and 7-day forecast views (`features/weather/`).
  - [ ] Integrate interactive Leaflet map for location selection and weather overlays.
- **Dependencies:** Phase 02.
- **Deliverables:** Responsive React weather dashboard.
- **Testing Requirements:** Component unit tests (Vitest + React Testing Library) and responsive viewport checks.
- **Completion Criteria:** Users can search locations and inspect live Open-Meteo forecasts on map and cards.

---

## Phase 04 — Application Backend and User Functionality
- **Status:** Pending
- **Objectives:** Implement PostgreSQL/PostGIS schemas, user authentication, saved locations, and conversation persistence.
- **Tasks:**
  - [ ] Create PostgreSQL/PostGIS migrations for users, saved locations (`GEOGRAPHY`), chat sessions/messages, and prediction logs.
  - [ ] Implement JWT authentication (`register`, `login`, `refresh`, `me`) and rate limiting.
  - [ ] Implement CRUD endpoints for saved locations and chat history.
- **Dependencies:** Phase 01, Phase 02.
- **Deliverables:** Database schema, migrations, and authenticated user endpoints.
- **Testing Requirements:** Integration tests against PostgreSQL/PostGIS for auth, spatial queries, and access control.
- **Completion Criteria:** Authenticated users can manage saved locations and persist chat history securely.

---

## Phase 05 — Conversational Weather AI
- **Status:** Pending
- **Objectives:** Build an interchangeable LLM tool-calling orchestrator grounded in Express weather/ML APIs.
- **Tasks:**
  - [ ] Implement interchangeable LLM provider adapter in `backend/`.
  - [ ] Define strict typed tool schemas (`get_current_forecast`, and stubs/contracts for cyclone tools).
  - [ ] Enforce provenance citation and `"unavailable"` fallback when data is missing.
  - [ ] Build conversational chat UI in `frontend/src/features/chat/`.
- **Dependencies:** Phase 02, Phase 03, Phase 04.
- **Deliverables:** Grounded conversational weather assistant.
- **Testing Requirements:** Tool-calling unit tests ensuring no fabricated numbers and proper schema validation.
- **Completion Criteria:** Natural-language weather queries resolve via tool calls with cited source and valid time.

---

## Phase 06 — Cyclone Data Pipeline
- **Status:** Pending
- **Objectives:** Curate, align, and validate satellite imagery, cyclone track, and environmental datasets.
- **Tasks:**
  - [ ] Document dataset sources, access terms, and licensing in `docs/data/`.
  - [ ] Build ingestion and alignment scripts (`scripts/`) for INSAT-3D/3DR, IBTrACS/IMD Best Track, and ERA5.
  - [ ] Generate temporal/storm-based train/validation/test splits (zero storm leakage).
  - [ ] Store dataset manifests and checksums in `data/metadata/` and load tracks into PostGIS.
- **Dependencies:** Phase 00 (external data access).
- **Deliverables:** Reproducible data pipeline, manifests, and PostGIS track tables.
- **Testing Requirements:** Data validation tests for schema integrity, missingness, and zero temporal/storm leakage.
- **Completion Criteria:** Clean, versioned training and evaluation datasets ready for modeling.

---

## Phase 07 — Cyclone Machine Learning Models
- **Status:** Pending
- **Objectives:** Train, evaluate, and serve ResNet-50 cyclone classification and XGBoost 24-hour RI prediction models.
- **Tasks:**
  - [ ] Implement ResNet-50 training and inference pipeline in `ml/src/classification/`.
  - [ ] Implement XGBoost 24-hour RI risk pipeline in `ml/src/ri/`.
  - [ ] Version approved model metadata and artifacts in `models/artifacts/`.
  - [ ] Expose `/internal/v1/cyclone/classify` and `/internal/v1/cyclone/ri-risk` in FastAPI.
- **Dependencies:** Phase 01, Phase 06.
- **Deliverables:** Trained baseline models, evaluation reports in `tests/evaluation/`, and FastAPI inference routes.
- **Testing Requirements:** `pytest` inference contract tests, shape/type checks, and storm-wise cross-validation benchmarks.
- **Completion Criteria:** FastAPI serves deterministic predictions with `model_version` metadata and passes evaluation thresholds.

---

## Phase 08 — Explainable AI and Uncertainty
- **Status:** Pending
- **Objectives:** Implement Grad-CAM, SHAP, calibrated uncertainty, and Cyclone XAI UI with safety disclaimers.
- **Tasks:**
  - [ ] Implement Grad-CAM heatmap generation and SHAP reason object serialization in `ml/src/explainability/`.
  - [ ] Add probability calibration and uncertainty bounds to RI outputs.
  - [ ] Wire Express cyclone endpoints and LLM tools (`classify_cyclone`, `get_ri_risk`, `get_track_forecast`).
  - [ ] Build Cyclone XAI UI (`features/cyclone/`) displaying Grad-CAM, SHAP charts, uncertainty, and mandatory IMD disclaimer.
- **Dependencies:** Phase 05, Phase 07.
- **Deliverables:** End-to-end explainable cyclone prediction workflow and UI.
- **Testing Requirements:** Calibration metrics (ECE/Brier score), Grad-CAM/SHAP output sanity tests, and E2E disclaimer checks.
- **Completion Criteria:** All cyclone predictions include Grad-CAM/SHAP explanations, uncertainty, and `"Experimental ML Research Output — Not an Official IMD Warning"`.

---

## Phase 09 — Multilingual and Voice AI
- **Status:** Pending
- **Objectives:** Add Indian language text and voice support via Bhashini with graceful fallback.
- **Tasks:**
  - [ ] Build Bhashini ASR, NMT, and TTS adapter in `backend/` with availability/circuit-breaker handling.
  - [ ] Add voice recording and audio playback controls in `frontend/src/features/chat/`.
  - [ ] Validate translation accuracy for meteorological units and safety disclaimers.
- **Dependencies:** Phase 05, Phase 08.
- **Deliverables:** Multilingual text and voice conversational interface.
- **Testing Requirements:** Mocked Bhashini integration tests, audio payload validation, and disclaimer preservation checks.
- **Completion Criteria:** Users can query weather/cyclone info in supported regional languages via text or voice.

---

## Phase 10 — Integration, Testing and Deployment
- **Status:** Pending
- **Objectives:** Harden, test, and prepare WeatherXAI for staging/production deployment.
- **Tasks:**
  - [ ] Implement cross-service integration tests in `tests/integration/`.
  - [ ] Conduct security hardening (rate limiting, input sanitization, secret management, CORS).
  - [ ] Configure production Docker Compose, reverse proxy, and observability/logging.
  - [ ] Verify deployment runbook and release `v1.0.0`.
- **Dependencies:** Phases 01–09.
- **Deliverables:** Production-ready containerized platform, passing E2E suite, and deployment guide.
- **Testing Requirements:** Full cross-service integration suite, security checks, and load/latency verification.
- **Completion Criteria:** All tests pass, zero critical security issues, and staging deployment verified.
