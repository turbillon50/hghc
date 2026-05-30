# Integration layer

Each file here is a thin, typed seam. They are **not wired into the runtime yet**
— the app ships on `src/lib/mock-data.ts`. To go live, install the package,
fill the matching keys in `.env.local` (see `.env.example`), and replace the
mock readers with these clients.

| Concern         | File              | Provider        | Env keys |
| --------------- | ----------------- | --------------- | -------- |
| Authentication  | `auth.ts`         | Clerk           | `*_CLERK_*` |
| Database        | `db.ts`           | Neon PostgreSQL | `DATABASE_URL` |
| Email           | `email.ts`        | Resend          | `RESEND_*` |
| Payments        | `payments.ts`     | Mercado Pago / Stripe | `MERCADOPAGO_*`, `STRIPE_*` |
| Messaging       | `messaging.ts`    | Twilio / WhatsApp | `TWILIO_*` |
