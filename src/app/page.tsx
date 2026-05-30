import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";

const features = [
  {
    icon: "qr_code_2",
    title: "QR Access Passes",
    body: "Issue encrypted, time-boxed credentials for guests, services and deliveries in seconds.",
  },
  {
    icon: "groups",
    title: "Visitor Control",
    body: "Approve, revoke and track every arrival from one elegant, real-time list.",
  },
  {
    icon: "campaign",
    title: "Community Notices",
    body: "Keep residents informed with curated announcements from estate management.",
  },
  {
    icon: "shield_person",
    title: "Concierge-grade Security",
    body: "Every entry is logged. Guards verify a single source of truth at the gate.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-pad-mobile py-6 md:px-pad-desktop">
        <Logo className="text-lg" />
        <nav className="flex items-center gap-2">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm text-on-surface-variant transition-colors hover:text-primary"
          >
            Sign in
          </Link>
          <ButtonLink href="/register" size="md" className="text-sm">
            Get access
          </ButtonLink>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden px-pad-mobile pb-24 pt-16 md:px-pad-desktop md:pt-24">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[480px] -translate-x-1/2 rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, rgb(var(--primary)), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/30 bg-surface-container px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-on-surface-variant">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Discreet Hospitality
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-on-background md:text-6xl">
            The private access layer for{" "}
            <span className="bg-gradient-to-r from-primary to-primary-container bg-clip-text text-transparent">
              world-class residences
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-on-surface-variant/80">
            HANS SYSTEM turns visitor management into a refined concierge experience — secure QR
            passes, real-time control and a residence that runs itself.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/dashboard" size="lg">
              <Icon name="login" size={20} />
              Enter demo
            </ButtonLink>
            <ButtonLink href="/register" size="lg" variant="secondary">
              Create account
            </ButtonLink>
          </div>
          <p className="mt-4 text-xs uppercase tracking-widest text-on-surface-variant/40">
            No setup required · Live demo data
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-pad-mobile pb-24 md:px-pad-desktop">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="glass-card metalic-glow rounded-xl p-6 transition-transform hover:-translate-y-1"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-surface-container-highest text-primary">
                <Icon name={f.icon} />
              </div>
              <h3 className="font-display text-lg text-on-background">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-surface-variant/70">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto max-w-6xl px-pad-mobile pb-24 md:px-pad-desktop">
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-surface-container-low p-10 text-center md:p-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              background:
                "radial-gradient(circle at 80% 20%, rgb(var(--primary)), transparent 50%)",
            }}
          />
          <h2 className="relative font-display text-3xl font-semibold tracking-tight text-on-background md:text-4xl">
            Your residence, perfectly in control.
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-on-surface-variant/70">
            Join the residents and estate managers who run access the elegant way.
          </p>
          <div className="relative mt-8">
            <ButtonLink href="/dashboard" size="lg">
              Explore the app
              <Icon name="arrow_forward" size={20} />
            </ButtonLink>
          </div>
        </div>
      </section>

      <footer className="border-t border-outline-variant/20 px-pad-mobile py-8 md:px-pad-desktop">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-on-surface-variant/50 sm:flex-row">
          <Logo className="text-sm" />
          <p>© {new Date().getFullYear()} HANS SYSTEM · Premium Residential Platform</p>
        </div>
      </footer>
    </div>
  );
}
