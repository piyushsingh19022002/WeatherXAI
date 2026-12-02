# AGENTS.md — AI Agent & Engineering Governance for WeatherXAI

This document defines the mandatory rules, architectural boundaries, coding standards, and completion protocols for all AI coding agents and human contributors working on **WeatherXAI**.

---

## 1. Mandatory Pre-Task Protocol

Before making any code, configuration, or documentation change, every agent **MUST**:

1. Read `AGENTS.md`, `STATE.md`, `docs/architecture/ARCHITECTURE.md`, and `ROADMAP.md`.
2. Inspect existing files and directory structure before creating or editing anything.
3. Verify that the requested work aligns with the current active phase in `STATE.md` and `ROADMAP.md`.

---

## 2. Approved Service & Technology Boundaries

WeatherXAI uses a strict **two-service backend** with a single geospatial relational database:

| Layer | Technology | Repository Path |
|---|---|---|
| Frontend | React, TypeScript, Vite, Leaflet (planned) | `frontend/` |
| Main Application Backend | Node.js, Express, TypeScript | `backend/` |
| ML Inference Service | Python (version TBD per Apple Silicon compatibility), FastAPI, PyTorch (ResNet-50), XGBoost, Grad-CAM, SHAP | `ml/` |
| Primary Database | PostgreSQL + PostGIS | `infra/docker/`, `backend/` |
| Optional Cache / Rate Limiter | Redis (only when justified) | `infra/docker/`, `backend/` |

### Strict Separation of Responsibilities
- **Express (`backend/`)** owns: public REST API (`/api/v1/*`), authentication & authorization, user preferences & saved locations, PostgreSQL/PostGIS persistence, Open-Meteo weather integration, LLM tool-calling orchestration, Bhashini multilingual/voice orchestration, and calling the ML service.
- **FastAPI (`ml/`)** owns: internal-only ML inference (`/internal/v1/*`), ResNet-50 cyclone classification, XGBoost 24-hour Rapid Intensification (RI) prediction, Grad-CAM visual explanations, SHAP feature attributions, and uncertainty calibration.
- **Never duplicate business logic across services.** ML code belongs only in `ml/`; user/auth/weather/LLM orchestration belongs only in `backend/`.
- **Keep the ML service independently deployable** with its own dependency manifest and container.
- **MongoDB is NOT used.** Do not introduce MongoDB, Mongoose, or secondary document databases.

---

## 3. Data Provenance, Scientific Integrity & Safety Rules

1. **Never invent weather measurements, cyclone parameters, confidence scores, or ML predictions.** All numerical values must come from a validated external provider (e.g., Open-Meteo) or an executed ML model.
2. **Preserve data provenance.** Every weather and ML response must carry source metadata, valid/issue timestamps, units, and (for ML) `model_version` and uncertainty/confidence bounds.
3. **Distinguish experimental ML outputs from official meteorological warnings.** Never represent WeatherXAI model outputs as official India Meteorological Department (IMD) alerts or advisories.
4. **Mandatory Disclaimer:** Every cyclone classification, RI risk output, and experimental alert UI/API payload must include:
   > `"Experimental ML Research Output — Not an Official IMD Warning"`
5. **No temporal or storm leakage:** Cyclone ML datasets must be split by storm/time period, never by random image frames.

---

## 4. Coding & Engineering Standards

### TypeScript (`frontend/`, `backend/`)
- Enable `strict: true` in `tsconfig.json`; avoid `any` unless explicitly justified and narrowed.
- Validate all external inputs and third-party API responses at runtime (e.g., Zod) before using them.
- Use explicit, typed DTOs/schemas for API requests, responses, and LLM tool contracts.

### Python (`ml/`)
- **Apple Silicon Compatibility:** The primary development environment is an Apple Silicon Mac. Before locking a Python version in `ml/`, verify compatibility across PyTorch, XGBoost, FastAPI, NumPy/SciPy, and SHAP. Do not select a Python version blindly.
- Use type hints (`typing` / `pydantic` v2) for all FastAPI routes, schemas, and core functions.
- Separate training/experimentation code (`ml/notebooks/`, `scripts/`) from production inference code (`ml/src/`).

### API Design
- Public endpoints live on Express under `/api/v1/*`.
- Internal ML endpoints live on FastAPI under `/internal/v1/*` and must not be exposed directly to the public internet.
- Use consistent JSON error envelopes (`{ error: { code, message, details?, requestId } }`).
- Validate all request bodies, query params, path params, and file uploads.

### Database Access
- Use parameterized queries or a typed query builder/ORM with explicit migrations; never interpolate user input into SQL.
- Use PostGIS spatial types (`GEOGRAPHY`/`GEOMETRY`) and GiST indexes for coordinates, cyclone tracks, and coastal proximity queries.
- Use `JSONB` for flexible SHAP/Grad-CAM/tool-call metadata while keeping core entities relational.

### Error Handling & Logging
- Never swallow errors silently. Catch, log with context (`requestId`, service name), and return safe, non-leaking error responses.
- Never log secrets, tokens, passwords, or PII.
- Handle upstream timeouts (Open-Meteo, LLM, Bhashini, FastAPI) gracefully with clear `"unavailable"` states—never fall back to fabricated data.

### Security
- **Never hardcode API keys, secrets, or credentials.** Use environment variables and `.env.example` templates.
- Enforce CORS, rate limiting, input size limits, and SSRF/path-traversal protections on image/URL inputs.
- Sanitize and validate all LLM tool arguments before execution to prevent prompt-injection escalation.

### Testing
- Maintain meaningful automated tests (`vitest`/`jest` for TypeScript, `pytest` for Python).
- **Never claim tests passed without actually executing them** after your final edit and observing all reported cases pass.
- Mock external paid/rate-limited APIs (Open-Meteo, LLM, Bhashini) in unit tests; add contract tests for Express <-> FastAPI schemas.

---

## 5. Operational Guardrails

- **Avoid unnecessary dependencies.** Justify any new package before adding it.
- **Avoid destructive commands** (`rm -rf`, `git reset --hard`, `git push --force`, dropping tables) without explicit user approval.
- **Avoid changing unrelated files.** Keep diffs focused on the assigned task.
- **Review Git diffs** before concluding any task or committing.
- **Update project documentation** (`STATE.md`, `ROADMAP.md`, `CHANGELOG.md`, `ARCHITECTURE.md`) after meaningful changes.

---

## 6. Mandatory Completion Report Format

Every Antigravity task **MUST** conclude with a structured report containing:

1. **Task Summary:** Phase/Task identifier and objective.
2. **Files Created / Modified / Deleted:** Exact workspace-relative paths.
3. **Architecture & Boundary Compliance:** Confirmation that Express, FastAPI, and PostGIS boundaries were respected.
4. **Tests & Validation Executed:** Exact commands run and observed results (or explicit statement if inspection/docs-only).
5. **Documentation Updated:** Confirm updates to `STATE.md`, `ROADMAP.md`, `CHANGELOG.md`, or explain why none were needed.
6. **Remaining Issues / Blockers:** Any unresolved gaps, risks, or external dependencies.
7. **Recommended Next Step:** Clear pointer to the next task in `ROADMAP.md`.
