/*
# Create leads table for service booking inquiries

1. New Tables
- `leads`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — customer's full name
  - `phone` (text, not null) — contact number
  - `appliance` (text, not null) — type of appliance (AC, TV, fridge, etc.)
  - `service` (text, not null) — type of service required (repair, installation, AMC, etc.)
  - `address` (text, nullable) — customer locality
  - `message` (text, nullable) — optional issue description
  - `status` (text, default 'new') — lead pipeline status
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `leads`.
- This is a no-auth, public-facing marketing site. The frontend uses the anon key.
- INSERT is open to anon + authenticated (any visitor can submit a lead).
- SELECT / UPDATE / DELETE are restricted to authenticated only (business owner/admin),
  so submitted leads (which contain customer phone numbers) are never exposed to the public.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  appliance text NOT NULL,
  service text NOT NULL,
  address text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Public can submit leads (insert only)
DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated (admin) can view leads
DROP POLICY IF EXISTS "auth_select_leads" ON leads;
CREATE POLICY "auth_select_leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

-- Only authenticated (admin) can update lead status
DROP POLICY IF EXISTS "auth_update_leads" ON leads;
CREATE POLICY "auth_update_leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (true) WITH CHECK (true);

-- Only authenticated (admin) can delete leads
DROP POLICY IF EXISTS "auth_delete_leads" ON leads;
CREATE POLICY "auth_delete_leads"
  ON leads FOR DELETE
  TO authenticated
  USING (true);

-- Index for sorting leads by recency
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at DESC);
