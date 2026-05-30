"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "@/lib/cn";
import { Icon } from "./Icon";

const items = [
  { href: "/dashboard", label: "Home", icon: "home" },
  { href: "/visits", label: "Visits", icon: "group" },
  { href: "/visits/new", label: "QR", icon: "qr_code_2", center: true },
  { href: "/notices", label: "Notices", icon: "notifications_active" },
  { href: "/profile", label: "Profile", icon: "person" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around rounded-t-[28px] border-t border-outline-variant/20 bg-surface-container-low/95 px-4 pb-7 pt-3 shadow-[0_-8px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl md:hidden">
      {items.map((item) => {
        const active =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        if (item.center) {
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className="relative -top-7 flex h-14 w-14 items-center justify-center rounded-full gold-gradient text-on-primary shadow-lg shadow-primary/20 transition-transform active:scale-90"
            >
              <Icon name={item.icon} size={30} />
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex flex-col items-center justify-center gap-1 transition-colors active:scale-90",
              active ? "text-primary" : "text-on-surface-variant/60 hover:text-primary",
            )}
          >
            <Icon name={item.icon} fill={active} size={24} />
            <span className="text-[11px] font-semibold tracking-wide">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
