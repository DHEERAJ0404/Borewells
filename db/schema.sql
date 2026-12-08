-- PostgreSQL schema for Borewell Drilling Website customer enquiries
-- Run: psql "$DATABASE_URL" -f db/schema.sql

CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(160),
  location VARCHAR(180) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  estimated_depth VARCHAR(60),
  message TEXT,
  source_page VARCHAR(120) DEFAULT '/',
  gclid VARCHAR(160),
  utm_source VARCHAR(120),
  utm_medium VARCHAR(120),
  utm_campaign VARCHAR(160),
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries (status);
