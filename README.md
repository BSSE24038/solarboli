# SolarBoli — Lahore Rooftop Solar Quote Marketplace (Pilot)

A reverse marketplace for comparable rooftop solar quotes in Lahore, Pakistan. Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion**, **Lenis**, **React Hook Form + Zod**, and **Supabase**.

> Pre-launch student-founded pilot project built at Information Technology University (ITU), Lahore.

---

## Local Development

```powershell
cd C:\dev\solarboli
npm install
```

### Option A: Demo Mode (no Supabase required)
Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SOLARBOLI_DEMO_MODE=1
```

Then run:

```powershell
npm run dev
```

In Demo Mode (`SOLARBOLI_DEMO_MODE=1`):
- A thin banner appears above the header: `"Demo version for course presentation. Forms do not store data."`
- `/request` and `/installers` run full Zod validation, WhatsApp normalization, honeypot, minimum-submit-time (`3s`), and per-IP rate-limit checks, then skip Supabase without logging missing-env errors.
- Success screens display `"Demo mode: your details were not saved or sent to anyone."`

### Option B: Live Pilot Mode (with Supabase)
1. Run [`supabase/schema.sql`](supabase/schema.sql) in your Supabase **SQL Editor** to create `buyer_requests` and `installer_applications` (with RLS enabled).
2. Create `.env.local` **without** `SOLARBOLI_DEMO_MODE=1`:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## Deploying to Vercel

### Demo Deployment (for instructor / presentation)
Only **two** environment variables are needed in Vercel:
- `NEXT_PUBLIC_SITE_URL` (e.g. your `https://your-app.vercel.app` URL)
- `SOLARBOLI_DEMO_MODE=1`

Supabase variables are **not required** for demo deployment and can be added later. Never set `E2E_MOCK_DB` or `SOLARBOLI_E2E_*` in Vercel.

See [`docs/LAUNCH_CHECKLIST.md`](docs/LAUNCH_CHECKLIST.md) for the step-by-step demo and live-pilot checklist.

---

## Automated Checks

```powershell
npx tsc --noEmit
npm run lint
npm run test:unit
npm run test:hygiene
npm run test:e2e
npm run build
```
