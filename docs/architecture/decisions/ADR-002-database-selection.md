# ADR-002: Database Selection (PostgreSQL + PostGIS over MongoDB)

- **Status:** Accepted
- **Date:** 2026-12-02
- **Decision Makers:** WeatherXAI Architecture & Technical Lead

---

## Context

WeatherXAI requires persistent storage for:
- User accounts, authentication state, and language preferences.
- User-saved geographic locations and coastal district boundaries.
- Historical and active tropical cyclone tracks (trajectories, wind radii, timestamps).
- Cached weather provenance, conversation history, LLM tool-call audit logs, and ML prediction records (including SHAP reason objects and Grad-CAM references).

Early project notes listed MongoDB as a candidate database, while [Readme.md](../../../Readme.md) proposed PostgreSQL/PostGIS.

## Problem

We must select a single primary database that natively supports geospatial early-warning queries, strict relational provenance/auditability, and flexible semi-structured AI explanation payloads without introducing unnecessary operational complexity.

## Alternatives Considered

1. **MongoDB (Document Store with 2dsphere indexes):**
   - *Pros:* Flexible schema for JSON payloads (SHAP, chat messages); familiar pairing with Node.js/Express.
   - *Cons:* Limited spatial geometry operations compared to PostGIS (no full OGC-compliant polygon/linestring/distance spatial joins); weaker relational integrity across users, model versions, and audit logs; requires extra care for multi-document transactions.
2. **PostgreSQL + PostGIS (Relational + Spatial Engine with JSONB):**
   - *Pros:* Industry-standard geospatial support, ACID transactions, relational foreign keys, and `JSONB` for flexible AI/explanation payloads.
3. **Polyglot Persistence (PostgreSQL + MongoDB):**
   - *Pros:* Specialized stores per workload.
   - *Cons:* Unnecessary operational overhead, data synchronization complexity, and higher resource footprint for an early-stage platform.

## Decision

Select **PostgreSQL with PostGIS** as the **sole primary database** for WeatherXAI. **MongoDB will NOT be part of the architecture.**

### Key Technical Drivers
1. **Geospatial Requirements:** Cyclone tracks (`LINESTRING`/`POINT`), forecast cones, and coastal district polygons (`MULTIPOLYGON`) require accurate geodesic distance and intersection calculations (`ST_DWithin`, `ST_Intersects`).
2. **Spatial Indexing:** PostGIS GiST indexes enable fast proximity queries (e.g., identifying coastal districts threatened by a cyclone track).
3. **Relational Requirements:** Strict foreign-key relationships between users, saved locations, chat sessions, model versions, and prediction audit logs.
4. **JSONB Flexibility:** PostgreSQL `JSONB` with GIN indexing cleanly stores variable-length SHAP feature attributions, uncertainty intervals, and LLM tool-call payloads without needing a separate NoSQL store.
5. **Transactional Integrity:** ACID guarantees ensure prediction records, provenance metadata, and future alert audit logs remain consistent.

## Trade-Offs

- Requires explicit schema migrations when relational tables evolve (unlike schemaless document inserts).
- Slightly heavier container image (`postgis/postgis`) than plain PostgreSQL or MongoDB.

## Consequences

- All database schemas and migrations will target PostgreSQL + PostGIS.
- Express (`backend/`) will use parameterized SQL / typed ORM/query builder with PostGIS support.
- No MongoDB client, Mongoose models, or MongoDB containers will be added to the repository.
