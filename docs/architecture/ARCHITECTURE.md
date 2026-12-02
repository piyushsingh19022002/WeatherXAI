# WeatherXAI — System Architecture

> **Status:** Approved Target Architecture (Pre-Implementation). All APIs, schemas, and workflows described below are **planned** unless explicitly noted otherwise in `STATE.md`.

---

## 1. Project Overview

**WeatherXAI** is an explainable, multilingual conversational AI platform for:
1. **General Weather Intelligence:** Grounded current weather, short-term forecasts, location search, and multilingual/voice conversational assistance powered by Open-Meteo.
2. **Tropical Cyclone Intelligence (North Indian Ocean):** Satellite-based cyclone classification (ResNet-50), 24-hour Rapid Intensification (RI) risk prediction (XGBoost), visual explanations (Grad-CAM), feature attributions (SHAP), and calibrated uncertainty.

Every experimental ML output is strictly separated from official India Meteorological Department (IMD) warnings and must carry the disclaimer:
> `"Experimental ML Research Output — Not an Official IMD Warning"`

---

## 2. High-Level System Architecture

WeatherXAI uses a **two-service backend** with a single **PostgreSQL + PostGIS** database:

```mermaid
flowchart LR
    User["User (Web / Mobile Browser)"] -->|"HTTPS"| FE["Frontend (React + TS + Vite + Leaflet)"]
    FE -->|"REST /api/v1/*"| BE["Main Backend (Node.js + Express + TS)"]
    BE -->|"SQL / Spatial Queries"| DB[("PostgreSQL + PostGIS")]
    BE -->|"Optional Cache / Rate Limit"| Redis[("Redis (Optional)")]
    BE -->|"REST /internal/v1/*"| ML["ML Service (Python + FastAPI)"]
    BE -->|"Forecast & Geocoding"| OpenMeteo["Open-Meteo API"]
    BE -->|"Function / Tool Calling"| LLM["LLM Provider Adapter"]
    BE -->|"ASR / NMT / TTS"| Bhashini["Bhashini API (Planned)"]
    ML -->|"Reads Weights & Artifacts"| Models[("Model Artifacts")]
```

---

## 3. Frontend Architecture (`frontend/`)

- **Stack:** React, TypeScript, Vite, responsive CSS/UI, and Leaflet (planned for interactive cyclone tracks, coastal districts, and weather overlays).
- **Structure:**
  - `src/pages/`: Top-level route views.
  - `src/features/weather/`: Location search, current conditions, hourly/7-day forecast cards.
  - `src/features/cyclone/`: Cyclone classification status, 24h RI risk gauge with uncertainty intervals, Grad-CAM image overlay, SHAP feature attribution charts, and mandatory IMD non-official disclaimer banner.
  - `src/features/chat/`: Text and voice conversational interface with provenance citations.
  - `src/services/`: Typed HTTP client communicating exclusively with the Express backend (`/api/v1/*`).
  - `src/components/` & `src/types/`: Shared UI primitives and TypeScript contracts.

---

## 4. Express Backend Architecture (`backend/`)

- **Stack:** Node.js, Express, TypeScript (strict mode).
- **Responsibilities:**
  - Public REST API gateway (`/api/v1/*`).
  - JWT authentication, user preferences, and saved locations.
  - PostgreSQL/PostGIS persistence (users, locations, chat sessions, prediction logs, cyclone tracks).
  - Open-Meteo weather and geocoding integration with caching and provenance tagging.
  - Interchangeable LLM provider adapter and strict tool-calling orchestrator.
  - Bhashini multilingual/voice orchestration.
  - Internal HTTP client to the FastAPI ML service (with timeouts, retries, and circuit-breaker fallback).
- **Note:** Currently `backend/app/` contains FastAPI-style placeholder folders from the initial scaffold; these will be refactored to Express/TypeScript conventions in Phase 01.

---

## 5. FastAPI ML Architecture (`ml/`)

- **Stack:** Python, FastAPI, PyTorch (ResNet-50), XGBoost, Grad-CAM, SHAP.
- **Apple Silicon Compatibility Note:** The primary development environment is Apple Silicon (ARM64). The exact Python version for `ml/` must be selected in Phase 01 after verifying native/wheel compatibility across PyTorch, XGBoost, FastAPI, NumPy/SciPy, and SHAP.
- **Responsibilities (Independently Deployable):**
  - Internal-only REST API (`/internal/v1/*`)—never exposed directly to the public internet.
  - Cyclone detection & classification from satellite imagery (ResNet-50).
  - 24-hour Rapid Intensification (RI) risk scoring (XGBoost).
  - Grad-CAM heatmap generation and SHAP reason-object serialization.
  - Probability calibration and uncertainty quantification.

---

## 6. PostgreSQL / PostGIS Database Architecture

