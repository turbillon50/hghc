import { LogoMark } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background">
      <LogoMark className="h-14 w-14 animate-subtle-pulse text-2xl" />
      <div className="h-1 w-32 overflow-hidden rounded-full bg-surface-container-high">
        <div className="h-full w-1/2 animate-[shine_1.2s_linear_infinite] gold-gradient" />
      </div>
      <p className="text-xs uppercase tracking-[0.3em] text-on-surface-variant/50">Loading</p>
    </div>
  );
}
