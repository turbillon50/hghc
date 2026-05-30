import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { clsx } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium tracking-wide transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

const sizes = {
  md: "px-5 py-3 text-[15px]",
  lg: "px-6 py-4 text-base",
} as const;

const variants: Record<Variant, string> = {
  primary:
    "gold-gradient text-on-primary shadow-lg shadow-primary/10 hover:brightness-105",
  secondary:
    "border border-outline/30 text-on-surface hover:border-primary/50 hover:bg-surface-container-high",
  ghost: "text-on-surface-variant hover:text-primary",
  danger:
    "bg-error-container/30 border border-error/30 text-error hover:bg-error-container/50",
};

interface CommonProps {
  variant?: Variant;
  size?: keyof typeof sizes;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  children,
  ...rest
}: CommonProps & ComponentProps<"button">) {
  return (
    <button
      className={clsx(base, sizes[size], variants[variant], fullWidth && "w-full", className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
  children,
  ...rest
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link
      className={clsx(base, sizes[size], variants[variant], fullWidth && "w-full", className)}
      {...rest}
    >
      {children}
    </Link>
  );
}