**PostgreSQL + PostGIS** is the sole primary database (MongoDB is not part of the architecture; see `ADR-002`).

- **Planned Core Tables:**
  - `users`: Account credentials (hashed), preferred language, role, timestamps.
  - `saved_locations`: User-saved places with `GEOGRAPHY(POINT, 4326)` coordinates and GiST spatial index.
  - `chat_sessions` & `chat_messages`: Conversation history, tool-call audit logs (`JSONB`), and provenance metadata.
  - `cyclone_tracks`: Historical and active storm tracks (`GEOGRAPHY(LINESTRING, 4326)` / `POINT`), intensity, pressure, and source (`IBTrACS`/`IMD`).
  - `coastal_districts`: Administrative coastal boundaries (`GEOGRAPHY(MULTIPOLYGON, 4326)`) for spatial proximity queries (`ST_DWithin`).
  - `cyclone_predictions`: Linked to `model_version`, input references, `ri_probability`, `uncertainty_interval` (`JSONB`), `shap_reasons` (`JSONB`), `gradcam_artifact_uri`, and `is_experimental = true`.

---

## 7. Optional Redis Architecture

- **Role:** Introduced only when justified (Phase 02 / Phase 04) for:
  - Short-TTL caching of Open-Meteo forecast and geocoding responses.
  - Sliding-window API rate limiting on public Express endpoints.
- **Constraint:** Redis is strictly ephemeral; all durable state lives in PostgreSQL/PostGIS.

---

## 8. Service Communication

- **Public Boundary (`Frontend <-> Express`):** HTTPS JSON over `/api/v1/*`. Protected by CORS, rate limiting, and JWT authentication where required.
- **Internal Boundary (`Express <-> FastAPI`):** HTTP JSON over private Docker network (`/internal/v1/*`). Authenticated via internal network isolation (and optional shared service token). Enforces strict request/response schemas (Zod on Express, Pydantic v2 on FastAPI), explicit timeouts, and graceful `"unavailable"` degradation if the ML service is down.

---

## 9. Weather Data Flow (Planned)

```mermaid
sequenceDiagram
    participant U as Frontend
    participant E as Express Backend
    participant R as Redis / DB Cache
    participant OM as Open-Meteo API

    U->>E: GET /api/v1/weather/forecast?lat=...&lon=...
    E->>E: Validate coordinates (Zod)
    E->>R: Check cached forecast
    alt Cache Hit (Fresh)
        R-->>E: Cached payload + provenance
    else Cache Miss / Stale
        E->>OM: Fetch forecast (with timeout)
        OM-->>E: Raw weather JSON
        E->>E: Validate & attach provenance (source, valid_time, units)
        E->>R: Store with TTL
    end
    E-->>U: 200 OK (Typed WeatherResponse)
```

---

## 10. Conversational AI Tool-Calling Flow (Planned)

```mermaid
sequenceDiagram
    participant U as User (Text/Voice)
    participant E as Express Orchestrator
    participant B as Bhashini (Optional)
    participant L as LLM Adapter
    participant T as Weather / ML Services

    U->>E: POST /api/v1/chat/message
    opt Voice or Regional Language
        E->>B: ASR / Translate to English
        B-->>E: Normalized query text
    end
    E->>L: User query + strict tool schemas
    L-->>E: Tool call (e.g. get_current_forecast / get_ri_risk)
    E->>E: Validate tool arguments
    E->>T: Execute approved backend/ML call
    T-->>E: Grounded JSON + provenance + uncertainty
    E->>L: Tool result (for phrasing only)
    L-->>E: Grounded response (no invented numbers)
    opt Regional Language / Voice Output
        E->>B: Translate / TTS
        B-->>E: Localized text / audio
    end
    E-->>U: Response + provenance + IMD disclaimer (if cyclone)
```

---

## 11. Cyclone Classification Flow (Planned)

```mermaid
sequenceDiagram
    participant U as Frontend
    participant E as Express Backend
    participant ML as FastAPI ML Service
    participant DB as PostgreSQL + PostGIS

    U->>E: POST /api/v1/cyclone/predict (image_ref, cyclone_id)
    E->>E: Validate payload (Zod)
    E->>ML: POST /internal/v1/cyclone/classify (satellite frame)
    ML-->>E: Category + probabilities + Grad-CAM URI + model_version
    E->>ML: POST /internal/v1/cyclone/ri-risk (cyclone + env features)
    ML-->>E: RI probability + uncertainty_interval + SHAP reasons
    E->>DB: Query coastal_districts (ST_DWithin) & log prediction
    DB-->>E: Proximity context + saved prediction ID
    E-->>U: Combined response + provenance + IMD disclaimer
```

