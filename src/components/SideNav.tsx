"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "@/lib/cn";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const items = [
  { href: "/dashboard", label: "Home", icon: "home" },
  { href: "/visits", label: "My Visits", icon: "group" },
  { href: "/visits/new", label: "New Pass", icon: "qr_code_2" },
  { href: "/notices", label: "Notices", icon: "campaign" },
  { href: "/profile", label: "Profile", icon: "person" },
  { href: "/admin", label: "Administration", icon: "shield_person" },
];

/** Desktop sidebar — the "concierge" rail (≥ md). */
export function SideNav() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 flex-col border-r border-outline-variant/20 bg-surface-container-lowest px-6 py-8 md:flex">
      <Link href="/dashboard" className="mb-10 block px-2">
        <Logo className="text-lg" />
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {items.map((item) => {
          const active =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "group relative flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors",
                active
                  ? "bg-gradient-to-r from-primary/15 to-transparent text-primary"
                  : "text-on-surface-variant/80 hover:bg-surface-container hover:text-on-surface",
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-6 -translate-y-1/2 rounded-r-full border-l-2 border-primary" />
              )}
              <Icon name={item.icon} fill={active} size={22} />
              <span className="font-medium tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-outline-variant/20 bg-surface-container p-4">
        <p className="font-body text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant/60">
          Discreet Hospitality
        </p>
        <p className="mt-1 text-xs text-on-surface-variant/70">
          Secure, concierge-grade access for every resident.
        </p>
      </div>
    </aside>
  );
}
