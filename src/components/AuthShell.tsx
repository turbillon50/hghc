import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "./Logo";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-pad-mobile py-12">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, rgb(var(--primary)), transparent 70%)" }}
      />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block">
            <Logo className="text-xl" />
          </Link>
        </div>

        <div className="glass-card metalic-glow rounded-2xl p-8 shadow-[0_40px_80px_rgba(0,0,0,0.45)]">
          <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-on-background">{title}</h1>
          <p className="mt-1 text-sm text-on-surface-variant/70">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>

        <div className="mt-6 text-center text-sm text-on-surface-variant/70">{footer}</div>
      </div>
    </div>
  );
}
