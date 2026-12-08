import { NextResponse } from "next/server";
import { checkDatabaseHealth, isDatabaseConfigured } from "@/lib/db";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        database: "unconfigured",
        error: "DATABASE_URL is not configured.",
      },
      { status: 503 }
    );
  }

  try {
    const status = await checkDatabaseHealth();
    return NextResponse.json(
      {
        ok: status.connected && status.enquiriesTableExists,
        database: "connected",
        enquiriesTableExists: status.enquiriesTableExists,
        serverTime: status.serverTime,
      },
      { status: status.enquiriesTableExists ? 200 : 503 }
    );
  } catch (err) {
    console.error("Database health check failed:", err);
    return NextResponse.json(
      {
        ok: false,
        database: "unreachable",
        error: "Unable to connect to PostgreSQL database.",
      },
      { status: 503 }
    );
  }
}
