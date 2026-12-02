# WeatherXAI — Local Docker Compose Guide

This directory contains the local container orchestration for WeatherXAI (`frontend`, `backend`, `ml`, and `db`).

---

## 1. Environment Setup

Copy the root template before customizing local values:

```bash
cp .env.example .env
```

- **Required for `db`:** `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`.
- **Safe local defaults:** `FRONTEND_PORT` (`5173`), `BACKEND_PORT` (`4000`), `NODE_ENV` (`development`), `CORS_ORIGIN` (`http://localhost:5173`), `ML_PORT` (`8100`), `ML_ENV` (`development`).
- Never commit `.env` (already ignored by `.gitignore`).

---

## 2. Apple Silicon (`arm64`) Note

The `db` service uses `postgis/postgis:16-3.5` with `platform: linux/amd64`, because the official `postgis/postgis:16-3.5` tag publishes `linux/amd64` manifests only (`no matching manifest for linux/arm64/v8`). Docker Desktop runs it cleanly via Rosetta 2 / QEMU emulation.

---

## 3. Starting & Stopping the Stack

Run from the repository root:

```bash
# Validate configuration
docker compose -f infra/docker/docker-compose.yml config

# Build and start all services
docker compose -f infra/docker/docker-compose.yml up -d --build

# Check container status and logs
docker compose -f infra/docker/docker-compose.yml ps
docker compose -f infra/docker/docker-compose.yml logs --tail=50

# Stop containers while preserving the PostgreSQL data volume
docker compose -f infra/docker/docker-compose.yml down
```

---

## 4. Local URLs & Ports

| Service | Host Exposure | Container Port | Notes |
|---|---|---|---|
| `frontend` | `http://127.0.0.1:5173` | `8080` | Non-root Nginx serving built Vite app |
| `backend` | `http://127.0.0.1:4000` | `4000` | Express API (`/api/v1/health`) |
| `ml` | Internal only (`weatherxai_net`) | `8100` | FastAPI ML service (`/internal/v1/health`) |
| `db` | Internal only (`weatherxai_net`) | `5432` | PostgreSQL 16 + PostGIS 3.5 (`weatherxai_pgdata` volume) |

---

## 5. Health Checks & Readiness Semantics

All four services define Docker `healthcheck` probes in `docker-compose.yml`:

| Service | Probe Mechanism | What It Verifies |
|---|---|---|
| `frontend` | `wget -q --spider http://127.0.0.1:8080/` | Nginx process is serving static assets on port `8080`. |
| `backend` | Node `fetch` against `http://127.0.0.1:4000/api/v1/health` | Express HTTP server is listening and responding `200 OK`. |
| `ml` | Python `urllib.request` against `http://127.0.0.1:8100/internal/v1/health` | FastAPI/Uvicorn is listening and responding `200 OK`. |
| `db` | `pg_isready -U $POSTGRES_USER -d $POSTGRES_DB` | PostgreSQL is accepting connections for the configured DB/user. |

### Liveness vs. Readiness vs. Application Functionality
- **Container Running (Liveness):** The container process has started, though the HTTP server or database may still be initializing.
- **Container `healthy` (Process Readiness):** The service's own health probe has passed and it can accept requests on its port.
- **Application Integration (Future Phases):** Currently, `backend` does not connect to `db` or `ml`, `ml` has no `db` dependency, and `frontend` serves static assets without calling `backend` at startup. Therefore, no artificial `depends_on` coupling is enforced yet; a `healthy` container confirms process readiness only, not end-to-end weather, database, or ML inference capability.
