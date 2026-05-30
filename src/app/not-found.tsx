import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <Logo className="text-xl" />
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
        <Icon name="explore_off" size={40} className="text-primary" />
      </div>
      <div>
        <h1 className="font-display text-3xl font-semibold text-on-background">Page not found</h1>
        <p className="mt-2 max-w-sm text-on-surface-variant/70">
          This entrance doesn&apos;t exist or your access window has closed. Let&apos;s get you back
          to the lobby.
        </p>
      </div>
      <ButtonLink href="/dashboard">
        <Icon name="home" size={20} />
        Back to dashboard
      </ButtonLink>
    </div>
  );
}
