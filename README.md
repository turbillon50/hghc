# HANS SYSTEM

**Premium residential visitor-access & concierge PWA.**

HANS SYSTEM turns visitor management into a refined concierge experience for
luxury residences: residents issue secure, time-boxed **QR access passes**,
manage visits in real time, read community notices, and estate managers oversee
everything from an administration panel.

> Brand & design system ("Discreet Hospitality" — champagne gold on matte black,
> Hanken Grotesk + Inter) was extracted from the original Google Stitch delivery,
> preserved under [`design/stitch-original`](./design/stitch-original).

---

## Stack

- **Next.js 14** (App Router) · **TypeScript** · **React 18**
- **Tailwind CSS** with the original Stitch design tokens (dark "Elysian Access"
  + light "Light Premium" themes, switchable at runtime)
- **qrcode.react** — real, scannable access passes
- **PWA**: web manifest, service worker (offline app-shell), installable
- Mobile-first app shell (bottom nav) → desktop sidebar (concierge rail)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — app runs on mock data without it
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm run start   # production
```

## Routes

| Route          | Screen                                              |
| -------------- | --------------------------------------------------- |
| `/`            | Marketing landing                                   |
| `/login`       | Sign in (visual, Clerk-ready)                       |
| `/register`    | Create account (visual, Clerk-ready)                |
| `/dashboard`   | Resident home — CTA, bento grid, recent activity    |
| `/visits`      | Visitor access control (Active / History / All)     |
| `/visits/new`  | New access pass form → generates QR                 |
| `/pass/[id]`   | Digital QR access pass (share / save)               |
| `/notices`     | Community notices & announcements                   |
| `/profile`     | Profile, my data, vehicles, preferences             |
| `/admin`       | Estate-manager administration & access log          |

Loading, error and not-found states are implemented globally.

## Architecture & data

- All screens consume typed helpers in [`src/lib/mock-data.ts`](./src/lib/mock-data.ts).
  Swap those readers for real queries to go live — components don't change.
- Integration seams live in [`src/lib/integrations/`](./src/lib/integrations) —
  each is typed and reads its env keys but stays inert until configured:
  **Clerk** (auth), **Neon** (PostgreSQL), **Resend** (email passes),
  **Mercado Pago / Stripe** (HOA fees), **Twilio/WhatsApp** (arrival alerts).
- QR generation is **live** (client-side, no backend needed).

## Environment variables

See [`.env.example`](./.env.example). The app runs fully on mock data with no
env at all; keys only unlock the corresponding live integration.

## Deploy to Vercel

This is a zero-config Next.js app — Vercel auto-detects everything.

1. Push this branch and import the repo at <https://vercel.com/new>.
2. Framework preset: **Next.js** · Root directory: **/** (repo root) ·
   Build: `next build` · Output: managed by Next (do **not** set `out`).
3. Add any env vars you want live (optional for the demo).
4. Deploy.

CLI alternative:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

> **404 on Vercel?** It's almost always a wrong **Root Directory** (must be repo
> root, where `package.json` lives) or a framework preset other than Next.js.
> `vercel.json` here pins `"framework": "nextjs"` and the correct SW headers.
