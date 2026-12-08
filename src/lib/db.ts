import { Pool } from "pg";

declare global {
  var __borewellPgPool: Pool | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getPgPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set.");
  }

  if (!globalThis.__borewellPgPool) {
    globalThis.__borewellPgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }

  return globalThis.__borewellPgPool;
}

let schemaInitialized = false;

export async function ensureEnquiriesTable(): Promise<void> {
  if (schemaInitialized) return;
  const pool = getPgPool();
  await pool.query(`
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
  `);
  schemaInitialized = true;
}
