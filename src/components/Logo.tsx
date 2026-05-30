import { clsx } from "@/lib/cn";

/** HANS wordmark — champagne gold, wide tracking, per brand. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "font-display font-semibold uppercase tracking-[0.2em] text-primary",
        className,
      )}
    >
      HANS<span className="text-on-surface-variant/70"> System</span>
    </span>
  );
}

/** Square monogram mark for avatars / icons. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center justify-center rounded-lg gold-gradient font-display font-extrabold text-on-primary",
        className,
      )}
    >
      H
    </span>
  );
}
