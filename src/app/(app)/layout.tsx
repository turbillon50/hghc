import { BottomNav } from "@/components/BottomNav";
import { SideNav } from "@/components/SideNav";
import { TopBar } from "@/components/TopBar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <SideNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex-1 px-pad-mobile pb-32 pt-stack-md md:px-pad-desktop md:pb-12">
          <div className="mx-auto w-full max-w-3xl">{children}</div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
