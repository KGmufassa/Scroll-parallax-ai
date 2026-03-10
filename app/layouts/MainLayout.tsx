import type { ReactNode } from "react";
import { DashboardTopbar } from "../components/navigation/DashboardTopbar";
import { SidebarNav } from "../components/navigation/SidebarNav";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 md:grid md:grid-cols-[220px_1fr]">
      <SidebarNav />
      <div>
        <DashboardTopbar />
        <main className="space-y-6 py-6">{children}</main>
      </div>
    </div>
  );
}
