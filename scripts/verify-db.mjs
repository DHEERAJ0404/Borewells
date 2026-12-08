import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

function loadLocalEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

function buildPoolConfig(rawUrl) {
  let normalizedUrl = rawUrl.trim();
  let hostname = "";
  let urlSslMode = "";

  try {
    const parsed = new URL(normalizedUrl);
    hostname = parsed.hostname;
    urlSslMode = (parsed.searchParams.get("sslmode") || "").toLowerCase();
    if (
      urlSslMode &&
      urlSslMode !== "verify-full" &&
      !parsed.searchParams.has("sslrootcert")
    ) {
      parsed.searchParams.delete("sslmode");
      parsed.searchParams.delete("uselibpqcompat");
      normalizedUrl = parsed.toString();
    }
  } catch {
    // Keep raw URL
  }

  const isLocal =
    hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
  const sslEnv = (process.env.DATABASE_SSL || "").toLowerCase();

  let ssl;
  if (sslEnv === "false" || urlSslMode === "disable") {
    ssl = false;
  } else if (
    sslEnv === "true" ||
    urlSslMode === "require" ||
    urlSslMode === "prefer" ||
    urlSslMode === "no-verify" ||
    (hostname && !isLocal)
  ) {
    ssl = {
      rejectUnauthorized:
        process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === "true",
    };
  }

  return {
    connectionString: normalizedUrl,
    ssl,
    max: 2,
    connectionTimeoutMillis: 10_000,
  };
}

const EXPECTED_COLUMNS = [
  "id",
  "name",
  "phone",
  "email",
  "location",
  "service_type",
  "estimated_depth",
  "message",
  "source_page",
  "gclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "status",
  "created_at",
];

async function main() {
  loadLocalEnv();

  const databaseUrl = process.env.DATABASE_URL;
  if (
    !databaseUrl ||
    databaseUrl === "YOUR_SUPABASE_POSTGRESQL_CONNECTION_STRING"
  ) {
    console.error(
      "ERROR: DATABASE_URL is not configured. Set your Supabase PostgreSQL connection string in .env."
    );
    process.exit(1);
  }

  const pool = new Pool(buildPoolConfig(databaseUrl));

  try {
    const ping = await pool.query(
      "SELECT current_database() AS db_name, NOW()::text AS server_time"
    );
    console.log(
      `[OK] Connected to PostgreSQL database "${ping.rows[0].db_name}" at ${ping.rows[0].server_time}`
    );

    const tableCheck = await pool.query(
      "SELECT to_regclass('public.enquiries')::text AS tbl"
    );
    if (!tableCheck.rows[0]?.tbl) {
      console.error(
        'ERROR: Table "public.enquiries" does not exist. Run db/schema.sql in Supabase first.'
      );
      process.exit(1);
    }
    console.log('[OK] Table "public.enquiries" exists.');

    const colsResult = await pool.query(
      `SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'enquiries'`
    );
    const actualCols = new Set(colsResult.rows.map((r) => r.column_name));
    const missingCols = EXPECTED_COLUMNS.filter((c) => !actualCols.has(c));
    if (missingCols.length > 0) {
      console.error(
        `ERROR: Missing expected columns on enquiries: ${missingCols.join(", ")}`
      );
      process.exit(1);
    }
    console.log(`[OK] All ${EXPECTED_COLUMNS.length} expected columns verified.`);

    const idxResult = await pool.query(
      `SELECT indexname FROM pg_indexes WHERE schemaname = 'public' AND tablename = 'enquiries'`
    );
    const indexes = new Set(idxResult.rows.map((r) => r.indexname));
    for (const expectedIdx of [
      "idx_enquiries_created_at",
      "idx_enquiries_status",
    ]) {
      if (!indexes.has(expectedIdx)) {
        console.warn(`[WARN] Index "${expectedIdx}" not found.`);
      } else {
        console.log(`[OK] Index "${expectedIdx}" exists.`);
      }
    }

    const countResult = await pool.query(
      "SELECT COUNT(*)::int AS total FROM enquiries"
    );
    console.log(
      `[OK] Existing enquiry records accessible: ${countResult.rows[0].total}`
    );

    // Non-destructive transactional insert & read-back verification
    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      const inserted = await client.query(
        `INSERT INTO enquiries (name, phone, location, service_type, source_page)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, status, created_at`,
        [
          "__db_verify_test__",
          "9999999999",
          "Verification Check",
          "Residential Borewell Drilling",
          "/verify",
        ]
      );
      const insertedId = inserted.rows[0].id;
      const readBack = await client.query(
        "SELECT id, name, status FROM enquiries WHERE id = $1",
        [insertedId]
      );
      if (readBack.rows.length !== 1) {
        throw new Error("Inserted test row could not be read back.");
      }
      await client.query("ROLLBACK");
      console.log(
        `[OK] Transactional INSERT + SELECT verified (rolled back cleanly, tested id=${insertedId}).`
      );
    } finally {
      client.release();
    }

    console.log("\nAll Supabase PostgreSQL checks passed.");
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Verification failed:", err.message || err);
  process.exit(1);
});
