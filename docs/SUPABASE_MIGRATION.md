# Migrating Borewells PostgreSQL from Render to Supabase

This guide covers setting up Supabase PostgreSQL, migrating any existing records from Render PostgreSQL without modifying or deleting the source database, and updating your Render Web Service environment variables.

---

## 1. Create and Configure the Supabase Database

1. Sign in to [Supabase](https://supabase.com/) and create a **New Project** (choose a region close to your Render Web Service, e.g., Singapore or Mumbai, and save your database password securely).
2. Open **Project Settings -> Database** (or click **Connect** in the top toolbar) and select the **Session pooler** (or **Transaction pooler**) URI:
   - **Important for Render:** Render Web Services use IPv4 outbound networking, while Supabase's *Direct Connection* (`db.<project-ref>.supabase.co:5432`) is IPv6-only by default. Always copy the **Pooler** connection string (`*.pooler.supabase.com`) for Render:
     - **Session pooler (port `5432`):** `postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres?sslmode=require`
     - **Transaction pooler (port `6543`):** `postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres?sslmode=require`
   - Both pooler modes work with `src/lib/db.ts` and `src/app/api/enquiries/route.ts`.
3. Initialize the schema in Supabase using `db/schema.sql` (exact source of truth):
   - **Option A (Supabase SQL Editor):** Open **SQL Editor -> New query**, paste the contents of `db/schema.sql`, and click **Run**.
   - **Option B (`psql` CLI):**
     ```bash
     psql "YOUR_SUPABASE_POSTGRESQL_CONNECTION_STRING" -f db/schema.sql
     ```

---

## 2. Migrate Existing Records from Render PostgreSQL (Safe & Non-Destructive)

> If your Render PostgreSQL database has **no existing records**, skip this section—running `db/schema.sql` in Step 1 is all you need.

These commands read from Render PostgreSQL without deleting or modifying any source data:

1. **Export only the `enquiries` table data from Render** (preserving `id` values and timestamps):
   ```bash
   pg_dump "$RENDER_DATABASE_URL" \
     --data-only \
     --table=enquiries \
     --no-owner \
     --no-privileges \
     --column-inserts \
     -f render_enquiries_backup.sql
   ```
   *(Keep `render_enquiries_backup.sql` outside the git repository or delete it after verification so customer data is never committed to GitHub.)*

2. **Ensure the schema already exists on Supabase** (Step 1), then import the data into Supabase:
   ```bash
   psql "$SUPABASE_DATABASE_URL" -f render_enquiries_backup.sql
   ```

3. **Synchronize the `SERIAL` sequence and verify row counts & indexes** on Supabase:
   ```bash
   psql "$SUPABASE_DATABASE_URL" -f db/post_migration_check.sql
   ```
   *(You can also paste and run `db/post_migration_check.sql` in the Supabase SQL Editor.)*

---

## 3. Local Verification Before Deploying

1. Create a local `.env` file (never committed—ignored by `.gitignore`) by copying `.env.example`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Set `DATABASE_URL` in `.env` to your Supabase Pooler connection string.
3. Run the verification script and production build:
   ```powershell
   npm run db:verify
   npm run typecheck
   npm run build
   ```
4. Optionally start the app locally (`npm run start`) and test:
   - `GET http://localhost:3000/api/health/db` -> returns `200 OK` with `{"ok":true,"database":"connected","enquiriesTableExists":true,...}`.
   - Submitting the Customer Enquiry Form on `http://localhost:3000/#enquiry` -> returns `201 Created` and inserts a row in Supabase **Table Editor -> enquiries**.

---

## 4. Configure & Deploy on Render

In your **Render Dashboard -> Web Service**:

### Build & Start Settings
- **Build Command:**
  - Note: Next.js (`next start`) requires a production `.next` build before starting.
  - Recommended Build Command on Render: `npm install && npm run build`
  - Start Command: `npm start`
  *(If your Render Build Command is kept strictly as `npm install`, use `npm run build && npm start` as the Start Command so `.next` is built before `next start` runs.)*

### Environment Variables in Render
Set these under **Environment -> Environment Variables** (no credentials in code or GitHub):

| Variable | Value | Required |
|---|---|---|
| `DATABASE_URL` | Your Supabase Pooler PostgreSQL URI (`postgresql://postgres.<ref>:<password>@aws-0-<region>.pooler.supabase.com:5432/postgres?sslmode=require`) | Yes |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Your GA4 Measurement ID (if using GA4) | Optional |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Your Google Ads ID (`AW-...`) | Optional |
| `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` | Google Ads Lead Conversion Label | Optional |
| `NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL` | Google Ads Call Click Conversion Label | Optional |
| `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL` | Google Ads WhatsApp Click Conversion Label | Optional |

### Optional Health Check Path in Render
- Set **Health Check Path** to `/api/health/db` (verifies both the Next.js server and Supabase PostgreSQL connectivity without exposing any enquiry data).
