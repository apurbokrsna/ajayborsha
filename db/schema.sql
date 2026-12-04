-- Neon / Postgres schema for the blessings wall.
-- The API also creates this automatically on first request,
-- so running this manually is optional.

CREATE TABLE IF NOT EXISTS blessings (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  coming TEXT,
  visible BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS blessings_visible_created_idx
  ON blessings (visible, created_at DESC);
