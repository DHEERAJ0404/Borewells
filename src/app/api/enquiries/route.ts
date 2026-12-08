import { NextResponse } from "next/server";
import { ensureEnquiriesTable, getPgPool, isDatabaseConfigured } from "@/lib/db";

interface EnquiryPayload {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  serviceType?: string;
  estimatedDepth?: string;
  message?: string;
  sourcePage?: string;
  gclid?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: EnquiryPayload;
  try {
    body = (await request.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = cleanText(body.name, 120);
  const phone = cleanText(body.phone, 30);
  const email = cleanText(body.email, 160);
  const location = cleanText(body.location, 180);
  const serviceType = cleanText(body.serviceType, 100);
  const estimatedDepth = cleanText(body.estimatedDepth, 60);
  const message = cleanText(body.message, 2000);
  const sourcePage = cleanText(body.sourcePage, 120) || "/";
  const gclid = cleanText(body.gclid, 160);
  const utmSource = cleanText(body.utmSource, 120);
  const utmMedium = cleanText(body.utmMedium, 120);
  const utmCampaign = cleanText(body.utmCampaign, 160);

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name." },
      { status: 400 }
    );
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7) {
    return NextResponse.json(
      { error: "Please enter a valid contact phone number." },
      { status: 400 }
    );
  }

  if (location.length < 2) {
    return NextResponse.json(
      { error: "Please enter your site location or area." },
      { status: 400 }
    );
  }

  if (!serviceType) {
    return NextResponse.json(
      { error: "Please select the borewell service you require." },
      { status: 400 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "PostgreSQL DATABASE_URL is not configured yet. Please call or WhatsApp us directly, or configure DATABASE_URL in .env.",
        code: "DB_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    await ensureEnquiriesTable();
    const pool = getPgPool();
    const result = await pool.query<{ id: number; created_at: string }>(
      `INSERT INTO enquiries (
        name, phone, email, location, service_type, estimated_depth,
        message, source_page, gclid, utm_source, utm_medium, utm_campaign
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING id, created_at`,
      [
        name,
        phone,
        email || null,
        location,
        serviceType,
        estimatedDepth || null,
        message || null,
        sourcePage,
        gclid || null,
        utmSource || null,
        utmMedium || null,
        utmCampaign || null,
      ]
    );

    return NextResponse.json(
      {
        ok: true,
        enquiryId: result.rows[0]?.id,
        createdAt: result.rows[0]?.created_at,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to save borewell enquiry to PostgreSQL:", err);
    return NextResponse.json(
      {
        error:
          "Unable to reach PostgreSQL database right now. Please contact us via phone or WhatsApp.",
        code: "DB_CONNECTION_ERROR",
      },
      { status: 503 }
    );
  }
}