1. Express receives a cyclone image analysis request (`POST /api/v1/cyclone/classify` — planned) with validated image/satellite reference.
2. Express forwards the payload to FastAPI `POST /internal/v1/cyclone/classify` (planned).
3. FastAPI preprocesses the satellite frame, runs **ResNet-50** inference, and returns predicted cyclone category, class probabilities, `model_version`, timestamp, and `is_experimental: true`.
4. Express persists the prediction metadata in PostgreSQL and returns it to the client with the mandatory IMD disclaimer.

---

## 12. RI Prediction Flow (Planned)

1. Express gathers cyclone track/intensity features and environmental predictors (e.g., SST, vertical wind shear, humidity) for a given `cyclone_id`.
2. Express calls FastAPI `POST /internal/v1/cyclone/ri-risk` (planned).
3. FastAPI runs the **XGBoost** 24-hour RI model, applies probability calibration, computes uncertainty bounds, and returns `{ ri_probability, risk_tier, uncertainty_interval, model_version, is_experimental: true }`.
4. Express queries PostGIS (`coastal_districts`) if spatial proximity context is needed, logs the result, and returns the response.

---

## 13. Grad-CAM and SHAP Explanation Flow (Planned)

- **Visual Explanation (Grad-CAM):** Alongside ResNet-50 classification, FastAPI computes Grad-CAM activation maps over the final convolutional layer, overlays them onto the satellite frame, stores the artifact, and returns a reference URI + metadata.
- **Feature Attribution (SHAP):** Alongside XGBoost RI inference, FastAPI computes TreeSHAP values and returns a structured `shap_reasons` object listing top positive/negative drivers (e.g., low vertical wind shear, high SST) with their exact contribution magnitudes.
- **UI & LLM Integration:** Both the React Cyclone view and the LLM phrasing layer consume these structured reason objects without altering numerical values.

---

## 14. Multilingual and Voice Flow (Planned)

- Orchestrated by Express via a **Bhashini adapter** (`ASR` for speech-to-text, `NMT` for translation, `TTS` for speech synthesis).
- Designed behind an adapter interface with circuit-breaking: if Bhashini is unavailable or unprovisioned, the system falls back gracefully to English text without blocking core weather or cyclone functionality.
- Safety disclaimers and numerical units must be preserved intact across translations.

---

## 15. Authentication and Authorization

- **Mechanism:** Stateless JWT access tokens + refresh token rotation managed by Express.
- **Protected Resources:** Saved locations, chat session history, and personalized preferences require an authenticated user context (`user_id` scoping on all DB queries).
- **Public/Anonymous Access:** General weather lookup may support rate-limited unauthenticated access depending on Phase 04 product rules.
- **Internal ML Service:** No end-user JWTs; accessible only from Express over the internal network.

---

## 16. Security Architecture

- **Secrets Management:** All API keys (LLM, Bhashini, JWT secret, DB credentials) injected via environment variables; `.env` is gitignored and only `.env.example` is committed.
- **Input Validation:** Strict runtime validation (Zod in Express, Pydantic v2 in FastAPI) on all inputs, coordinates, file uploads, and LLM tool arguments.
- **Network & Transport:** TLS termination at reverse proxy in production; FastAPI ML service isolated on private Docker network.
- **Abuse Prevention:** Rate limiting, payload size caps, CORS allowlists, and SSRF protection on any external image/URL references.

---

## 17. Deployment Architecture

- **Local & Staging:** Docker Compose (`infra/docker/docker-compose.yml` — planned) running:
  - `frontend` (Nginx serving Vite production build)
  - `backend` (Node.js + Express)
  - `ml` (Python + FastAPI + PyTorch/XGBoost)
  - `db` (PostgreSQL + PostGIS with persistent volume)
  - `redis` (optional cache/rate-limit container)
- **Volumes:** Persistent storage for PostgreSQL data and read-only/versioned mounts for `models/artifacts/`.
- **CI/CD:** GitHub Actions (planned) running TypeScript type-checking, ESLint, `vitest`/`pytest`, and Docker build checks.

---

## 18. Data Provenance and Safety Requirements

1. **Traceability:** Every numerical value returned to a user (temperature, wind speed, RI probability, confidence interval) must trace to Open-Meteo, a versioned ML artifact, or an official historical track dataset (`IBTrACS`/`IMD`).
2. **Missing Data Policy:** If an upstream API or ML model is unavailable or stale, services must return an explicit `"unavailable"` status—never an LLM-generated estimate.
3. **Non-Operational Disclaimer:** WeatherXAI is a research and early-warning decision-support prototype. All cyclone ML outputs must display:
   > `"Experimental ML Research Output — Not an Official IMD Warning"`
4. **No Temporal Leakage:** All cyclone model training/evaluation splits must be separated by storm and time period, never random image sampling.
