-- WeatherXAI — Phase 01, Task 04
-- Initial migration: enable PostGIS extension idempotently in the target database.
-- Note: Application tables (users, saved_locations, cyclone_tracks, etc.) are
-- intentionally deferred to Phase 04 and Phase 06.

BEGIN;

CREATE EXTENSION IF NOT EXISTS postgis;

COMMIT;
