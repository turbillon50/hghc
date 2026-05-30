import Image from "next/image";
import Link from "next/link";
import { resident } from "@/lib/mock-data";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex w-full items-center justify-between border-b border-outline-variant/30 bg-background/90 px-pad-mobile py-4 backdrop-blur-md md:px-pad-desktop">
      <div className="flex items-center gap-3">
        <Link href="/profile" className="md:hidden">
          <span className="block h-10 w-10 overflow-hidden rounded-full border border-primary/20">
            <Image
              src={resident.avatar}
              alt={resident.name}
              width={40}
              height={40}
              className="h-full w-full object-cover"
            />
          </span>
        </Link>
        <Logo className="text-lg md:hidden" />
        <div className="hidden md:block">
          <p className="font-body text-xs uppercase tracking-[0.2em] text-on-surface-variant/60">
            {resident.tower} · {resident.unit}
          </p>
          <p className="font-display text-lg text-on-background">Welcome back, {resident.name.split(" ")[0]}</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <ThemeToggle />
        <Link
          href="/notices"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-full text-primary transition-opacity hover:opacity-80"
        >
          <Icon name="notifications" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
        </Link>
      </div>
    </header>
  );
}
