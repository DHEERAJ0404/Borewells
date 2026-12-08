import { Pool, type PoolConfig } from "pg";

declare global {
  var __borewellPgPool: Pool | undefined;
  var __borewellSchemaInitPromise: Promise<void> | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0
  );
}

function isLocalDatabaseHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

/**
 * Normalizes a PostgreSQL connection string and builds SSL/pool settings
 * compatible with Supabase (direct and pooler endpoints) as well as local Postgres.
 *
 * Note: pg-connection-string overwrites PoolConfig.ssl if `sslmode` remains in
 * the URL query string, so we resolve SSL explicitly and strip `sslmode` from
 * the URL passed to `pg.Pool`.
 */
export function buildPgPoolConfig(rawConnectionString: string): PoolConfig {
  let normalizedConnectionString = rawConnectionString.trim();
  let hostname = "";
  let urlSslMode = "";

  try {
    const parsed = new URL(normalizedConnectionString);
    hostname = parsed.hostname;
    urlSslMode = (parsed.searchParams.get("sslmode") || "").toLowerCase();

    if (
      urlSslMode &&
      urlSslMode !== "verify-full" &&
      !parsed.searchParams.has("sslrootcert")
    ) {
      parsed.searchParams.delete("sslmode");
      parsed.searchParams.delete("uselibpqcompat");
      normalizedConnectionString = parsed.toString();
    }
  } catch {
    // Fall back to raw connection string if URL parsing fails.
  }

  const sslEnv = (process.env.DATABASE_SSL || "").toLowerCase();
  const rejectUnauthorized =
    process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === "true";

  let ssl: PoolConfig["ssl"];
  if (sslEnv === "false" || urlSslMode === "disable") {
    ssl = false;
  } else if (
    sslEnv === "true" ||
    urlSslMode === "require" ||
    urlSslMode === "prefer" ||
    urlSslMode === "no-verify" ||
    (hostname && !isLocalDatabaseHost(hostname))
  ) {
    ssl = { rejectUnauthorized };
  }

  const parsedPoolMax = Number.parseInt(
    process.env.DATABASE_POOL_MAX || "",
    10
  );
  const max =
    Number.isFinite(parsedPoolMax) && parsedPoolMax > 0 ? parsedPoolMax : 5;

  return {
    connectionString: normalizedConnectionString,
    ssl,
    max,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  };
}

export function getPgPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString || connectionString.trim().length === 0) {
    throw new Error("DATABASE_URL environment variable is not set.");
  }

  if (!globalThis.__borewellPgPool) {
    globalThis.__borewellPgPool = new Pool(buildPgPoolConfig(connectionString));
  }

  return globalThis.__borewellPgPool;
}

let schemaInitialized = false;

export async function ensureEnquiriesTable(): Promise<void> {
  if (schemaInitialized) return;

  if (!globalThis.__borewellSchemaInitPromise) {
    const pool = getPgPool();
    globalThis.__borewellSchemaInitPromise = (async () => {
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
      await pool.query(
        `CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries (created_at DESC);`
      );
      await pool.query(
        `CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries (status);`
      );
      schemaInitialized = true;
    })().finally(() => {
      globalThis.__borewellSchemaInitPromise = undefined;
    });
  }

  await globalThis.__borewellSchemaInitPromise;
}

export async function checkDatabaseHealth(): Promise<{
  connected: boolean;
  enquiriesTableExists: boolean;
  serverTime: string | null;
}> {
  const pool = getPgPool();
  const result = await pool.query<{
    server_time: string;
    enquiries_table: string | null;
  }>(
    `SELECT NOW()::text AS server_time, to_regclass('public.enquiries')::text AS enquiries_table;`
  );

  const row = result.rows[0];
  return {
    connected: true,
    enquiriesTableExists: Boolean(row?.enquiries_table),
    serverTime: row?.server_time ?? null,
  };
}
