# WeatherXAI Database Foundation (PostgreSQL + PostGIS)

As approved in [ADR-002](../../docs/architecture/decisions/ADR-002-database-selection.md), WeatherXAI uses **PostgreSQL with PostGIS** as its sole primary database for geospatial cyclone tracks, coastal proximity queries, relational user/prediction records, and `JSONB` explanation metadata.

---

## 1. Selected Versions & Reasoning

- **PostgreSQL:** `16`
- **PostGIS:** `3.5`
- **Container Image:** `postgis/postgis:16-3.5` (pinned major/extension tag; avoids mutable `latest`)

### Apple Silicon (`arm64`) Note
The official `postgis/postgis:16-3.5` image publishes `linux/amd64` manifests only (`no matching manifest for linux/arm64/v8`). On Apple Silicon Macs, run the container with `--platform linux/amd64` (supported by Docker Desktop via Rosetta 2 / QEMU).

---

## 2. Environment Variable Contract

Never hardcode credentials or commit `.env` files. Provide these variables via `.env` (gitignored) or a secrets manager:

| Variable | Description | Local Example Placeholder |
|---|---|---|
| `POSTGRES_HOST` | Database hostname (bind locally to `127.0.0.1`, never `0.0.0.0` publicly) | `127.0.0.1` |
| `POSTGRES_PORT` | PostgreSQL TCP port | `5432` |
| `POSTGRES_DB` | Target WeatherXAI database name | `weatherxai` |
| `POSTGRES_USER` | Application database role | `<POSTGRES_USER>` |
| `POSTGRES_PASSWORD` | Database password (secret) | `<POSTGRES_PASSWORD>` |
| `DATABASE_URL` | Full connection URI | `postgresql://<POSTGRES_USER>:<POSTGRES_PASSWORD>@127.0.0.1:5432/weatherxai` |

---

## 3. Migrations

Initial migrations live in `infra/database/migrations/`:

1. [`001_enable_postgis.sql`](migrations/001_enable_postgis.sql) — Idempotently enables the `postgis` extension (`CREATE EXTENSION IF NOT EXISTS postgis;`) in the target database.

Application tables (`users`, `saved_locations`, `chat_sessions`, `cyclone_tracks`, `coastal_districts`, `cyclone_predictions`) are deferred to Phase 04 and Phase 06.

### Applying & Verifying Against a Running Database

```bash
# Apply initial migration to the target database ($POSTGRES_DB)
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f infra/database/migrations/001_enable_postgis.sql

# Verify PostgreSQL and PostGIS versions
psql "$DATABASE_URL" -c "SELECT version();" -c "SELECT PostGIS_Version();"
```

Re-running `001_enable_postgis.sql` is idempotent and safe.
