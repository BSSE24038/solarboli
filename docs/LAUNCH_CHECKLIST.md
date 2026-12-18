# SolarBoli Launch Checklist

## 1. Demo Deployment on Vercel (Course Presentation — No Database Needed)

Use this mode when presenting SolarBoli to your instructor or collecting UI feedback without storing live personal data.

- [ ] Push `C:\dev\solarboli` to your Git repository (confirm `.env.local` is not tracked; `.gitignore` ignores `.env*`).
- [ ] Import the project in **Vercel Dashboard → Add New → Project**.
- [ ] Set **only** these environment variables in Vercel (Production & Preview):
  - `NEXT_PUBLIC_SITE_URL` = your deployed URL (e.g. `https://solarboli-demo.vercel.app`)
  - `SOLARBOLI_DEMO_MODE` = `1`
- [ ] Confirm **no** `E2E_MOCK_DB`, `SOLARBOLI_E2E_BUILD`, or `SOLARBOLI_E2E_ALLOWED` variables are set.
- [ ] Deploy and verify:
  - Top banner reads: `Demo version for course presentation. Forms do not store data.`
  - Submitting `/request` and `/installers` (after waiting 3+ seconds) shows `Demo mode: your details were not saved or sent to anyone.`

> **Note:** Supabase environment variables (`NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`) can be added later when you are ready to switch from Demo Mode to the live Lahore pilot.

---

## 2. Switching to Live Lahore Pilot (With Supabase)

- [ ] Create a Supabase project and execute [`supabase/schema.sql`](../supabase/schema.sql) in the SQL Editor (`buyer_requests` and `installer_applications` tables with RLS enabled).
- [ ] In Vercel **Project Settings → Environment Variables**:
  - Add `NEXT_PUBLIC_SUPABASE_URL`
  - Add `SUPABASE_SERVICE_ROLE_KEY` (server-only)
  - Remove `SOLARBOLI_DEMO_MODE` (or set it to `0`)
  - Update `NEXT_PUBLIC_SITE_URL` to your canonical domain (e.g. `https://solarboli.pk`)
- [ ] Redeploy so the updated environment variables take effect.
- [ ] Submit one `"SMOKE TEST"` record on `/request` and `/installers` from a real phone, confirm rows appear in Supabase with `+923XXXXXXXXX` formatting, then delete the test rows.

---

## 3. Pre-Public Pilot Human Review

- [ ] Legal review of `/privacy` and `/terms` (currently marked `Draft, pending legal review`), including data retention period and limitation of liability.
- [ ] Confirm inbox setup for `hello@solarboli.pk` (or update [`src/data/site.ts`](../src/data/site.ts) and [`src/content/legal.ts`](../src/content/legal.ts)).
- [ ] Verify NEPRA net-billing policy notes and `Last reviewed` date on `/net-billing`.
- [ ] Confirm WhatsApp verification workflow during Lahore working hours.
