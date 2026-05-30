"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";

/** Visual auth form. Submitting routes into the demo app. Swap for Clerk later. */
export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 700);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {mode === "register" && (
        <Field label="Full name" type="text" placeholder="Ana Restrepo" icon="person" />
      )}
      <Field label="Email" type="email" placeholder="you@residence.com" icon="mail" />
      <Field label="Password" type="password" placeholder="••••••••" icon="lock" />
      {mode === "register" && (
        <Field
          label="Residence code"
          type="text"
          placeholder="HANS-TOWER-A"
          icon="apartment"
          optional
        />
      )}

      <Button type="submit" fullWidth size="lg" disabled={loading}>
        {loading ? (
          <Icon name="progress_activity" className="animate-spin" size={20} />
        ) : (
          <Icon name={mode === "login" ? "login" : "person_add"} size={20} />
        )}
        {mode === "login" ? "Sign in" : "Create account"}
      </Button>

      <div className="relative py-2 text-center">
        <span className="relative z-10 bg-transparent px-3 text-[11px] uppercase tracking-widest text-on-surface-variant/40">
          or
        </span>
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-outline-variant/20" />
      </div>

      <button
        type="button"
        onClick={() => router.push("/dashboard")}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-outline/25 py-3 text-sm font-medium text-on-surface transition-colors hover:bg-surface-container-high"
      >
        <Icon name="badge" size={20} className="text-primary" />
        Continue as demo resident
      </button>
    </form>
  );
}

function Field({
  label,
  icon,
  optional,
  ...rest
}: {
  label: string;
  icon: string;
  optional?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant/70">
        {label}
        {optional && <span className="text-on-surface-variant/40">(optional)</span>}
      </span>
      <span className="relative block">
        <Icon
          name={icon}
          size={20}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50"
        />
        <input
          {...rest}
          className="w-full rounded-lg border border-outline/25 bg-surface-container-low py-3 pl-10 pr-4 text-on-background outline-none transition-colors placeholder:text-on-surface-variant/40 focus:border-primary"
        />
      </span>
    </label>
  );
}
