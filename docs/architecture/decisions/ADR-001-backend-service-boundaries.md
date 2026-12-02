# ADR-001: Backend Service Boundaries (Express + FastAPI ML Service)

- **Status:** Accepted
- **Date:** 2026-12-02
- **Decision Makers:** WeatherXAI Architecture & Technical Lead

---

## Context

WeatherXAI combines two distinct workloads:
1. **Application & Conversational Orchestration:** User authentication, saved locations, PostgreSQL/PostGIS CRUD, Open-Meteo weather retrieval/caching, LLM function-calling orchestration, and Bhashini multilingual/voice integration.
2. **Deep Learning & Scientific ML Inference:** PyTorch ResNet-50 satellite image classification, Grad-CAM visual attribution, XGBoost 24-hour Rapid Intensification (RI) prediction, SHAP TreeExplainer computations, and uncertainty calibration.

The initial [Readme.md](../../../Readme.md) and `backend/app/` directory scaffold suggested a single Python FastAPI backend, whereas the target platform stack specifies a Node.js/Express main backend alongside a Python/FastAPI ML service.

## Problem

Running heavy PyTorch/XGBoost/SHAP CPU or GPU inference inside the same process as user-facing REST APIs, LLM streaming/orchestration, and external API proxying creates resource contention, coupling between web and ML release cycles, and event-loop blocking risks. Conversely, duplicating application logic across two backends would create maintenance drift.

## Alternatives Considered

1. **Single Python FastAPI Monolith:**
   - *Pros:* Single language for backend and ML; simpler initial deployment.
   - *Cons:* Couples web API scaling/dependencies with heavy PyTorch/CUDA/scientific libraries; blocks or complicates async I/O during CPU-bound Grad-CAM/SHAP runs; conflicts with the approved Node.js/Express application stack.
2. **Single Node.js + Express Monolith (with ONNX/child processes):**
   - *Pros:* Single runtime for web.
   - *Cons:* Poor ecosystem for Grad-CAM, SHAP, PyTorch research iteration, and XGBoost calibration compared to native Python.
3. **Two-Service Backend: Express (Main App) + FastAPI (ML Service):**
   - *Pros:* Clean separation of I/O-bound orchestration (Node/Express) from compute-bound ML inference (Python/FastAPI); independent scaling and deployment.

## Decision

Adopt a **two-service backend architecture**:
- **`backend/` (Node.js + Express + TypeScript):** Owns all public `/api/v1/*` endpoints, authentication, user/location persistence, Open-Meteo integration, LLM tool-calling orchestration, and Bhashini orchestration.
- **`ml/` (Python + FastAPI):** Owns all internal `/internal/v1/*` ML inference and explainability endpoints (ResNet-50, XGBoost, Grad-CAM, SHAP, uncertainty).
- The ML service is **independently deployable** and **never exposed directly to the public internet**.

## Advantages

- Isolates heavy Python ML dependencies (PyTorch, XGBoost, SHAP) from the Node.js application tier.
- Allows independent scaling, memory limits, and deployment cadences for ML models vs. web features.
- Enforces clean, typed HTTP/JSON contracts between orchestration and inference.

## Disadvantages

- Introduces inter-service network serialization and latency between Express and FastAPI.
- Requires maintaining two runtime ecosystems (Node.js/TypeScript and Python) and contract tests between them.

## Consequences

- `backend/app/` placeholder directories (currently FastAPI-styled) will be reorganized to Node.js/Express TypeScript conventions in Phase 01.
- Express must implement timeouts, retries, and graceful `"unavailable"` fallbacks when calling FastAPI.
- All business logic must live in exactly one service—no ML logic in Express, and no auth/chat/Open-Meteo logic in FastAPI.
